import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Role = "user" | "specialist";
export type User = { name: string; email: string; role: Role };

type AuthCtx = {
  user: User | null;
  login: (u: User) => void;
  logout: () => void;
};

const Ctx = createContext<AuthCtx>({ user: null, login: () => {}, logout: () => {} });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("nafsy_user");
      if (raw) setUser(JSON.parse(raw));
    } catch {}
  }, []);

  const login = (u: User) => {
    setUser(u);
    try { localStorage.setItem("nafsy_user", JSON.stringify(u)); } catch {}
  };
  const logout = () => {
    setUser(null);
    try { localStorage.removeItem("nafsy_user"); } catch {}
  };

  return <Ctx.Provider value={{ user, login, logout }}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);
