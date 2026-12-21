import { useState } from "react";
import { useBooks } from "../../hooks/useBooks";
import { toBookCardProps } from "../../api/openLibraryApi";
import BookCard from "../../components/BookCard/BookCard.jsx";
import BookRow from "../../components/BookRow/BookRow.jsx";
import styles from "./Home.module.css";

// Zoekopdracht voor Open Library: fantasy, sciencefiction en dystopie
const FANTASY = '(subject:fantasy OR subject:"science fiction" OR subject:dystopias)';

// "Nieuw" = boeken van dit jaar en vorig jaar
const currentYear = new Date().getFullYear();
const RECENT_FANTASY = `${FANTASY} first_publish_year:[${currentYear - 1} TO ${currentYear}]`;

// Laat alleen boeken mét cover zien, en maximaal 15 per rij
function withCovers(books, max = 15) {
    return books.filter((book) => book.cover_i).slice(0, max);
}

function Home() {
    // Wat de gebruiker op dit moment in de zoekbalk typt
    const [searchInput, setSearchInput] = useState("");
    // De zoekterm die echt gezocht wordt (pas na klikken op "Zoeken")
    const [searchQuery, setSearchQuery] = useState("");

    // Zoekresultaten + de twee vaste rijen
    const search = useBooks(searchQuery);
    const newBooks = useBooks(RECENT_FANTASY, { limit: 40, sort: "readinglog" });
    const popularBooks = useBooks(FANTASY, { limit: 40, sort: "readinglog" });

    // Boeken die al in "Nieuw" staan, niet nog eens tonen bij "Populair"
    const newBookCards = withCovers(newBooks.books);
    const newBookKeys = newBookCards.map((book) => book.key);
    const popularBookCards = withCovers(
        popularBooks.books.filter((book) => !newBookKeys.includes(book.key))
    );

    function handleSubmit(event) {
        event.preventDefault(); // voorkomt dat de pagina herlaadt
        setSearchQuery(searchInput.trim());
    }

    function handleInputChange(event) {
        const value = event.target.value;
        setSearchInput(value);
        // Zoekbalk leeggemaakt? Dan ook de resultaten weghalen
        if (value === "") {
            setSearchQuery("");
        }
    }

    function clearSearch() {
        setSearchInput("");
        setSearchQuery("");
    }

    return (
        <main className={styles.page}>
            <section className={styles.banner}>
                <p className={styles.eyebrow}>✦ Jouw volgende hoofdstuk</p>
                <h1 className={styles.title}>Ontdek jouw volgende avontuur</h1>
                <p className={styles.subtitle}>
                    Vind fantasy en young adult die je niet meer weglegt.
                </p>

                <form className={styles.searchForm} onSubmit={handleSubmit} role="search">
                    <label htmlFor="search" className={styles.visuallyHidden}>
                        Zoek op titel of auteur
                    </label>
                    <input
                        id="search"
                        type="search"
                        className={styles.searchInput}
                        placeholder="Zoek op titel of auteur…"
                        value={searchInput}
                        onChange={handleInputChange}
                    />
                    <button type="submit" className={styles.searchButton}>
                        Zoeken
                    </button>
                </form>
            </section>

            {searchQuery && (
                <section className={styles.results} aria-live="polite">
                    <div className={styles.resultsHeader}>
                        <h2 className={styles.sectionTitle}>Resultaten voor "{searchQuery}"</h2>
                        <button type="button" className={styles.clearButton} onClick={clearSearch}>
                            ✕ Wis zoekopdracht
                        </button>
                    </div>

                    {search.isLoading && <p>Boeken laden…</p>}
                    {search.error && <p className={styles.error}>Er ging iets mis: {search.error}</p>}
                    {!search.isLoading && !search.error && search.books.length === 0 && (
                        <p>Geen boeken gevonden. Probeer een andere zoekterm.</p>
                    )}

                    <div className={styles.grid}>
                        {search.books.map((book) => (
                            <BookCard key={book.key} {...toBookCardProps(book)} />
                        ))}
                    </div>
                </section>
            )}

            <BookRow
                title="Nieuw"
                label="01 / Net binnen"
                books={newBookCards}
                isLoading={newBooks.isLoading}
                error={newBooks.error}
            />

            <BookRow
                title="Populair"
                label="02 / Veelgelezen"
                books={popularBookCards}
                isLoading={popularBooks.isLoading}
                error={popularBooks.error}
            />
        </main>
    );
}

export default Home;