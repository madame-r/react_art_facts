import { useState } from "react";
import { useMuseumsStats } from "../contexts/MuseumsStatsContext.jsx";
import styles from "./MuseumSelector.module.css";

export default function MuseumSelector() {
  const { selectMuseum, selectedMuseumId, loading, museumsList } = useMuseumsStats();
  const [open, setOpen] = useState(false);

  const handleSelect = (museumId) => {
    selectMuseum(museumId || null);
    setOpen(false); // refermer le menu après sélection
  };

  const selectedMuseum = museumsList.find(m => m.museumId === selectedMuseumId);

  return (
    <div className={styles.museumSelector}>
      <p className={styles.selectTitle}>PICK A MUSEUM</p>

      <div className={styles.dropdown}>
        <button
          className={styles.dropdownButton}
          onClick={() => setOpen(!open)}
          disabled={loading || museumsList.length === 0}
        >
          {selectedMuseum ? selectedMuseum.museumName : "Select a museum"}
        </button>

        {open && (
          <ul className={styles.dropdownList}>
            <li
              className={styles.dropdownItem}
              onClick={() => handleSelect(null)}
            >
              — Reset —
            </li>
            {museumsList.map((museum) => (
              <li
                key={museum.museumId}
                className={styles.dropdownItem}
                onClick={() => handleSelect(museum.museumId)}
              >
                {museum.museumName}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
