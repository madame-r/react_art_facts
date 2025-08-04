
import { fetchMusees } from "../services/parisMusees.service.js";

export async function getMusees(req, res) {
  try {
    const data = await fetchMusees();
    res.json(data);

  } catch (error) {

    console.error("Erreur contrôleur Paris Musées:", error.message);
    res.status(500).json({ error: "Impossible de récupérer les musées." });

  }
}
