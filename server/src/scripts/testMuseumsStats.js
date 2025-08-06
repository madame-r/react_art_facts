import { getArtworksCountByMuseum } from '../services/museumsStats.service.js';

async function test() {
  try {
    const data = await getArtworksCountByMuseum();
    console.log('Nombre d’œuvres par musée :', data);
  } catch (error) {
    console.error(error);
  } finally {
    process.exit();
  }
}

test();
