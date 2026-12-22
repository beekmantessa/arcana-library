import { useState } from "react";
import { useAuthContext } from "../context/AuthContext";
import { loginUser, registerUser, getUsers, createList } from "../api/noviApi";
import { decodeToken } from "../helpers/decodeToken";

// Elke nieuwe gebruiker krijgt deze drie lijsten voor zijn boekenplank
const DEFAULT_LISTS = ["Wil ik lezen", "Lees ik nu", "Gelezen"];

export function useAuth() {
  const { login, logout, user, token, isAuthenticated } = useAuthContext();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // Logt in bij NOVI en bewaart de gebruiker met id in de context.
  async function loginAndStore({ email, password }) {
    const response = await loginUser({ email, password });
    const { userId } = decodeToken(response.token);
    const userWithId = { ...response.user, id: userId };
    login(userWithId, response.token);
    return { user: userWithId, token: response.token };
  }

  async function handleLogin({ email, password }) {
    setIsSubmitting(true);
    setError(null);
    try {
      await loginAndStore({ email, password });
      return true;
    } catch {
      setError("Onjuist e-mailadres of wachtwoord. Controleer je gegevens en probeer het opnieuw.");
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleRegister({ email, password }) {
    setIsSubmitting(true);
    setError(null);
    try {
      // 0. Bestaat dit e-mailadres al?
      const users = await getUsers();
      const emailExists = users.some(
          (existingUser) => existingUser.email.toLowerCase() === email.toLowerCase()
      );
      if (emailExists) {
        setError("Dit e-mailadres is al in gebruik. Log in of kies een ander e-mailadres.");
        return false;
      }

      // 1. Account aanmaken
      await registerUser({ email, password });

      // 2. Meteen inloggen, zodat de gebruiker niet opnieuw hoeft in te vullen
      const { user: newUser, token: newToken } = await loginAndStore({ email, password });

      // 3. De standaardlijsten voor de boekenplank aanmaken
      for (const name of DEFAULT_LISTS) {
        await createList({ name, userId: newUser.id, token: newToken });
      }

      return true;
    } catch {
      setError("Aanmelden is niet gelukt. Probeer het later opnieuw.");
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
    handleRegister,
    logout,
  };
}