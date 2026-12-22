import { useState } from "react";
import styles from "./SearchBar.module.css";

// Herbruikbare zoekbalk. De component houdt zelf bij wat er getypt wordt,
// en meldt via callback props aan zijn ouder wanneer er gezocht of gewist wordt.
function SearchBar({ placeholder = "Zoeken…", onSearch, onClear }) {
    const [input, setInput] = useState("");

    function handleSubmit(event) {
        event.preventDefault(); // voorkomt dat de pagina herlaadt
        onSearch(input.trim());
    }

    function handleChange(event) {
        const value = event.target.value;
        setInput(value);
        // Zoekbalk leeggemaakt? Laat de ouder weten dat de resultaten weg mogen
        if (value === "") {
            onClear();
        }
    }

    return (
        <form className={styles.form} onSubmit={handleSubmit} role="search">
            <label htmlFor="search" className={styles.visuallyHidden}>
                {placeholder}
            </label>
            <input
                id="search"
                type="search"
                className={styles.input}
                placeholder={placeholder}
                value={input}
                onChange={handleChange}
            />
            <button type="submit" className={styles.button}>
                Zoeken
            </button>
        </form>
    );
}

export default SearchBar;