import { useEffect, useState } from "react";
import { useMuseumsStats } from "../contexts/MuseumsStatsContext.jsx";
import { getMuseumsList } from "../services/apiMuseumsStats.jsx";

export default function MuseumSelector() {
    const { selectMuseum, selectedMuseumId, loading } = useMuseumsStats();
    const [museums, setMuseums] = useState([]);

    // Charger la liste des musées au montage
    useEffect(() => {
        async function loadMuseums() {
            try {
                const data = await getMuseumsList("/museums/stats/list-museums");
                setMuseums(data.data); // { success: true, data: [...] }
            } catch (err) {
                console.error("Erreur lors du chargement des musées :", err);
            }
        }
        loadMuseums();
    }, []);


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
                disabled={loading}
            >
                <option value="">Tous les musées</option>
                {museums.map((museum) => (
                    <option key={museum.museumId} value={museum.museumId}>
                        {museum.museumName}
                    </option>
                ))}
            </select>
        </div>
    );
}
