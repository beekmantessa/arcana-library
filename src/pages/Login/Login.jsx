import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import FormField from "../../components/FormField/FormField.jsx";
import styles from "./Login.module.css";

// Controleert de invoer voordat er iets naar de API gaat
function validate({ email, password }, isRegister) {
  const errors = {};
  if (!email) {
    errors.email = "Vul je e-mailadres in.";
  } else if (!email.includes("@")) {
    errors.email = "Vul een geldig e-mailadres in.";
  }
  if (!password) {
    errors.password = "Vul je wachtwoord in.";
  } else if (isRegister && password.length < 8) {
    errors.password = "Wachtwoord moet minimaal 8 tekens bevatten.";
  }
  return errors;
}

function Login() {
  // "login" of "register": bepaalt welk tabblad actief is
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const { handleLogin, handleRegister, isSubmitting, error } = useAuth();
  const navigate = useNavigate();

  const isRegister = mode === "register";

  function switchMode(newMode) {
    setMode(newMode);
    setFieldErrors({});
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const errors = validate({ email, password }, isRegister);
    setFieldErrors(errors);
    // Zijn er fouten? Dan niet versturen
    if (Object.keys(errors).length > 0) return;

    const isSuccessful = isRegister
        ? await handleRegister({ email, password })
        : await handleLogin({ email, password });

    if (isSuccessful) {
      navigate("/");
    }
  }

  return (
      <main className={styles.page}>
        <div className={styles.logo} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M4 5.5C4 4.67 4.67 4 5.5 4H11a2 2 0 0 1 2 2v14a1.5 1.5 0 0 0-1.5-1.5H4V5.5Z" />
            <path d="M20 5.5c0-.83-.67-1.5-1.5-1.5H13a2 2 0 0 0-2 2v14a1.5 1.5 0 0 1 1.5-1.5H20V5.5Z" />
          </svg>
        </div>
        <h1 className={styles.brand}>Arcana</h1>
        <p className={styles.tagline}>Een wereld tussen de bladzijden.</p>

        <section className={styles.card}>
          <div className={styles.tabs} role="tablist">
            <button
                type="button"
                role="tab"
                aria-selected={!isRegister}
                className={!isRegister ? `${styles.tab} ${styles.tabActive}` : styles.tab}
                onClick={() => switchMode("login")}
            >
              Inloggen
            </button>
            <button
                type="button"
                role="tab"
                aria-selected={isRegister}
                className={isRegister ? `${styles.tab} ${styles.tabActive}` : styles.tab}
                onClick={() => switchMode("register")}
            >
              Aanmelden
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <FormField
                id="email"
                label="E-mail"
                type="email"
                value={email}
                onChange={setEmail}
                error={fieldErrors.email}
                autoComplete="email"
            />
            <FormField
                id="password"
                label="Wachtwoord"
                type="password"
                value={password}
                onChange={setPassword}
                error={fieldErrors.password}
                autoComplete={isRegister ? "new-password" : "current-password"}
            />

            {/* Foutmelding van de API, bijv. verkeerd wachtwoord of e-mail al in gebruik */}
            {error && <p className={styles.error} role="alert">{error}</p>}

            <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
              {isSubmitting
                  ? "Even geduld…"
                  : isRegister
                      ? "Account aanmaken"
                      : "Inloggen"}
            </button>
          </form>
        </section>

        <p className={styles.footer}>✦ Jouw leeswereld ✦</p>
      </main>
  );
}

export default Login;