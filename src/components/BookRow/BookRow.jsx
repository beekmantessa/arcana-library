import { useRef } from "react";
import BookCard from "../BookCard/BookCard.jsx";
import { toBookCardProps } from "../../api/openLibraryApi";
import styles from "./BookRow.module.css";

// Eén horizontale, swipebare rij boeken met titel, zoals "Nieuw" of "Populair".
function BookRow({ title, label, books, isLoading, error }) {
    // Verwijzing naar de scrollbare rij, zodat de pijlknoppen hem kunnen verschuiven
    const scrollRef = useRef(null);

    function scroll(direction) {
        const row = scrollRef.current;
        // Schuif ongeveer één schermbreedte op, naar links (-1) of rechts (1)
        row.scrollBy({ left: direction * row.clientWidth * 0.8, behavior: "smooth" });
    }

    return (
        <section className={styles.row}>
            <header className={styles.header}>
                <h2 className={styles.title}>{title}</h2>
                {label && <span className={styles.label}>{label}</span>}
            </header>

            {isLoading && <p className={styles.message}>Boeken laden…</p>}
            {error && <p className={styles.error}>Kon boeken niet laden: {error}</p>}

            {!isLoading && !error && (
                <div className={styles.carousel}>
                    <button
                        type="button"
                        className={`${styles.arrow} ${styles.arrowLeft}`}
                        onClick={() => scroll(-1)}
                        aria-label={`Scroll ${title} naar links`}
                    >
                        ‹
                    </button>

                    <div className={styles.books} ref={scrollRef}>
                        {books.map((book) => (
                            <BookCard key={book.key} {...toBookCardProps(book)} />
                        ))}
                    </div>

                    <button
                        type="button"
                        className={`${styles.arrow} ${styles.arrowRight}`}
                        onClick={() => scroll(1)}
                        aria-label={`Scroll ${title} naar rechts`}
                    >
                        ›
                    </button>
                </div>
            )}
        </section>
    );
}

export default BookRow;