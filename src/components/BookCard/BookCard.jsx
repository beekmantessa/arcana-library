import { Link } from "react-router-dom";
import styles from "./BookCard.module.css";

// Eén boekkaart. Alle gegevens komen binnen via props,
// zodat dezelfde kaart overal in de app gebruikt kan worden.
function BookCard({ workId, title, author, coverUrl, rating }) {
    return (
        <article className={styles.card}>
            <Link to={`/books/${workId}`} className={styles.link}>
                {coverUrl ? (
                    <img src={coverUrl} alt={`Cover van ${title}`} className={styles.cover} />
                ) : (
                    <div className={styles.placeholder} aria-hidden="true">
                        Geen cover
                    </div>
                )}

                <h3 className={styles.title}>{title}</h3>
            </Link>

            <p className={styles.author}>{author || "Onbekende auteur"}</p>

            {rating && <p className={styles.rating}>★ {rating.toFixed(1)}</p>}
        </article>
    );
}

export default BookCard;