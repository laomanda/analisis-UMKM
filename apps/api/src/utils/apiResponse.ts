export const successResponse = <T>(data: T, message?: string) => ({
  success: true,
  data,
  ...(message !== undefined ? { message } : {})
});

export const errorResponse = (
  code: string,
  message: string,
  fields?: Record<string, string>
) => ({
  success: false,
  error: {
    code,
    message,
    ...(fields !== undefined ? { fields } : {})
  }
});
