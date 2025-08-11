import { getTopArtistsByMuseum } from '../services/museumsStats.service.js';

async function test() {
  try {
    const data = await getTopArtistsByMuseum(5); // top 5 par musée
    console.log('Top artistes par musée :', JSON.stringify(data, null, 2));
  } catch (error) {
    console.error(error);
  } finally {
    process.exit();
  }
}

test();
