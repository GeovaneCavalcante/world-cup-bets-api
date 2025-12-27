/**
 * Simple logger utility
 * Can be replaced with more advanced logging libraries if needed
 */
export const logger = {
  info: (message: string, meta?: object) => {
    const timestamp = new Date().toISOString();
    console.log(JSON.stringify({ level: 'info', timestamp, message, ...meta }));
  },

  warn: (message: string, meta?: object) => {
    const timestamp = new Date().toISOString();
    console.warn(
      JSON.stringify({ level: 'warn', timestamp, message, ...meta }),
    );
  },

  error: (message: string, error?: Error, meta?: object) => {
    const timestamp = new Date().toISOString();
    console.error(
      JSON.stringify({
        level: 'error',
        timestamp,
        message,
        error: error?.message,
        stack: error?.stack,
        ...meta,
      }),
    );
  },

  debug: (message: string, meta?: object) => {
    if (process.env.NODE_ENV !== 'production') {
      const timestamp = new Date().toISOString();
      console.debug(
        JSON.stringify({ level: 'debug', timestamp, message, ...meta }),
      );
    }
  },
};
