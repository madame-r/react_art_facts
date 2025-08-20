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
      <div>

        {loading && <p>Chargement des statistiques...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}


        {!loading && !error && (
          <div className={styles.mainDashboard}>
            {/* Menu déroulant via le component réutilisable */}
            <MuseumSelector />




            <div className={styles.threeCharts}>
              <div className={styles.leftCharts}>

                <ArtworksCountChart data={artworksCount} />

                <TypesCountChart data={typesCount} />

              </div>
              <div className={styles.rightCharts}>

                
                <TopArtistsChart museumId={selectedMuseumId} />

              
                <ByCenturyChart data={byCentury} />


              </div>
            </div>




          </div>
        )}
      </div>
    </>
  );
}
