import { useMuseumsStats } from "../contexts/MuseumsStatsContext.jsx";

export default function MuseumSelector() {
  const { selectMuseum, selectedMuseumId, loading, museumsList } = useMuseumsStats();

  const handleChange = (e) => {
    const museumId = e.target.value || null; // pas de Number, c'est un UUID
    selectMuseum(museumId);
  };

  return (
    <div style={{ marginBottom: "1rem" }}>
      <label htmlFor="museum-select">Choisir un musée : </label>
      <select
        id="museum-select"
        value={selectedMuseumId || ""}
        onChange={handleChange}
        disabled={loading || museumsList.length === 0}
      >
        <option value="">Tous les musées</option>
        {museumsList.map((museum) => (
          <option key={museum.museumId} value={museum.museumId}>
            {museum.museumName}
          </option>
        ))}
      </select>
    </div>
  );
}
