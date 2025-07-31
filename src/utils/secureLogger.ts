
// Secure logging utility that only logs in development
const isDevelopment = import.meta.env.DEV;

export const secureLog = {
  log: (message: any, ...args: any[]) => {
    if (isDevelopment) {
      console.log(message, ...args);
    }
  },
  error: (message: any, ...args: any[]) => {
    if (isDevelopment) {
      console.error(message, ...args);
    }
  },
  warn: (message: any, ...args: any[]) => {
    if (isDevelopment) {
      console.warn(message, ...args);
    }
  },
  info: (message: any, ...args: any[]) => {
    if (isDevelopment) {
      console.info(message, ...args);
    }
  }
};

// Safe error handler that doesn't expose sensitive information
export const handleSecureError = (error: any, context: string = '') => {
  if (isDevelopment) {
    console.error(`[${context}] Error:`, error);
  }
  
  // Return sanitized error message for production
  return {
    message: 'An error occurred while processing your request',
    code: error?.code || 'UNKNOWN_ERROR',
    context: context || 'GENERAL'
  };
};
