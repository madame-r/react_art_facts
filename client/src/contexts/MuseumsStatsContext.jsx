import { createContext, useContext, useState, useCallback } from "react";
import {
  getArtworksCount,
  getTypesCount,
  getByCentury,
  getTopArtists,
} from "../services/apiMuseumsStats";

const MuseumsStatsContext = createContext(null);

export function MuseumsStatsProvider({ children }) {
  const [artworksCount, setArtworksCount] = useState(null);
  const [typesCount, setTypesCount] = useState(null);
  const [byCentury, setByCentury] = useState(null);
  const [topArtists, setTopArtists] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Nouveau state pour gérer le musée sélectionné
  const [selectedMuseumId, setSelectedMuseumId] = useState(null);

  // Fonction générique pour charger toutes les stats
  const refreshAllStats = useCallback(
    async (museumId = selectedMuseumId) => {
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
    [selectedMuseumId]
  );

  // Fonction pour changer le musée et recharger les stats
  const selectMuseum = useCallback(
    (museumId) => {
      setSelectedMuseumId(museumId);
      refreshAllStats(museumId);
    },
    [refreshAllStats]
  );

  const value = {
    // États
    artworksCount,
    typesCount,
    byCentury,
    topArtists,
    loading,
    error,
    selectedMuseumId,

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
