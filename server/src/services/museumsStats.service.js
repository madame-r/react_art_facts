
import prisma from "../prismaClient.js";


// NOMBRE D'OEUVRES PAR MUSEE
export async function getArtworksCountByMuseum() {

  try {

    const result = await prisma.museums.findMany({
      select: {
        id: true,
        name: true,
        _count: {
          select: { artworks: true },
        },
      },
    });

    // Formatage si nécessaire
    return result.map(({ id, name, _count }) => ({
      museumId: id,
      museumName: name,
      artworksCount: _count.artworks,
    }));
    
  } catch (error) {
    console.error('Error fetching artworks count by museum:', error);
    throw error;
  }
}



// TYPES D'OEUVRES PAR MUSEE
export async function getArtworksTypesCountByMuseum() {
  try {

    const grouped = await prisma.artworks.groupBy({
      by: ['museum_id', 'type'],
      _count: { _all: true },
    });

    // Récupération des musées pour associer le nom
    const museumsList = await prisma.museums.findMany({
      select: { id: true, name: true }
    });

    const museumNameMap = museumsList.reduce((acc, museum) => {
      acc[museum.id] = museum.name;
      return acc;
    }, {});

    // Formatage en liste plate
    return grouped.map(item => ({
      museumId: item.museum_id,
      museumName: museumNameMap[item.museum_id] || null,
      type: item.type || 'Inconnu',
      count: item._count._all
    }));

  } catch (error) {

    console.error('Error fetching artworks types count by museum:', error);
    throw error;

  }
}


// ŒUVRES PAR SIECLE ET PAR MUSEE
export async function getArtworksCountByCenturyByMuseum() {
  try {

    // 1. Récupérer toutes les œuvres avec musée + date de création (non null)
    const artworks = await prisma.artworks.findMany({
      where: {
        museum_id: { not: null },
        creation_date: { not: null }
      },
      select: {
        museum_id: true,
        creation_date: true
      }
    });


    // 2. Récupérer noms des musées pour mapping
    const museumsList = await prisma.museums.findMany({
      select: { id: true, name: true }
    });

    const museumNameMap = museumsList.reduce((acc, museum) => {
      acc[museum.id] = museum.name;
      return acc;
    }, {});


    // 3. Calcul du siècle et regroupement par musée + siècle
    const counts = {};

    artworks.forEach(({ museum_id, creation_date }) => {
      const year = creation_date.getFullYear();
      // Calcul du siècle (ex: 1999 → 20, 1850 → 19)
      const century = Math.floor((year - 1) / 100) + 1;

      if (!counts[museum_id]) {
        counts[museum_id] = {};
      }

      counts[museum_id][century] = (counts[museum_id][century] || 0) + 1;
    });


    // 4. Formatage final
    const result = Object.entries(counts).map(([museumId, countsByCentury]) => ({
      museumId,
      museumName: museumNameMap[museumId] || null,
      countsByCentury
    }));

    return result;

  } catch (error) {

    console.error('Error fetching artworks count by century by museum:', error);
    throw error;

  }
}



//  ARTISTES LES PLUS REPRESENTES PAR MUSEE
export async function getTopArtistsByMuseum(limit = 10) {

  try {
    // 1. Récupérer tous les musées (id + name)
    const museums = await prisma.museums.findMany({
      select: { id: true, name: true },
    });

    // 2. Récupérer le nombre d’œuvres par artiste et par musée
    // on joint artworks, artworks_artists, artists
    const rawData = await prisma.artworks_artists.groupBy({
      by: ["artist_id", "artwork_id"],
    });


    // 3. Utilisation de requête brute SQL optimisée (PostgreSQL)
    const query = `
      SELECT 
        m.id AS museum_id, 
        m.name AS museum_name,
        a.id AS artist_id,
        a.full_name AS artist_name,
        COUNT(aw.id) AS artworks_count
      FROM museums m
      JOIN artworks aw ON aw.museum_id = m.id
      JOIN artworks_artists aa ON aa.artwork_id = aw.id
      JOIN artists a ON a.id = aa.artist_id
      GROUP BY m.id, m.name, a.id, a.full_name
      ORDER BY m.id, artworks_count DESC
    `;

    const groupedData = await prisma.$queryRawUnsafe(query);

    // 4. Regrouper par musée et limiter le top N par musée
    const resultMap = {};

    groupedData.forEach(({ museum_id, museum_name, artist_id, artist_name, artworks_count }) => {
      if (!resultMap[museum_id]) {
        resultMap[museum_id] = {
          museumId: museum_id,
          museumName: museum_name,
          topArtists: [],
        };
      }

      resultMap[museum_id].topArtists.push({
        artistId: artist_id,
        artistName: artist_name,
        artworksCount: Number(artworks_count),
      });
    });


    // Appliquer la limite top N
    Object.values(resultMap).forEach(museum => {
      museum.topArtists = museum.topArtists
        .sort((a, b) => b.artworksCount - a.artworksCount)
        .slice(0, limit);
    });

    return Object.values(resultMap);

  } catch (error) {

    console.error("Error fetching top artists by museum:", error);
    throw error;
    
  }
}
