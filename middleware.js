import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { getRoleBasedRedirectUrl } from "@/lib/auth-utils";

const secret = process.env.NEXTAUTH_SECRET;

export async function middleware(req) {
  const token = await getToken({ req, secret });
  const pathname = req.nextUrl.pathname;

  console.log("Middleware - Pathname:", pathname, "Token exists:", !!token);

  // Define public routes
  const publicPaths = ["/auth/signin", "/auth/signup", "/auth/reset-password", "/auth/2fa", "/"];

  // Redirect unauthenticated users trying to access protected routes
  if (!token && !publicPaths.includes(pathname)) {
    console.log("Redirecting unauthenticated user to signin");
    // Preserve intended destination as callbackUrl, but exclude auth paths and root
    let callbackUrl = req.nextUrl.pathname + req.nextUrl.search;
    
    // Don't use auth paths or root as callback URLs
    if (pathname.startsWith('/auth') || pathname === '/') {
      callbackUrl = '/dashboard'; // Default safe redirect
    }
    
    const encodedCallback = encodeURIComponent(callbackUrl);
    const signinUrl = new URL(`/auth/signin?callbackUrl=${encodedCallback}`, req.url);
    return NextResponse.redirect(signinUrl);
  }

  // If user is authenticated, check role-based access
  if (token) {
    // Safely access the role property - it might be in token.role or token.user?.role
    const userRole = token?.role || token?.user?.role;

    console.log("User Role:", userRole, "Token:", token);
    
    // Define admin/management roles
    const adminRoles = ["Administrator", "CEO", "Director", "Credit HOD", "Finance HOD"];
    const isAdmin = adminRoles.includes(userRole);

    // Redirect authenticated users away from login or root
    if (pathname === "/" || pathname === "/auth/signin") {
      console.log("Redirecting authenticated user based on role");
      const roleBasedUrl = getRoleBasedRedirectUrl(userRole);
      console.log(`Redirecting ${userRole} to ${roleBasedUrl}`);
      return NextResponse.redirect(new URL(roleBasedUrl, req.url));
    }

    // Enforce role-based access control for protected routes
    if (!isAdmin) {
      // Non-admin users: Debt Collection role can access all reports, others only loans
      if (userRole === "Debt Collection") {
        const allowedPaths = ["/reports"];
        const isAllowedPath = allowedPaths.some(path => pathname.startsWith(path));
        if (!isAllowedPath) {
          console.log("Redirecting debt collection user to allowed path");
          return NextResponse.redirect(new URL("/reports", req.url));
        }
      } else {
        const allowedPaths = ["/loans"];
        const isAllowedPath = allowedPaths.some(path => pathname.startsWith(path));
        if (!isAllowedPath) {
          console.log("Redirecting non-admin user to allowed path");
          return NextResponse.redirect(new URL("/loans", req.url));
        }
      }
    }
  }

  console.log("Middleware - Proceeding to next");
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/", 
    "/dashboard/:path*", 
    "/auth/:path*",
    "/analytics/:path*", 
    "/communications/:path*", 
    "/customers/:path*", 
    "/disbursements/:path*", 
    "/idf-remittance/:path*", 
    "/loans/:path*", 
    "/payments/:path*", 
    "/reports/:path*",
    "/overdue/:path*",
  
  ], // Protects these paths
};