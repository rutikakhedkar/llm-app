import { ENV } from "@/config/env";
import type {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
  RegisterResponse,
  RefreshTokenResponse,
} from "@/types/auth.types";

const request = async <T>(
  endpoint: string,
  options: RequestInit
): Promise<T> => {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 10000);

  try {
    const response = await fetch(`${ENV.API_BASE_URL}${endpoint}`, {
      ...options,
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.message || "Something went wrong");
    }

    return data;
  } finally {
    clearTimeout(timeout);
  }
};

export const loginApi = async (payload: LoginPayload) => {
  return request<AuthResponse>("/users/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
};

export const registerApi = async (payload: RegisterPayload) => {
  return request<RegisterResponse>("/users/register", {
    method: "POST",
    body: JSON.stringify({
      username: payload.username,
      email: payload.email,
      password: payload.password,
      role: "USER",
    }),
  });
};

export const getCurrentUserApi = async (token: string) => {
  return request<RegisterResponse>("/users/current-user", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const refreshTokenApi = async (refreshToken: string) => {
  return request<RefreshTokenResponse>("/users/refresh-token", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${refreshToken}`,
    },
  });
};