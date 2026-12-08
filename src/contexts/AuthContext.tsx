import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

export type UserRole = 'customer' | 'driver' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string; role?: UserRole }>;
  register: (data: { name: string; email: string; phone: string; password: string }) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isAdmin: boolean;
  isDriver: boolean;
  isCustomer: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo accounts
const DEMO_USERS: (User & { password: string })[] = [
  { id: 'cust-1', email: 'customer@demo.com', name: 'Thabo Molefe', phone: '082 123 4567', role: 'customer', password: 'demo123' },
  { id: 'drv-1', email: 'driver@demo.com', name: 'Sipho Dlamini', phone: '083 987 6543', role: 'driver', password: 'demo123' },
  { id: 'adm-1', email: 'admin@demo.com', name: 'Asante Admin', phone: '068 231 1109', role: 'admin', password: 'demo123' },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('asante_user');
    if (stored) {
      try {
        const parsed: unknown = JSON.parse(stored);
      if (parsed && typeof parsed === 'object') {
        const candidate = parsed as User;
        if (typeof candidate.id === 'string' && typeof candidate.email === 'string' &&
            typeof candidate.name === 'string' && ['customer', 'driver', 'admin'].includes(candidate.role)) {
          setUser(candidate);
        } else {
          localStorage.removeItem('asante_user');
        }
      } else {
        localStorage.removeItem('asante_user');
      }
      } catch {}
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const found = DEMO_USERS.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (found) {
      const { password: _, ...safeUser } = found;
      setUser(safeUser);
      localStorage.setItem('asante_user', JSON.stringify(safeUser));
      return { success: true, role: safeUser.role };
    }
    return { success: false, error: 'Invalid email or password' };
  };

  const register = async (data: { name: string; email: string; phone: string; password: string }) => {
    if (DEMO_USERS.some(u => u.email.toLowerCase() === data.email.toLowerCase())) {
      return { success: false, error: 'Email already registered' };
    }
    const newUser: User = {
      id: `cust-${Date.now()}`,
      email: data.email,
      name: data.name,
      phone: data.phone,
      role: 'customer',
    };
    setUser(newUser);
    localStorage.setItem('asante_user', JSON.stringify(newUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('asante_user');
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      register,
      logout,
      isAdmin: user?.role === 'admin',
      isDriver: user?.role === 'driver',
      isCustomer: user?.role === 'customer' || !user,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
