export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  accessTokenExpiration: number;
  roles: string[];
}
