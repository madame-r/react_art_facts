
import dotenv from "dotenv";

dotenv.config();


import { syncOneArtwork } from "../services/parisMusees.service.js";

// UUID d'exemple 
const uuid = "3333d8a1-8433-44fd-afe1-360c7dd3e2a5";

async function main() {

  try {

    const result = await syncOneArtwork(uuid);
    console.log("Œuvre synchronisée avec succès 👇");
    console.dir(result, { depth: null });

  } catch (error) {

    console.error("❌ Erreur de synchronisation :", error.message);

  }
}

main();
