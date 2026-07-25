import type { QueryClient } from "@tanstack/react-query";
import type { PropsWithChildren } from "react";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { Parse } from "@/lib/parse";
import { normalizeParseError } from "@/lib/parse-errors";

interface AuthContextValue {
  user: Parse.User | null;
  isAuthenticated: boolean;
  login: (identity: string, password: string) => Promise<void>;
  register: (values: RegisterValues) => Promise<void>;
  logout: () => Promise<void>;
  handleSessionExpired: () => Promise<void>;
}

interface RegisterValues {
  username: string;
  email: string;
  password: string;
}

const AuthContext = createContext<AuthContextValue | null>(null);

interface AuthProviderProps extends PropsWithChildren {
  queryClient: QueryClient;
}

export function AuthProvider({ children, queryClient }: AuthProviderProps) {
  const [user, setUser] = useState<Parse.User | null>(() => Parse.User.current());

  const clearSession = useCallback(async () => {
    await Parse.User.logOut();
    queryClient.clear();
    setUser(null);
  }, [queryClient]);

  const login = useCallback(
    async (identity: string, password: string) => {
      try {
        const nextUser = await Parse.User.logIn(identity, password);
        setUser(nextUser);
      } catch (error) {
        throw normalizeParseError(error);
      }
    },
    [],
  );

  const register = useCallback(async (values: RegisterValues) => {
    try {
      const nextUser = new Parse.User();
      nextUser.set("username", values.username);
      nextUser.set("email", values.email);
      nextUser.set("password", values.password);
      await nextUser.signUp();
      setUser(nextUser);
    } catch (error) {
      throw normalizeParseError(error);
    }
  }, []);

  const logout = useCallback(async () => {
    await clearSession();
  }, [clearSession]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
      handleSessionExpired: clearSession,
    }),
    [clearSession, login, logout, register, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
