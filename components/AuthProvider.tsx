'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { demoClients, demoManager } from '@/lib/mockData';

type Role = 'client' | 'manager';

type RequestItem = {
  id: string;
  service: string;
  status: string;
  date: string;
  amount: string;
};

type ApplicationItem = {
  id: string;
  vacancy: string;
  status: string;
  submitted: string;
};

type User = {
  name: string;
  email: string;
  role: Role;
  company: string;
  requests: RequestItem[];
  applications: ApplicationItem[];
};

type AuthContextData = {
  user: User | null;
  loading: boolean;
  login: (email: string, role: Role) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextData | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('chimambo-user') : null;
    if (saved) {
      setUser(JSON.parse(saved));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (user) {
      window.localStorage.setItem('chimambo-user', JSON.stringify(user));
    } else {
      window.localStorage.removeItem('chimambo-user');
    }
  }, [user]);

  const login = useCallback((email: string, role: Role) => {
    if (role === 'manager') {
      setUser(demoManager);
      router.push('/manager');
      return;
    }

    const client = demoClients.find((client) => client.email === email) || demoClients[0];
    setUser(client);
    router.push('/dashboard');
  }, [router]);

  const logout = useCallback(() => {
    setUser(null);
    router.push('/login');
  }, [router]);

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      logout,
    }),
    [user, loading, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
