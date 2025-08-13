import NextAuth from "next-auth/next";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

const handler = NextAuth({
  session: {
    strategy: "jwt",
    maxAge: 30 * 60,   // 30 minutes in seconds
    updateAge: 0,      // never refresh early
  },

  pages: {
    signIn: '/auth/signin',
    error: '/auth/signin',
  },

  providers: [
    CredentialsProvider({
      name: "Frappe",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        const baseUrl = process.env.API_URL;
        
        try {
          // Handle 2FA verification
          if (credentials.is_2fa && credentials.tmp_id && credentials.otp) {
            const verifyResponse = await fetch(`${baseUrl}/frappe.twofactor.verify`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "Cookie": credentials.session_id ? `sid=${credentials.session_id}` : "",
              },
              body: JSON.stringify({
                cmd: "login",
                otp: credentials.otp,
                tmp_id: credentials.tmp_id,
              }),

            });

            // console log verifyResponse
            console.log('2FA Verification Response:', verifyResponse);

            // console log the body and url being sent to
            console.log('2FA Verification Request URL:', `${baseUrl}/frappe.twofactor.verify`);
            console.log('2FA Verification Request Body:', {
              cmd: "login",
              otp: credentials.otp,
              tmp_id: credentials.tmp_id,
            });
            console.log('2FA Verification Request Headers:', {
              "Content-Type": "application/json",
              "Cookie": credentials.session_id ? `sid=${credentials.session_id}` : "",
            });

            const verifyResult = await verifyResponse.json();
            console.log('2FA Verification Result:', verifyResult);

            if (!verifyResponse.ok) {
              throw new Error(verifyResult.message?.message || "Invalid OTP");
            }

            // Get session cookies from the verify response
            const setCookieHeader = verifyResponse.headers.get('set-cookie');
            let sessionId = null;
            
            if (setCookieHeader) {
              const sidMatch = setCookieHeader.match(/sid=([^;]+)/);
              if (sidMatch) {
                sessionId = sidMatch[1];
              }
            }

            // Get user session data
            const sessionResponse = await fetch(`${baseUrl}/partner_lending.services.api.user.user.get_user_session_data`, {
              method: "GET",
              headers: {
                "Cookie": `sid=${sessionId}`,
              },
            });

            const sessionResult = await sessionResponse.json();
            console.log('User Session Data:', sessionResult);

            if (!sessionResponse.ok) {
              throw new Error("Failed to get user session data");
            }

            const userData = sessionResult.message;
            return {
              email: userData.user.email || credentials.email,
              username: userData.user.username,
              name: userData.user.fullname,
              phone: userData.user.phone,
              role: userData.user.role_profile,
              roles: userData.user.roles,
              session_id: sessionId,
            };
          }

          // Initial login attempt
          const formBody = new URLSearchParams({
            usr: credentials.email,
            pwd: credentials.password,
          });

          const response = await fetch(`${baseUrl}/login`, {
            method: "POST",
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
            body: formBody,
          });

          const result = await response.json();
          console.log('Frappe Login Result Data', result);

          if (!response.ok) {
            throw new Error(result.message?.message || "Login failed");
          }

          // Check if 2FA is required
          if (result.tmp_id) {
            // Extract session ID from the initial login response for 2FA
            const setCookieHeader = response.headers.get('set-cookie');
            let sessionId = null;
            
            if (setCookieHeader) {
              const sidMatch = setCookieHeader.match(/sid=([^;]+)/);
              if (sidMatch) {
                sessionId = sidMatch[1];
              }
            }
            
            throw new Error(`2FA_REQUIRED:${result.tmp_id}:${sessionId}`);
          }

          // Direct login without 2FA
          const setCookieHeader = response.headers.get('set-cookie');
          let sessionId = null;
          
          if (setCookieHeader) {
            const sidMatch = setCookieHeader.match(/sid=([^;]+)/);
            if (sidMatch) {
              sessionId = sidMatch[1];
            }
          }

          // Get user session data
          const sessionResponse = await fetch(`${baseUrl}/partner_lending.services.api.user.user.get_user_session_data`, {
            method: "GET",
            headers: {
              "Cookie": `sid=${sessionId}`,
            },
          });

          const sessionResult = await sessionResponse.json();
          console.log('User Session Data:', sessionResult);

          if (!sessionResponse.ok) {
            throw new Error("Failed to get user session data");
          }

          const userData = sessionResult.message;
          return {
            email: userData.user.email || credentials.email,
            username: userData.user.username,
            name: userData.user.fullname,
            phone: userData.user.phone,
            role: userData.user.role_profile,
            roles: userData.user.roles,
            session_id: sessionId,
          };

        } catch (error) {
          throw new Error(error.message || "Login request failed");
        }
      },
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.email = user.email;
        token.username = user.username;
        token.phone = user.phone;
        token.name = user.name;
        token.role = user.role;
        token.roles = user.roles; // roles array
        token.session_id = user.session_id; // sid
      }
      return token;
    },

    async session({ session, token }) {
      session.user = {
        email: token.email,
        username: token.username,
        phone: token.phone,
        name: token.name,
        role: token.role,
        roles: token.roles, // available in client
        session_id: token.session_id, // use in protected fetch
      };
      return session;
    },

    async redirect({ url, baseUrl }) {
      console.log("NextAuth redirect callback - url:", url, "baseUrl:", baseUrl);
      
      // Handle callback URLs properly
      if (url.startsWith("/")) {
        // Relative URL - append to baseUrl
        return `${baseUrl}${url}`;
      }
      
      // Absolute URL - check if it's same origin
      if (new URL(url).origin === baseUrl) {
        return url;
      }
      
      // For any other case, redirect to root and let middleware handle it
      return `${baseUrl}/`;
    },
  },
});

export { handler as GET, handler as POST };
