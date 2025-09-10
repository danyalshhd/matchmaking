export class ResponseUtil {
    static success<T>(message: string, data: T): {
      status: string;
      message: string;
      error: null;
      data: T;
    } {
      return {
        status: 'success',
        message,
        error: null,
        data,
      };
    }
  
    static error(message: string, error: string): {
      status: string;
      message: string;
      error: string;
      data: null;
    } {
      return {
        status: 'error',
        message,
        error,
        data: null,
      };
    }
  }