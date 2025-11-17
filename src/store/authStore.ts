import { create } from 'zustand';
import { User, AuthResponse } from '../types';
import api from '../services/api';

interface AuthStore {
  // State
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  isHydrated: boolean;

  // Actions
  setUser: (user: User) => void;
  setTokens: (token: string, refreshToken: string) => void;
  setLoading: (loading: boolean) => void;
  setAuthResponse: (response: AuthResponse) => void;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, fullName: string) => Promise<void>;
  logout: () => void;
  hydrate: () => void;
  getState: () => AuthStore;
}

const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  token: null,
  refreshToken: null,
  isLoading: false,
  isAuthenticated: false,
  isHydrated: false,

  setUser: (user: User) => {
    set({ user, isAuthenticated: true });
  },

  setTokens: (token: string, refreshToken: string) => {
    set({ token, refreshToken });
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
      localStorage.setItem('refreshToken', refreshToken);
    }
  },

  setLoading: (loading: boolean) => {
    set({ isLoading: loading });
  },

  setAuthResponse: (response: AuthResponse) => {
    set({
      user: response.user,
      token: response.accessToken,
      refreshToken: response.refreshToken,
      isAuthenticated: true,
    });
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', response.accessToken);
      localStorage.setItem('refreshToken', response.refreshToken);
      localStorage.setItem('user', JSON.stringify(response.user));
    }
  },

  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const response = await api.login(email, password);
      const { user, tokens } = response.data.data;
      set({
        user,
        token: tokens.accessToken,
        refreshToken: tokens.refreshToken,
        isAuthenticated: true,
        isLoading: false,
      });
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', tokens.accessToken);
        localStorage.setItem('refreshToken', tokens.refreshToken);
        localStorage.setItem('user', JSON.stringify(user));
      }
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  register: async (email, password, fullName) => {
    set({ isLoading: true });
    try {
      const response = await api.register(email, password, fullName);
      const { user, tokens } = response.data.data;
      set({
        user,
        token: tokens.accessToken,
        refreshToken: tokens.refreshToken,
        isAuthenticated: true,
        isLoading: false,
      });
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', tokens.accessToken);
        localStorage.setItem('refreshToken', tokens.refreshToken);
        localStorage.setItem('user', JSON.stringify(user));
      }
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  logout: () => {
    set({
      user: null,
      token: null,
      refreshToken: null,
      isAuthenticated: false,
    });
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('user');
    }
  },

  hydrate: () => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      const refreshToken = localStorage.getItem('refreshToken');
      const user = localStorage.getItem('user');

      if (token && user) {
        set({
          token,
          refreshToken,
          user: JSON.parse(user),
          isAuthenticated: true,
          isHydrated: true,
        });
      } else {
        set({ isHydrated: true });
      }
    }
  },

  getState: () => get(),
}));

// Hydrate on mount
if (typeof window !== 'undefined') {
  useAuthStore.getState().hydrate();
}

export default useAuthStore;
export { useAuthStore };
