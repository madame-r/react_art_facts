
import dotenv from "dotenv";

dotenv.config();


import { syncOneArtwork } from "../services/parisMusees.service.js";

// UUID d'exemple 
const uuid = "83e1d9c5-dccc-41a3-8b65-3aedadecda02";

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
