'use client';

import { createContext, useContext, ReactNode, useSyncExternalStore } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
}

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const FAKE_USERS = [
  {
    id: '1',
    name: 'Admin',
    email: 'admin@idealhouse.com',
    password: 'admin123',
    isAdmin: true,
  },
  {
    id: '2',
    name: 'User',
    email: 'user@idealhouse.com',
    password: 'user123',
    isAdmin: false,
  },
];

const SESSION_KEY = 'auth_user';
const SESSION_EVENT = 'ideal-house:demo-session';

function readSession() {
  return localStorage.getItem(SESSION_KEY);
}

function parseSession(session: string | null): User | null {
  if (!session) return null;
  try {
    const value = JSON.parse(session);
    if (value && typeof value.id === 'string' && typeof value.name === 'string'
      && typeof value.email === 'string' && typeof value.isAdmin === 'boolean') return value;
  } catch {
    return null;
  }
  return null;
}

function subscribeToSession(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(SESSION_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(SESSION_EVENT, onChange);
  };
}

function writeSession(user: User | null) {
  if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  else localStorage.removeItem(SESSION_KEY);
  window.dispatchEvent(new Event(SESSION_EVENT));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const session = useSyncExternalStore(subscribeToSession, readSession, () => null);
  const user = parseSession(session);

  const login = async (email: string, password: string) => {
    const found = FAKE_USERS.find(
      u => u.email === email && u.password === password
    );

    if (!found) {
      throw new Error('Invalid credentials');
    }

    const loggedUser: User = {
      id: found.id,
      name: found.name,
      email: found.email,
      isAdmin: found.isAdmin,
    };

    writeSession(loggedUser);
  };

  const register = async (name: string, email: string, password: string) => {
    const newUser: User = {
      id: Math.random().toString(),
      name,
      email,
      isAdmin: false,
    };

    writeSession(newUser);
  };

  const logout = () => {
    writeSession(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
