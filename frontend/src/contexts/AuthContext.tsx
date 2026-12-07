import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import type { PropsWithChildren } from "react";
import { login, getMe } from "../features/auth/authService";
import type { AuthUser } from "../features/auth/authService";
import { AUTH_TOKEN_KEY } from "../lib/api";

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const restoreSession = async () => {
      const token = localStorage.getItem(AUTH_TOKEN_KEY);

      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const authenticatedUser = await getMe();

        if (active) {
          setUser(authenticatedUser);
        }
      } catch (error) {
        if (
          axios.isAxiosError(error) &&
          [401, 403].includes(error.response?.status ?? 0)
        ) {
          localStorage.removeItem(AUTH_TOKEN_KEY);
        }

        if (active) {
          setUser(null);
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    void restoreSession();

    return () => {
      active = false;
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    const response = await login({ email, password });

    localStorage.setItem(AUTH_TOKEN_KEY, response.access_token);

    setUser(response.user);
  };

  const signOut = () => {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth deve ser utilizado dentro de AuthProvider.");
  }

  return context;
};
