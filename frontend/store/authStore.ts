import { setCookie, deleteCookie } from "cookies-next";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getApiErrorMessage } from "../lib/apiError";
import {
  loginApi,
  logoutApi,
  registerApi,
  type LoginPayload,
  type RegisterPayload,
  type UserResponse,
} from "../services/authService";

const ACCESS_TOKEN_COOKIE = "accessToken";
const COOKIE_OPTIONS = { path: "/", maxAge: 60 * 60 * 24 * 7 } as const; // 7 days

type User = UserResponse;

type AuthState = {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isLoading: boolean;
  error: string | null;
  register: (data: RegisterPayload) => Promise<void>;
  login: (data: LoginPayload) => Promise<void>;
  logout: () => Promise<void>;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isLoading: false,
      error: null,

      register: async (data) => {
        set({ isLoading: true, error: null });
        try {
          const res = await registerApi(data);
          const user = res.data.user;
          const accessToken = res.data.tokens.access;
          set({
            user,
            accessToken,
            refreshToken: res.data.tokens.refresh,
            isLoading: false,
          });
          if (typeof window !== "undefined") {
            setCookie(ACCESS_TOKEN_COOKIE, accessToken, COOKIE_OPTIONS);
          }
        } catch (err: unknown) {
          set({
            error: getApiErrorMessage(err, "Registration failed"),
            isLoading: false,
          });
          throw err;
        }
      },

      login: async (data) => {
        set({ isLoading: true, error: null });
        try {
          const res = await loginApi(data);
          const user = res.data.user;
          const accessToken = res.data.tokens.access;
          set({
            user,
            accessToken,
            refreshToken: res.data.tokens.refresh,
            isLoading: false,
          });
          if (typeof window !== "undefined") {
            setCookie(ACCESS_TOKEN_COOKIE, accessToken, COOKIE_OPTIONS);
          }
        } catch (err: unknown) {
          set({
            error: getApiErrorMessage(err, "Invalid email or password"),
            isLoading: false,
          });
          throw err;
        }
      },

      logout: async () => {
        const { refreshToken } = useAuthStore.getState();
        if (refreshToken) {
          try {
            await logoutApi(refreshToken);
          } catch {
            // token may already be expired — still clear local state
          }
        }
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          error: null,
        });
        if (typeof window !== "undefined") {
          deleteCookie(ACCESS_TOKEN_COOKIE, { path: "/" });
          localStorage.removeItem("auth-storage");
        }
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
      }),
      onRehydrateStorage: () => (storedState) => {
        const token =
          storedState &&
          typeof storedState === "object" &&
          "accessToken" in storedState
            ? (storedState as { accessToken: string | null }).accessToken
            : null;
        if (token && typeof window !== "undefined") {
          setCookie(ACCESS_TOKEN_COOKIE, token, COOKIE_OPTIONS);
        }
      },
    },
  ),
);
