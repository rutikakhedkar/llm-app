import { create } from "zustand";
import {
  loginApi,
  registerApi,
  getCurrentUserApi,
  refreshTokenApi,
} from "@/api/auth.api";
import {
  deleteSecureItem,
  getSecureItem,
  saveSecureItem,
} from "@/services/secureStorage";
import type { LoginPayload, RegisterPayload, User } from "@/types/auth.types";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<string>;
  restoreSession: () => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  isLoading: false,
  isAuthenticated: false,

  login: async (payload) => {
    set({ isLoading: true });

    try {
      const response = await loginApi(payload);

      await saveSecureItem("accessToken", response.data.accessToken);
      await saveSecureItem("refreshToken", response.data.refreshToken);

      set({
        user: response.data.user,
        accessToken: response.data.accessToken,
        isAuthenticated: true,
      });
    } finally {
      set({ isLoading: false });
    }
  },

  register: async (payload) => {
    set({ isLoading: true });

    try {
      const response = await registerApi(payload);
      return response.message;
    } finally {
      set({ isLoading: false });
    }
  },

  restoreSession: async () => {
    set({ isLoading: true });

    try {
      const accessToken = await getSecureItem("accessToken");
      const refreshToken = await getSecureItem("refreshToken");

      if (!accessToken || !refreshToken) {
        set({ user: null, accessToken: null, isAuthenticated: false });
        return;
      }

      try {
        const userResponse = await getCurrentUserApi(accessToken);

        set({
          user: userResponse.data.user,
          accessToken,
          isAuthenticated: true,
        });
      } catch {
        const refreshResponse = await refreshTokenApi(refreshToken);

        await saveSecureItem("accessToken", refreshResponse.data.accessToken);
        await saveSecureItem("refreshToken", refreshResponse.data.refreshToken);

        const userResponse = await getCurrentUserApi(
          refreshResponse.data.accessToken
        );

        set({
          user: userResponse.data.user,
          accessToken: refreshResponse.data.accessToken,
          isAuthenticated: true,
        });
      }
    } catch {
      await deleteSecureItem("accessToken");
      await deleteSecureItem("refreshToken");

      set({
        user: null,
        accessToken: null,
        isAuthenticated: false,
      });
    } finally {
      set({ isLoading: false });
    }
  },

  logout: async () => {
    await deleteSecureItem("accessToken");
    await deleteSecureItem("refreshToken");

    set({
      user: null,
      accessToken: null,
      isAuthenticated: false,
    });
  },
}));