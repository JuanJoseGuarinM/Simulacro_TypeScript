'use client';

import { createContext, type ReactNode, useCallback, useEffect, useState } from 'react';
import type { ApiResponse } from '@/types/api';
import type { LoginValues, RegisterValues, SessionUser } from '@/types/auth';

type AuthContextValue = {
  user: SessionUser | null;
  loading: boolean;
  login: (values: LoginValues) => Promise<{ success: boolean; message: string }>;
  register: (values: RegisterValues) => Promise<{ success: boolean; message: string }>;
  logout: () => Promise<void>;
  authFetch: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;
};

type LoginResponse = ApiResponse<{
  user: SessionUser;
}>;

type RefreshResponse = ApiResponse<{
  user: SessionUser;
}>;

const STORAGE_USER = 'clockhub-user';

export const AuthContext = createContext<AuthContextValue | null>(null);

function readStoredUser() {
  if (typeof window === 'undefined') {
    return null;
  }

  const text = window.localStorage.getItem(STORAGE_USER);

  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text) as SessionUser;
  } catch {
    window.localStorage.removeItem(STORAGE_USER);
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loading, setLoading] = useState(true);

  const saveSession = useCallback((nextUser: SessionUser) => {
    setUser(nextUser);
    window.localStorage.setItem(STORAGE_USER, JSON.stringify(nextUser));
  }, []);

  const clearSession = useCallback(() => {
    setUser(null);
    window.localStorage.removeItem(STORAGE_USER);
  }, []);

  const refreshSession = useCallback(async () => {
    const response = await fetch('/api/auth/refresh', {
      method: 'POST',
      credentials: 'include',
    });

    const data = (await response.json().catch(() => null)) as RefreshResponse | null;

    if (!response.ok || !data || !data.success) {
      clearSession();
      return false;
    }

    saveSession(data.data.user);
    return true;
  }, [clearSession, saveSession]);

  useEffect(() => {
    let cancelled = false;

    async function initializeSession() {
      const storedUser = readStoredUser();

      if (storedUser && !cancelled) {
        setUser(storedUser);
      }

      await refreshSession();

      if (!cancelled) {
        setLoading(false);
      }
    }

    void initializeSession();

    return () => {
      cancelled = true;
    };
  }, [refreshSession]);

  const login = useCallback(async (values: LoginValues) => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(values),
    });

    const data = (await response.json().catch(() => null)) as LoginResponse | null;

    if (!response.ok || !data || !data.success) {
      return {
        success: false,
        message: data?.message ?? 'No se pudo iniciar sesion',
      };
    }

    saveSession(data.data.user);
    return { success: true, message: data.message };
  }, [saveSession]);

  const register = useCallback(async (values: RegisterValues) => {
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(values),
    });

    const data = (await response.json().catch(() => null)) as ApiResponse<{
      user: SessionUser;
    }> | null;

    if (!response.ok || !data || !data.success) {
      return {
        success: false,
        message: data?.message ?? 'No se pudo registrar el usuario',
      };
    }

    return { success: true, message: data.message };
  }, []);

  const logout = useCallback(async () => {
    await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'include',
    }).catch(() => undefined);

    clearSession();
  }, [clearSession]);

  const authFetch = useCallback(async (input: RequestInfo | URL, init?: RequestInit) => {
    const headers = new Headers(init?.headers);

    let response = await fetch(input, {
      ...init,
      headers,
      credentials: 'include',
    });

    if (response.status === 401 || response.status === 403) {
      const refreshed = await refreshSession();

      if (!refreshed) {
        return response;
      }

      response = await fetch(input, {
        ...init,
        headers,
        credentials: 'include',
      });
    }

    return response;
  }, [refreshSession]);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        authFetch,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
