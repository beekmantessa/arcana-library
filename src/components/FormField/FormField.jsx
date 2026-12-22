import { useState } from "react";
import styles from "./FormField.module.css";

// Herbruikbaar invoerveld met label en foutmelding.
function FormField({ id, label, type = "text", value, onChange, error, ...rest }) {
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";
    const inputType = isPassword && showPassword ? "text" : type;

    return (
        <div className={styles.field}>
            <label htmlFor={id} className={styles.label}>
                {label}
            </label>

            <div className={styles.inputWrapper}>
                <input
                    id={id}
                    type={inputType}
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    className={error ? `${styles.input} ${styles.inputError}` : styles.input}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${id}-error` : undefined}
                    {...rest}
                />

                {isPassword && (
                    <button
                        type="button"
                        className={styles.toggle}
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? "Wachtwoord verbergen" : "Wachtwoord tonen"}
                    >
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
                            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                            <circle cx="12" cy="12" r="3" />
                        </svg>
                    </button>
                )}
            </div>

            {error && (
                <p id={`${id}-error`} className={styles.error}>
                    {error}
                </p>
            )}
        </div>
    );
}

export default FormField;