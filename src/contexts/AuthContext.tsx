import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { userAPI } from "../services/api";

interface User {
  _id?: string;
  name: string;
  email: string;
  role?: "user" | "admin";
  avatarUrl?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (
    email: string,
    password: string,
    rememberMe?: boolean,
  ) => Promise<User>;
  register: (
    name: string,
    email: string,
    phone: string,
    password: string,
  ) => Promise<any>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // Synchronous State Initialization guarantees zero UI flicker on refresh
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem("buildestate_token"),
  );
  const [user, setUser] = useState<User | null>(() => {
    try {
      const stored = localStorage.getItem("buildestate_user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const handleAuthExpired = () => {
      setToken(null);
      setUser(null);
      localStorage.removeItem("buildestate_token");
      localStorage.removeItem("buildestate_user");
      window.location.href = "/signin";
    };
    window.addEventListener("auth-expired", handleAuthExpired);
    return () => window.removeEventListener("auth-expired", handleAuthExpired);
  }, []);

  const login = useCallback(
    async (email: string, password: string, rememberMe?: boolean) => {
      try {
        // First try normal user login
        const { data } = await userAPI.login({ email, password, rememberMe });

        if (data.success) {
          localStorage.setItem("buildestate_token", data.token);
          localStorage.setItem("buildestate_user", JSON.stringify(data.user));
          setToken(data.token);
          setUser(data.user);
          return data.user;
        }

        // If normal login fails because the email isn't in normal DB, check Admin DB fallback
        if (data.message === "Email not found") {
          try {
            const { data: adminData } = await userAPI.adminLogin({
              email,
              password,
            });
            if (adminData.success) {
              const adminUser = {
                name: "Administrator",
                email,
                role: "admin" as const,
              };
              localStorage.setItem("buildestate_token", adminData.token);
              localStorage.setItem(
                "buildestate_user",
                JSON.stringify(adminUser),
              );
              setToken(adminData.token);
              setUser(adminUser);
              return adminUser;
            }
          } catch (adminErr: any) {
            // If admin fallback also fails, throw general invalid credentials
            throw new Error("Invalid credentials");
          }
        }

        // If normal login failed for any other reason (e.g., Invalid password, Needs verification)
        throw new Error(data.message || "Authentication failed");
      } catch (err: any) {
        // Correctly captures both Axios errors and manually thrown Errors
        throw new Error(
          err.response?.data?.message || err.message || "Authentication failed",
        );
      }
    },
    [],
  );

  const register = useCallback(
    async (name: string, email: string, phone: string, password: string) => {
      try {
        const { data } = await userAPI.register({
          fullName: name,
          email,
          phone,
          password,
        });
        if (data.success) {
          return data; // Backend handles email verification flow, doesn't immediately log in
        }
        throw new Error(data.message || "Registration failed");
      } catch (err: any) {
        throw new Error(
          err.response?.data?.message || err.message || "Registration failed",
        );
      }
    },
    [],
  );

  const logout = useCallback(() => {
    userAPI.logout().catch(() => {});
    localStorage.removeItem("buildestate_token");
    localStorage.removeItem("buildestate_user");
    setToken(null);
    setUser(null);
    window.location.href = "/signin";
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token && !!user,
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
