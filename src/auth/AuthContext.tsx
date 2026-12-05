import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

export interface User {
  email: string;
  name: string;
}

interface AuthValue {
  user: User | null;
  login: (email: string, password: string) => boolean;
  signup: (email: string, password: string, name: string) => boolean;
  logout: () => void;
}

const STORAGE_KEY = 'user';
const AuthContext = createContext<AuthValue | null>(null);

function readStoredUser(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

/** Mock auth, same behaviour as CP-mock's AuthService: any non-empty credentials succeed. */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(readStoredUser);

  const persist = useCallback((next: User) => {
    setUser(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }, []);

  const value = useMemo<AuthValue>(
    () => ({
      user,
      login: (email, password) => {
        if (!email || !password) return false;
        persist({ email, name: email.split('@')[0] });
        return true;
      },
      signup: (email, password, name) => {
        if (!email || !password || !name) return false;
        persist({ email, name });
        return true;
      },
      logout: () => {
        setUser(null);
        localStorage.removeItem(STORAGE_KEY);
      },
    }),
    [user, persist],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
