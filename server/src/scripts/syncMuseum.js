import { fetchMuseumArtworksPaginated, syncOneArtwork } from '../services/parisMusees.service.js';
import fs from 'fs';
import path from 'path';

const MAX_PER_PAGE = 100;

async function syncMuseumArtworks(museumCode, museumName, maxToSync = null, startOffset = 0) {
  const log = {
    museumCode,
    museumName,
    date: new Date().toISOString(),
    total: 0,
    limit: maxToSync || 'none',
    successes: [],
    errors: [],
  };

  let offset = startOffset;
  let fetched = 0;
  let total = 0;
  let done = 0;

  console.log(`\n⏳ Lancement de la synchronisation pour ${museumName} (${museumCode}) à partir de l'offset ${offset}`);

  try {
    const firstPage = await fetchMuseumArtworksPaginated(String(museumCode), offset, MAX_PER_PAGE);

    // 🔍 Affichage de la première page pour diagnostic
    console.log('🔍 Aperçu première page récupérée :', JSON.stringify(firstPage, null, 2));

    total = firstPage.totalCount;

    if (maxToSync && maxToSync < total) {
      console.log(`🔁 Limite de synchronisation définie : ${maxToSync} œuvres (sur ${total} disponibles)`);
      total = maxToSync;
    } else {
      console.log(`🖼️ Total d'œuvres à synchroniser : ${total}`);
    }

    fetched = firstPage.artworks.length;
    await handlePage(firstPage.artworks);

    while (fetched + offset < total) {
      offset += MAX_PER_PAGE;

      const page = await fetchMuseumArtworksPaginated(String(museumCode), offset, MAX_PER_PAGE);
      fetched = page.artworks.length;
      await handlePage(page.artworks);

      if (maxToSync && done >= maxToSync) {
        console.log(`🛑 Limite atteinte (${done} œuvres). Arrêt de la synchronisation.`);
        break;
      }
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
      if (!art || !art.uuid) {
        log.errors.push({ title: art?.title || '[inconnu]', message: 'UUID manquant ou artwork null' });
        process.stdout.write(`🔴 ${done}/${total} ERREUR - UUID manquant\n`);
        continue;
      }

      try {
        const result = await syncOneArtwork(art.uuid);
        log.successes.push({ uuid: art.uuid, title: art.title });
        done++;
        process.stdout.write(`🟢 ${done}/${total} ${art.title}\n`);
      } catch (e) {
        log.errors.push({ uuid: art.uuid, title: art.title, message: e.message });
        process.stdout.write(`🔴 ${done}/${total} ERREUR - ${art.title}: ${e.message}\n`);
      }
    }
  }
}

// Lancement directe depuis la CLI
const args = process.argv.slice(2);

if (args.length < 2) {
  console.log("❗ Usage : node src/scripts/syncMuseum.js <museumCode> <museumName> [--limit <nombre>] [--offset <nombre>]");
  process.exit(1);
}

const museumCode = args[0];
const museumName = args[1];
const limitIndex = args.indexOf('--limit');
const offsetIndex = args.indexOf('--offset');

const maxToSync = (limitIndex !== -1 && args[limitIndex + 1]) ? parseInt(args[limitIndex + 1], 10) : null;
const startOffset = (offsetIndex !== -1 && args[offsetIndex + 1]) ? parseInt(args[offsetIndex + 1], 10) : 0;

syncMuseumArtworks(museumCode, museumName, maxToSync, startOffset);
