import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import styles from "./Login.module.css";

export default function Login() {
  // Voor elk invoerveld een eigen stukje state. Dat is iets meer typwerk
  // dan één groot object, maar wel makkelijker te volgen: elke useState
  // hoort duidelijk bij één input.
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Deze hook regelt het praten met de NOVI API en houdt bij of we aan het
  // laden zijn of een foutmelding hebben gekregen (zie src/hooks/useAuth.js).
  const { handleLogin, isSubmitting, error } = useAuth();

  // navigate() gebruiken we om de gebruiker na een geslaagde login door te
  // sturen naar de homepage.
  const navigate = useNavigate();

  async function handleSubmit(event) {
    // Voorkomt dat de browser de pagina herlaadt bij het versturen van het
    // formulier (het standaardgedrag van een HTML-formulier).
    event.preventDefault();

    const isSuccessful = await handleLogin({ email, password });

    if (isSuccessful) {
      navigate("/");
    }
    // Bij een mislukte login hoeven we hier niets te doen: de foutmelding
    // uit de hook (variabele "error") wordt hieronder al getoond.
  }

  return (
    <div className={styles.page}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h1 className={styles.title}>Inloggen</h1>
        <p className={styles.subtitle}>Log in om je boekenplank en lijsten te beheren.</p>

        <label className={styles.label} htmlFor="email">
          E-mailadres
        </label>
        <input
          id="email"
          type="email"
          className={styles.input}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label className={styles.label} htmlFor="password">
          Wachtwoord
        </label>
        <input
          id="password"
          type="password"
          className={styles.input}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        {error && <p className={styles.error}>{error}</p>}

        <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
          {isSubmitting ? "Bezig met inloggen..." : "Inloggen"}
        </button>

        {/*
          Let op: de NOVI Dynamic API ondersteunt geen self-service
          registratie (zie verantwoordingsdocument). We tonen daarom geen
          "Registreren"-link, maar wijzen op de vooraf aangemaakte
          testaccounts uit novi-api-config.json.
        */}
        <p className={styles.hint}>
          Nog geen account? Gebruik een van de testaccounts uit{" "}
          <code>novi-api-config.json</code>.
        </p>
      </form>
    </div>
  );
}
