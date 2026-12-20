import { useState } from "react";
import { useAuthContext } from "../context/AuthContext";
import { loginUser } from "../api/noviApi";

// LET OP: geen handleRegister meer. De NOVI Dynamic API ondersteunt geen
// self-service registratie (accounts staan vast in het JSON-configuratie-
// bestand). De Login-pagina toont daarom de beschikbare testaccounts i.p.v.
// een registratieformulier. Zie verantwoordingsdocument voor de motivatie.
export function useAuth() {
  const { login, logout, user, token, isAuthenticated } = useAuthContext();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  async function handleLogin({ email, password }) {
    setIsSubmitting(true);
    setError(null);
    try {
      const response = await loginUser({ email, password });
      login(response.user, response.token);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    user,
    token,
    isAuthenticated,
    isSubmitting,
    error,
    handleLogin,
    logout,
  };
}
