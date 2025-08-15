import { useMuseumsStats } from "../contexts/MuseumsStatsContext.jsx";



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
    <div>
      <p>
        Nombre d'œuvres{" "}
        {selectedMuseumId
          ? `pour le musée sélectionné : ${displayCount}`
          : `total pour tous les musées : ${displayCount}`}
      </p>
    </div>
  );
}
