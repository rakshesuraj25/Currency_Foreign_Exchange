export enum StatusCode {
  Success = 200,
  BadRequest = 400,
  Unauthorized = 401,
  Forbidden = 403,
  NotFound = 404,
  InternalServerError = 500,
  ServiceUnavailable = 503,
  Wrong_Credential = 1001,
  User_Already_Exists = 1002,
  User_Not_Found = 1003,
  Invalid_Token = 1004,
  Token_Expired = 1005,
}