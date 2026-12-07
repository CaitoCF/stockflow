import { api } from "../../lib/api";

export interface AuthUser {
  id: number;
  name?: string;
  email: string;
}

interface LoginResponse {
  access_token: string;
  token_type: string;
  user: {
    id: number;
    name: string;
    email: string;
  };
}

interface LoginCredentials {
  email: string;
  password: string;
}

export const login = async (credentials: LoginCredentials) => {
  const response = await api.post<LoginResponse>("/auth/login", credentials);

  return response.data;
};

export const getMe = async () => {
  const response = await api.get<AuthUser>("/auth/me");

  return response.data;
};
