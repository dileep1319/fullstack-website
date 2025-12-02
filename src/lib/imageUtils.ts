/**
 * Utility function to get the correct path for public assets
 * This ensures images work correctly in both development and production
 * Always returns an absolute path from the root to prevent routing issues
 */
export const getImagePath = (path: string): string => {
  // Ensure the path always starts with / for absolute path from root
  // This prevents issues with React Router where paths might resolve relative to current route
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  
  // Get base URL from Vite (defaults to '/' in production)
  const baseUrl = import.meta.env.BASE_URL || '/';
  
  // In browser environment, ensure we construct an absolute path from root
  // This works regardless of the current route
  if (typeof window !== 'undefined') {
    // For browser: always return path starting from root
    if (baseUrl === '/' || baseUrl === '') {
      return cleanPath;
    }
    // Handle subdirectory deployments
    const base = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
    return `${base}${cleanPath}`;
  }
  
  // For server-side or build time, use base URL
  if (baseUrl === '/' || baseUrl === '') {
    return cleanPath;
  }
  const base = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  return `${base}${cleanPath}`;
};

/**
 * Alias for getImagePath - shorter name for convenience
 */
export const img = getImagePath;

