import { Parse } from "@/lib/parse";

export class AppError extends Error {
  code?: number;

  constructor(message: string, code?: number) {
    super(message);
    this.name = "AppError";
    this.code = code;
  }
}

export function normalizeParseError(error: unknown): AppError {
  if (error instanceof Parse.Error) {
    if (error.code === Parse.Error.INVALID_SESSION_TOKEN) {
      return new AppError("Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.", error.code);
    }
    if (error.code === Parse.Error.OPERATION_FORBIDDEN) {
      return new AppError("Bạn không có quyền thực hiện thao tác này.", error.code);
    }
    if (error.code === Parse.Error.VALIDATION_ERROR) {
      return new AppError(error.message, error.code);
    }
    return new AppError(error.message || "Parse request failed.", error.code);
  }

  if (error instanceof Error) {
    return new AppError(error.message);
  }

  return new AppError("Đã có lỗi xảy ra.");
}
