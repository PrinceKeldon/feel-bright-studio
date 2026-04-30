
// Secure logging utility that only logs in development
const isDevelopment = import.meta.env.DEV;

export const secureLog = {
  log: (message: unknown, ...args: unknown[]) => {
    if (isDevelopment) {
      console.log(message, ...args);
    }
  },
  error: (message: unknown, ...args: unknown[]) => {
    if (isDevelopment) {
      console.error(message, ...args);
    }
  },
  warn: (message: unknown, ...args: unknown[]) => {
    if (isDevelopment) {
      console.warn(message, ...args);
    }
  },
  info: (message: unknown, ...args: unknown[]) => {
    if (isDevelopment) {
      console.info(message, ...args);
    }
  }
};

// Safe error handler that doesn't expose sensitive information
export const handleSecureError = (error: unknown, context: string = '') => {
  if (isDevelopment) {
    console.error(`[${context}] Error:`, error);
  }
  
  // Return sanitized error message for production
  return {
    message: 'An error occurred while processing your request',
    code: (error && typeof error === 'object' && 'code' in error) ? (error as any).code : 'UNKNOWN_ERROR',
    context: context || 'GENERAL'
  };
};
