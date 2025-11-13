import { handleAPIError } from "./errors";

type HandlerFunction = (req: Request, ...args: any[]) => Promise<Response>;

export const asyncHandler = (handler: HandlerFunction) => {
  return async (req: Request, ...args: any[]) => {
    try {
      return await handler(req, ...args);
    } catch (error) {
      return handleAPIError(error);
    }
  };
};

type ClientHandlerFunction<T = any> = (...args: any[]) => Promise<T>;

export const clientAsyncHandler = <T = any>(handler: ClientHandlerFunction<T>) => {
  return async (...args: any[]) => {
    try {
      return await handler(...args);
    } catch (error) {
      // Handle different types of errors
      if (error instanceof Error) {
        // You can add custom error handling logic here
        // For example, showing toast notifications, logging, etc.
        console.error("Client error:", error.message);
        return error; // Return the error instead of throwing
      }
    }
  };
};
