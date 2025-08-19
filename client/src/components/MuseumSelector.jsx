import { useMuseumsStats } from "../contexts/MuseumsStatsContext.jsx";

import styles from "./MuseumSelector.module.css";

export default function MuseumSelector() {
  const { selectMuseum, selectedMuseumId, loading, museumsList } = useMuseumsStats();

  const handleChange = (e) => {
    const museumId = e.target.value || null; // pas de Number, c'est un UUID
    selectMuseum(museumId);
  };

  return (
    <div className={styles.museumSelector}>
      <p className={styles.selectTitle}>PICK A MUSEUM</p>
      <select
        id="museum-select"
        value={selectedMuseumId || ""}
        onChange={handleChange}
        disabled={loading || museumsList.length === 0}
        className={styles.museumSelect}
      >
        <option value=""></option>
        {museumsList.map((museum) => (
          <option key={museum.museumId} value={museum.museumId}>
            {museum.museumName}
          </option>
        ))}
      </select>
    </div>
  );
}
