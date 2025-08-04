
import { fetchMusees, syncMusees } from "../services/parisMusees.service.js";


// Connexions à l'API Paris Musées

export async function getMusees(req, res) {
  try {
    const data = await fetchMusees();
    res.json(data);

  } catch (error) {

    console.error("Erreur contrôleur Paris Musées:", error.message);
    res.status(500).json({ error: "Impossible de récupérer les musées." });

  }
}


// Stockage des données "musées"

export async function syncMuseesController(req, res) {
  try {
    const result = await syncMusees();
    res.status(200).json({ message: "Synchronisation réussie", ...result });
  } catch (error) {
    console.error("Erreur contrôleur syncMusees:", error.message);
    res.status(500).json({ error: "Échec de la synchronisation des musées." });
  }
}
