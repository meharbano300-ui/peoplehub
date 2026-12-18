import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);
const KEY = "ph_auth_phone";

export function AuthProvider({ children }) {
  const [phone, setPhone] = useState(() => localStorage.getItem(KEY));

  const value = useMemo(
    () => ({
      phone,
      isAuthenticated: Boolean(phone),
      login: (p) => { localStorage.setItem(KEY, p); setPhone(p); },
      logout: () => { localStorage.removeItem(KEY); setPhone(null); },
    }),
    [phone]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
