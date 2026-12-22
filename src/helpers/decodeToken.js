// Haalt de gegevens uit het middelste deel van een JWT-token.
// Daarin staat o.a. het userId en wanneer de token verloopt (exp).
export function decodeToken(token) {
    const payload = token.split(".")[1];
    // JWT gebruikt een URL-veilige variant van Base64: - en _ terugzetten naar + en /
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(base64));
}