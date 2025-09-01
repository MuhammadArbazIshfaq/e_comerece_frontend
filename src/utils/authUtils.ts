// Authentication utility functions
export const AUTH_TOKEN_KEY = "auth-token";

export const authUtils = {
  setToken: (token: string): void => {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
  },

  getToken: (): string | null => {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  },

  removeToken: (): void => {
    localStorage.removeItem(AUTH_TOKEN_KEY);
  },

  isTokenPresent: (): boolean => {
    return !!localStorage.getItem(AUTH_TOKEN_KEY);
  },
};

export default authUtils;
