
export class RegisterDto {
  email: string;
  password: string;
  name?: string;
}

export class LoginDto {
  email: string;
  password: string;
}

export class TokenResponse {
  accessToken: string;
  refreshToken: string;
}
