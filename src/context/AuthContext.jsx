import { createContext, useContext, useEffect, useState } from 'react';
import {
  STORAGE_KEYS,
  getStorageItem,
  removeStorageItem,
  setStorageItem,
} from '../utils/storage.js';

const AuthContext = createContext(null);

function readValidSessionUser() {
  const stored = getStorageItem(STORAGE_KEYS.AUTH_USER, null);
  if (
    !stored ||
    typeof stored !== 'object' ||
    typeof stored.email !== 'string' ||
    !stored.email.trim() ||
    typeof stored.fullName !== 'string' ||
    !stored.fullName.trim()
  ) {
    return null;
  }
  return stored;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readValidSessionUser);
  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const saved = getStorageItem(STORAGE_KEYS.REGISTERED_USERS, []);
    return Array.isArray(saved) ? saved : [];
  });

  useEffect(() => {
    if (user) {
      setStorageItem(STORAGE_KEYS.AUTH_USER, user);
    } else {
      removeStorageItem(STORAGE_KEYS.AUTH_USER);
    }
  }, [user]);

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.REGISTERED_USERS, registeredUsers);
  }, [registeredUsers]);

  function register({ fullName, email, password }) {
    const normalizedEmail = email.trim().toLowerCase();
    const exists = registeredUsers.some(
      (account) => account.email.toLowerCase() === normalizedEmail
    );
    if (exists) {
      return {
        ok: false,
        error: 'An account with this email already exists. Please log in instead.',
      };
    }

    const newRecord = {
      id: `usr-${Date.now()}`,
      fullName: fullName.trim(),
      email: normalizedEmail,
      password,
      createdAt: new Date().toISOString(),
    };

    const sessionUser = {
      id: newRecord.id,
      fullName: newRecord.fullName,
      email: newRecord.email,
      createdAt: newRecord.createdAt,
    };

    setRegisteredUsers((prev) => [...prev, newRecord]);
    setUser(sessionUser);
    return { ok: true, user: sessionUser };
  }

  function login({ email, password }) {
    const normalizedEmail = email.trim().toLowerCase();
    const matched = registeredUsers.find(
      (account) => account.email.toLowerCase() === normalizedEmail
    );

    if (matched) {
      if (matched.password !== password) {
        return {
          ok: false,
          error: 'Incorrect password. Please try again.',
        };
      }
      const sessionUser = {
        id: matched.id,
        fullName: matched.fullName,
        email: matched.email,
        createdAt: matched.createdAt,
      };
      setUser(sessionUser);
      return { ok: true, user: sessionUser };
    }

    const derivedName = normalizedEmail
      .split('@')[0]
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, (ch) => ch.toUpperCase());

    const sessionUser = {
      id: `usr-${Date.now()}`,
      fullName: derivedName || 'Customer',
      email: normalizedEmail,
      createdAt: new Date().toISOString(),
    };
    setUser(sessionUser);
    return { ok: true, user: sessionUser };
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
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
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
