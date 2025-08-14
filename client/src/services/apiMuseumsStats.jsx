
const API_BASE_URL = import.meta.env?.VITE_API_BASE_URL ;

/**
 * fetchWithAuth
 * - Ajoute le JWT depuis localStorage (Authorization: Bearer ...)
 * - Sérialise le body JSON si nécessaire
 * - Gère les réponses JSON/texte + erreurs HTTP
 */
async function fetchWithAuth(path, { method = "GET", headers = {}, body } = {}) {
  const token = localStorage.getItem("token");
  const finalHeaders = { ...headers };

  if (body && !finalHeaders["Content-Type"]) {
    finalHeaders["Content-Type"] = "application/json";
  }
  if (token) {
    finalHeaders.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: finalHeaders,
    body: body ? JSON.stringify(body) : undefined,
  });

  const contentType = res.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");
  const data = isJson ? await res.json() : await res.text();

  if (!res.ok) {
    const message =
      (isJson && data?.message) || res.statusText || "Erreur API";
    const err = new Error(message);
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data;
}

// Fonctions dédiées aux endpoints côté back-end
export function getArtworksCount() {
  return fetchWithAuth("/museums/stats/artworks-count");
}

export function getTypesCount() {
  return fetchWithAuth("/museums/stats/types-count");
}

export function getByCentury() {
  return fetchWithAuth("/museums/stats/by-century");
}

export function getTopArtists() {
  return fetchWithAuth("/museums/stats/top-artists");
}
