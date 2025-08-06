import { fetchMuseumArtworksPaginated, syncOneArtwork } from '../services/parisMusees.service.js';
import fs from 'fs';
import path from 'path';

const MAX_PER_PAGE = 50;

async function syncMuseumArtworks(museumCode, museumName) {
  const log = {
    museumCode,
    museumName,
    date: new Date().toISOString(),
    total: 0,
    successes: [],
    errors: [],
  };

  let offset = 0;
  let fetched = 0;
  let total = 0;
  let done = 0;

  console.log(`\n⏳ Lancement de la synchronisation pour ${museumName} (${museumCode})`);

  try {
    const firstPage = await fetchMuseumArtworksPaginated(museumCode, offset, MAX_PER_PAGE);
    total = firstPage.totalCount;
    fetched = firstPage.artworks.length;

    console.log(`🖼️ Total d'œuvres à synchroniser : ${total}`);

    await handlePage(firstPage.artworks);

    while (fetched + offset < total) {
      offset += MAX_PER_PAGE;
      const page = await fetchMuseumArtworksPaginated(museumCode, offset, MAX_PER_PAGE);
      fetched = page.artworks.length;
      await handlePage(page.artworks);
    }

    console.log(`✅ Synchronisation terminée pour ${museumName}.`);

  } catch (err) {
    console.error("💥 Erreur fatale:", err.message);
    log.errors.push({ type: 'fatal', message: err.message });
  }

  // Enregistrement du log JSON
  const outputPath = path.join(process.cwd(), `log_sync_museum_${museumCode}.json`);
  fs.writeFileSync(outputPath, JSON.stringify(log, null, 2));
  console.log(`📝 Log sauvegardé dans ${outputPath}`);

  async function handlePage(artworks) {
    for (const art of artworks) {
      try {
        const result = await syncOneArtwork(art.uuid);
        log.successes.push({ uuid: art.uuid, title: art.title });
        done++;
        process.stdout.write(`🟢 ${done}/${total} ${art.title}\n`);
      } catch (e) {
        log.errors.push({ uuid: art.uuid, title: art.title, message: e.message });
        process.stdout.write(`🔴 ${done}/${total} ERREUR - ${art.title}\n`);
      }
    }
  }
}

// Lancement directe depuis la CLI
if (process.argv.length < 4) {
  console.log("❗ Usage : node src/scripts/syncMuseum.js <museumCode> <museumName>");
  process.exit(1);
}

const [museumCode, museumName] = process.argv.slice(2);
syncMuseumArtworks(museumCode, museumName);
