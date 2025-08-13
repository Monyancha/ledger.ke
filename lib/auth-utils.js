/**
 * Validates and sanitizes callback URLs for authentication redirects
 */

/**
 * Validates if a callback URL is safe to redirect to
 * @param {string} url - The URL to validate
 * @param {string} baseUrl - The base URL of the application
 * @returns {boolean} - Whether the URL is safe
 */
export function isValidCallbackUrl(url, baseUrl = typeof window !== 'undefined' ? window.location.origin : '') {
  if (!url) return false;
  
  try {
    // Allow relative URLs that start with /
    if (url.startsWith('/')) {
      // Exclude auth paths and some sensitive paths
      const excludedPaths = ['/auth/', '/api/auth/', '/admin/'];
      return !excludedPaths.some(path => url.startsWith(path));
    }
    
    // For absolute URLs, check if they're same origin
    const parsedUrl = new URL(url);
    const parsedBase = new URL(baseUrl);
    
    return parsedUrl.origin === parsedBase.origin;
  } catch (error) {
    console.log("Invalid URL format:", error);
    return false;
  }
}

/**
 * Sanitizes and returns a safe callback URL
 * @param {string} url - The URL to sanitize
 * @param {string} fallback - Fallback URL if the original is invalid
 * @returns {string} - Safe callback URL
 */
export function getSafeCallbackUrl(url, fallback = '/') {
  if (!url) return fallback;
  
  try {
    const decodedUrl = decodeURIComponent(url);
    
    if (isValidCallbackUrl(decodedUrl)) {
      return decodedUrl;
    }
  } catch (error) {
    console.log("Error processing callback URL:", error);
  }
  
  return fallback;
}

/**
 * Gets the appropriate redirect URL based on user role
 * @param {string} role - User role
 * @returns {string} - Role-based redirect URL
 */
export function getRoleBasedRedirectUrl(role) {
  const adminRoles = ["Administrator", "CEO", "Director", "Credit HOD", "Finance HOD"];
  
  if (adminRoles.includes(role)) {
    return "/dashboard";
  } else if (role === "Debt Collection") {
    return "/reports/customers";
  } else {
    return "/loans";
  }
}
