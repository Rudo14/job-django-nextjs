import api from "./api";

export type RegisterPayload = {
  first_name: string;
  last_name?: string;
  email: string;
  user_type: "employer" | "individual";
  password: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type AuthTokens = {
  access: string;
  refresh: string;
};

export type UserResponse = {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  user_type: "employer" | "individual";
};

export type AuthResponse = {
  message: string;
  tokens: AuthTokens;
  user: UserResponse;
};

export const registerApi = (data: RegisterPayload) =>
  api.post<AuthResponse>("/auth/register/", data);

export const loginApi = (data: LoginPayload) =>
  api.post<AuthResponse>("/auth/login/", data);

export const logoutApi = (refresh: string) =>
  api.post("/auth/logout/", { refresh });
