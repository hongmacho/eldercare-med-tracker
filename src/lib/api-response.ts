export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: {
    code: string
    message: string
  }
  meta?: {
    total: number
    page: number
    limit: number
  }
}

export function successResponse<T>(data: T, meta?: { total: number; page: number; limit: number }): ApiResponse<T> {
  return {
    success: true,
    data,
    meta,
  }
}

export function errorResponse(code: string, message: string): ApiResponse<null> {
  return {
    success: false,
    data: undefined,
    error: {
      code,
      message,
    },
  }
}
