
import dotenv from "dotenv";

dotenv.config();


import { syncOneArtwork } from "../services/parisMusees.service.js";

// UUID d'exemple 
const uuid = "651c7e41-f63e-4d27-b5e8-497aaa93272f";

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
