import styles from "./SearchBar.module.css";

// Herbruikbare zoekbalk. De ouder bewaart wat er getypt is (value)
// en krijgt via callback props te horen wat de gebruiker doet.
function SearchBar({ value, onChange, onSearch, placeholder = "Zoeken…" }) {
    function handleSubmit(event) {
        event.preventDefault(); // voorkomt dat de pagina herlaadt
        onSearch();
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
                value={value}
                onChange={(event) => onChange(event.target.value)}
            />
            <button type="submit" className={styles.button}>
                Zoeken
            </button>
        </form>
    );
}

export default SearchBar;