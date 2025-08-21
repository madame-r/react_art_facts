import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { useAuth } from "./AuthContext";
import {
  getArtworksCount,
  getTypesCount,
  getByCentury,
  getTopArtists,
  getMuseumsList,
} from "../services/apiMuseumsStats";

const MuseumsStatsContext = createContext(null);

export function MuseumsStatsProvider({ children }) {

  // Vérification de l'authentification
  const { isAuthenticated, token } = useAuth(); 

  // Chargement des statistiques
  const [artworksCount, setArtworksCount] = useState(null);
  const [typesCount, setTypesCount] = useState(null);
  const [byCentury, setByCentury] = useState(null);
  const [topArtists, setTopArtists] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Chargement de la liste des musées
  const [selectedMuseumId, setSelectedMuseumId] = useState(null);
  const [museumsList, setMuseumsList] = useState([]);

  // NOUVEAU : Charger les musées seulement quand l'utilisateur est authentifié
  useEffect(() => {
    async function loadMuseums() {

      if (!isAuthenticated || !token) {
        console.log("Unauthenticated user, no museums loading");
        return;
      }

      try {
        console.log("Loading museums with valid token");
        const data = await getMuseumsList();
        setMuseumsList(data.data || []);

        // Si aucun musée sélectionné, sélectionner automatiquement le premier
        if (!selectedMuseumId && data.data && data.data.length > 0) {
          setSelectedMuseumId(data.data[0].museumId);
        }
      } catch (err) {
        console.error("Error loading museums:", err);
        setError(err.message || "Error loading museums");
      }
    }

    loadMuseums();
  }, [isAuthenticated, token, selectedMuseumId]); 

  // Fonction générique pour charger toutes les stats
  const refreshAllStats = useCallback(
    async (museumId = selectedMuseumId) => {
      if (!museumId || !isAuthenticated || !token) return;

      setLoading(true);
      setError(null);

      try {
        const [artworks, types, centuries, artists] = await Promise.all([
          getArtworksCount(museumId),
          getTypesCount(museumId),
          getByCentury(museumId),
          getTopArtists(museumId),
        ]);

        setArtworksCount(artworks.data);
        setTypesCount(types.data);
        setByCentury(centuries.data);
        setTopArtists(artists);
      } catch (e) {
        setError(e.message || "Erreur lors du chargement des statistiques");
      } finally {
        setLoading(false);
      }
    },
    [selectedMuseumId, isAuthenticated, token]
  );

  // Fonction pour changer le musée et recharger les stats
  const selectMuseum = useCallback(
    (museumId) => {
      setSelectedMuseumId(museumId);
      refreshAllStats(museumId);
    },
    [refreshAllStats]
  );

  // Nettoyer les données quand l'utilisateur se déconnecte

  useEffect(() => {

    if (!isAuthenticated) {
      console.log("Utilisateur déconnecté, nettoyage des données");
      setArtworksCount(null);
      setTypesCount(null);
      setByCentury(null);
      setTopArtists(null);
      setSelectedMuseumId(null);
      setMuseumsList([]);
      setError(null);
    }
    
  }, [isAuthenticated]);

  const value = {
    // États
    artworksCount,
    typesCount,
    byCentury,
    topArtists,
    loading,
    error,
    selectedMuseumId,
    museumsList,

    // Actions
    refreshAllStats,
    selectMuseum,
  };

  return (
    <MuseumsStatsContext.Provider value={value}>
      {children}
    </MuseumsStatsContext.Provider>
  );
}

// Hook pour utiliser facilement le contexte
export function useMuseumsStats() {
  const ctx = useContext(MuseumsStatsContext);
  if (!ctx) {
    throw new Error(
      "useMuseumsStats doit être utilisé à l'intérieur de <MuseumsStatsProvider>"
    );
  }
  return ctx;
}