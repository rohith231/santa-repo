// Custom error handling
export class Santa4YouError extends Error {
  constructor(
    public code: string,
    message: string,
    public statusCode = 400,
  ) {
    super(message)
    this.name = "Santa4YouError"
  }
}

export const ERROR_CODES = {
  CUSTOMER_NOT_FOUND: "CUSTOMER_NOT_FOUND",
  CUSTOMER_EXISTS: "CUSTOMER_EXISTS",
  INVALID_ADDRESS: "INVALID_ADDRESS",
  WISHLIST_NOT_FOUND: "WISHLIST_NOT_FOUND",
  INVALID_2FA_CODE: "INVALID_2FA_CODE",
  CODE_EXPIRED: "CODE_EXPIRED",
  GIFT_NOT_FOUND: "GIFT_NOT_FOUND",
  SANTA_LOCATION_NOT_FOUND: "SANTA_LOCATION_NOT_FOUND",
  DATABASE_ERROR: "DATABASE_ERROR",
} as const
