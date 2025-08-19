import { useEffect } from "react";
import { useMuseumsStats } from "../contexts/MuseumsStatsContext.jsx";

import Navbar from "../components/Navbar.jsx";
import MuseumSelector from "../components/MuseumSelector.jsx";

import ArtworksCountChart from "../components/ArtworksCountChart.jsx";
import TypesCountChart from "../components/TypesCountChart.jsx";
import ByCenturyChart from "../components/ByCenturyChart.jsx";
import TopArtistsChart from "../components/TopArtistsChart.jsx";


import styles from "./DashboardMuseums.module.css";



export default function DashboardMuseums() {
  const {
    artworksCount,
    typesCount,
    byCentury,
    selectedMuseumId,
    loading,
    error,
    refreshAllStats, // pour recharger toutes les stats
  } = useMuseumsStats();

  // Charger les stats à l'arrivée sur la page
  useEffect(() => {
    refreshAllStats();
  }, [refreshAllStats]);

  return (
    <>
      <Navbar />
      <div className={StyleSheet.mainDashboard}>
        

        {loading && <p>Chargement des statistiques...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}

        {!loading && !error && (
          <div>
            {/* Menu déroulant via le component réutilisable */}
            <MuseumSelector />

            <h2>Artworks Count</h2>
            <ArtworksCountChart data={artworksCount} />

            <h2>Types Count</h2>
            <TypesCountChart data={typesCount} />

            <h2>By Century</h2>
            <ByCenturyChart data={byCentury} />

            <h2>Top Artists</h2>
            <TopArtistsChart museumId={selectedMuseumId} />
          </div>
        )}
      </div>
    </>
  );
}
