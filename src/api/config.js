// Centrale plek voor alle basis-URLs en headers.

export const OPEN_LIBRARY_BASE_URL = "https://openlibrary.org";
export const OPEN_LIBRARY_COVERS_URL = "https://covers.openlibrary.org";

// Open Library vraagt om een User-Agent header met appnaam + contact,
export const OPEN_LIBRARY_USER_AGENT = `${
  import.meta.env.VITE_OPEN_LIBRARY_APP_NAME || "ArcanaLibrary"
} (${import.meta.env.VITE_OPEN_LIBRARY_CONTACT_EMAIL || "onbekend@example.com"})`;

export const NOVI_API_BASE_URL =
  import.meta.env.VITE_NOVI_API_URL ||
  "https://novi-backend-api-wgsgz.ondigitalocean.app";

// GUID van project, te vinden nadat je een Project ID hebt
export const NOVI_PROJECT_ID = import.meta.env.VITE_NOVI_PROJECT_ID || "";
