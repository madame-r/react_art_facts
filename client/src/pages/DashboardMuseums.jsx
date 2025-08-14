import { useEffect } from "react";
import Navbar from "../components/Navbar.jsx";
import { useMuseumsStats } from "../contexts/MuseumsStatsContext.jsx";

export default function DashboardMuseums() {

  const {
    artworksCount,
    typesCount,
    byCentury,
    topArtists,
    loading,
    error,
    refreshAllStats,
  } = useMuseumsStats();

  // Charger les stats dès l'arrivée sur la page
  useEffect(() => {
    refreshAllStats();
  }, [refreshAllStats]);


  return (
    <>
      <Navbar />
      <div>
        <h1>Dashboard Musées</h1>

        {loading && <p>Chargement des statistiques...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}

        {!loading && !error && (
          <div>
            <h2>Artworks Count</h2>
            <pre>{JSON.stringify(artworksCount, null, 2)}</pre>

            <h2>Types Count</h2>
            <pre>{JSON.stringify(typesCount, null, 2)}</pre>

            <h2>By Century</h2>
            <pre>{JSON.stringify(byCentury, null, 2)}</pre>

            <h2>Top Artists</h2>
            <pre>{JSON.stringify(topArtists, null, 2)}</pre>
          </div>
        )}
      </div>
    </>
  );

}
