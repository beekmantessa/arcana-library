import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

const STORAGE_KEY = "arcana_auth";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Bij het opstarten: kijk of er al login-gegevens in sessionStorage staan,
  // zodat een gebruiker niet steeds opnieuw hoeft in te loggen na een refresh.
  useEffect(() => {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) {
      const { user: storedUser, token: storedToken } = JSON.parse(stored);
      setUser(storedUser);
      setToken(storedToken);
    }
    setIsLoading(false);
  }, []);

  // userData heeft de vorm { id, email, roles } zoals geretourneerd door
  // POST /api/login van de NOVI Dynamic API.
  function login(userData, accessToken) {
    setUser(userData);
    setToken(accessToken);
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ user: userData, token: accessToken })
    );
  }

  function logout() {
    setUser(null);
    setToken(null);
    sessionStorage.removeItem(STORAGE_KEY);
  }

  const value = {
    user,
    token,
    isAuthenticated: Boolean(token),
    isLoading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext moet binnen een AuthProvider gebruikt worden");
  }
  return context;
}
