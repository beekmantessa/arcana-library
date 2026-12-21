import { NavLink } from "react-router-dom";
import { useAuthContext } from "../../context/AuthContext";
import styles from "./Navbar.module.css";

// Simpele inline SVG-iconen, zodat we geen extra icon-library-dependency
// nodig hebben. Elk icoon is een losse functie zodat de JSX in de render
// hieronder leesbaar blijft.
function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M4 5.5C4 4.67 4.67 4 5.5 4H11a2 2 0 0 1 2 2v14a1.5 1.5 0 0 0-1.5-1.5H4V5.5Z" />
      <path d="M20 5.5c0-.83-.67-1.5-1.5-1.5H13a2 2 0 0 0-2 2v14a1.5 1.5 0 0 1 1.5-1.5H20V5.5Z" />
    </svg>
  );
}

function BookmarkIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M6 4h12v16l-6-4-6 4V4Z" />
    </svg>
  );
}

function ListIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M8 6h12M8 12h12M8 18h12" strokeLinecap="round" />
      <circle cx="4" cy="6" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="4" cy="12" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="4" cy="18" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5 20c1.2-3.5 4-5.3 7-5.3s5.8 1.8 7 5.3" strokeLinecap="round" />
    </svg>
  );
}

function LogoutIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M9 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3" strokeLinecap="round" />
      <path d="M15 16l4-4-4-4M19 12H9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuthContext();

  // NavLink geeft automatisch een "active" class mee aan de className-functie
  // hieronder, zodat de huidige pagina de gouden "pil"-stijl krijgt zoals in Figma.
  function linkClassName({ isActive }) {
    return isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink;
  }

  return (
    <header className={styles.navbar}>
      <NavLink to="/" className={styles.logo}>
        <BookIcon />
        <span>Arcana</span>
      </NavLink>

      <nav className={styles.navLinks} aria-label="Hoofdnavigatie">
        <NavLink to="/" end className={linkClassName}>
          <BookIcon />
          Home
        </NavLink>
        <NavLink to="/bookshelf" className={linkClassName}>
          <BookmarkIcon />
          Boekenplank
        </NavLink>
        <NavLink to="/lists" className={linkClassName}>
          <ListIcon />
          Lijsten
        </NavLink>
      </nav>

      <div className={styles.userSection}>
        {isAuthenticated ? (
          <>
            <span className={styles.userName}>
              <UserIcon />
              {user?.username || user?.email || "lezer"}
            </span>
            <button
              type="button"
              onClick={logout}
              className={styles.logoutButton}
              aria-label="Uitloggen"
            >
              <LogoutIcon />
            </button>
          </>
        ) : (
          <NavLink to="/login" className={styles.navLink}>
            <UserIcon />
            Inloggen
          </NavLink>
        )}
      </div>
    </header>
  );
}
