
const API_BASE_URL = import.meta.env?.VITE_API_BASE_URL;


let globalHandleTokenExpired = null;

export function setTokenExpiredHandler(handler) {
  globalHandleTokenExpired = handler;
}



/**
 * fetchWithAuth
 * - Ajoute le JWT depuis localStorage (Authorization: Bearer ...)
 * - Sérialise le body JSON si nécessaire
 * - Gère les réponses JSON/texte + erreurs HTTP
 * - Détecte automatiquement les tokens expirés (401/403)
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


  // console.log("fetchWithAuth called:", method, `${API_BASE_URL}${path}`, "Token:", token);


  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: finalHeaders,
    body: body ? JSON.stringify(body) : undefined,
  });

  const contentType = res.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");
  const data = isJson ? await res.json() : await res.text();

  if (!res.ok) {

    if (res.status === 401 || res.status === 403) {
      console.log("Expired token detected in API call");

      
      if (globalHandleTokenExpired) {
        globalHandleTokenExpired();
      }

      
      const err = new Error("Session expired, please log in again");
      err.status = res.status;
      err.isTokenExpired = true;
      err.data = data;
      throw err;
    }

    // Gestion des autres erreurs (logique existante)
    const message =
      (isJson && data?.message) || res.statusText || "Erreur API";
    const err = new Error(message);
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data;
}



// Fonctions dédiées aux endpoints côté back-end, avec filtrage par museumId
export function getArtworksCount(museumId = null) {
  const query = museumId ? `?museumId=${museumId}` : "";
  return fetchWithAuth(`/museums/stats/artworks-count${query}`);
}

export function getTypesCount(museumId = null) {
  const query = museumId ? `?museumId=${museumId}` : "";
  return fetchWithAuth(`/museums/stats/types-count${query}`);
}

export function getByCentury(museumId = null) {
  const query = museumId ? `?museumId=${museumId}` : "";
  return fetchWithAuth(`/museums/stats/by-century${query}`);
}

export function getTopArtists(museumId = null) {
  const query = museumId ? `?museumId=${museumId}` : "";
  return fetchWithAuth(`/museums/stats/top-artists${query}`);
}


// Récupération de la liste des musées
export function getMuseumsList() {
  return fetchWithAuth(`/museums/stats/list-museums`);
}
