import { useMuseumsStats } from "../contexts/MuseumsStatsContext.jsx";

import styles from "./ArtworksCountChart.module.css";

export default function ArtworksCountChart() {

  const { artworksCount = [], loading, error, selectedMuseumId } = useMuseumsStats();

  if (loading) return <p>Chargement des données...</p>;
  if (error) return <p style={{ color: "red" }}>Erreur : {error}</p>;
  if (!artworksCount || artworksCount.length === 0) return <p>Aucune donnée disponible.</p>;

  let displayCount = 0;

  if (selectedMuseumId) {
    const museumData = artworksCount.find(
      (m) => m.museumId === selectedMuseumId
    );
    displayCount = museumData ? museumData.artworksCount : 0;
  } else {
    displayCount = Array.isArray(artworksCount)
      ? artworksCount.reduce((acc, m) => acc + m.artworksCount, 0)
      : 0;
  }

  return (
    <div className={styles.artworksCountChart}>
      <p className={styles.artworksNumber}>
        {selectedMuseumId
          ? `${displayCount}`
          : `total pour tous les musées : ${displayCount}`}
      </p>
      <p className={styles.artworksTxt}>Total Artworks</p>
    </div>
  );
}
