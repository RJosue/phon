const ERROR_CODES = {
  GOOGLE_TOKEN_EXPIRED: '19001',
  GOOGLE_REFRESH_TOKEN_ERROR: '19002',
  GOOGLE_MISSING_TOKEN: '19003',
};

export class GoogleError extends Error {
  code: string;
  statusCode: number;
  message: string;

  constructor(code: string, message: string, statusCode: number) {
    super(message);
    this.code = code;
    this.message = message;
    this.statusCode = statusCode;
  }
}

export class GoogleMissingTokenError extends GoogleError {
  constructor(message?: string) {
    super(ERROR_CODES.GOOGLE_MISSING_TOKEN, message || 'token not found', 500);
  }
}
