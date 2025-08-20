
import prisma from "../prismaClient.js";



// NOMBRE D'OEUVRES PAR MUSEE (filtrable)
export async function getArtworksCountByMuseum(museumId = null) {
  try {
    const whereClause = museumId ? { id: museumId } : {};

    const result = await prisma.museums.findMany({
      where: whereClause,
      select: {
        id: true,
        name: true,
        _count: {
          select: { artworks: true },
        },
      },
    });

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




// TYPES D'OEUVRES PAR MUSEE (filtrable)
export async function getArtworksTypesCountByMuseum(museumId = null) {
  try {
    const whereClause = museumId ? { museum_id: museumId } : {};

    const grouped = await prisma.artworks.groupBy({
      by: ['museum_id', 'type'],
      where: whereClause,
      _count: { _all: true },
    });

    const museumsList = await prisma.museums.findMany({
      select: { id: true, name: true },
    });

    const museumNameMap = museumsList.reduce((acc, museum) => {
      acc[museum.id] = museum.name;
      return acc;
    }, {});

    return grouped.map(item => ({
      museumId: item.museum_id,
      museumName: museumNameMap[item.museum_id] || null,
      type: item.type || 'Inconnu',
      count: item._count._all,
    }));
  } catch (error) {
    console.error('Error fetching artworks types count by museum:', error);
    throw error;
  }
}





// ŒUVRES PAR SIECLE ET PAR MUSEE (filtrable)
export async function getArtworksCountByCenturyByMuseum(museumId = null) {
  try {
    const whereClause = {
      museum_id: museumId ? museumId : { not: null },
      creation_date: { not: null },
    };

    const artworks = await prisma.artworks.findMany({
      where: whereClause,
      select: { museum_id: true, creation_date: true },
    });

    const museumsList = await prisma.museums.findMany({
      select: { id: true, name: true },
    });

    const museumNameMap = museumsList.reduce((acc, museum) => {
      acc[museum.id] = museum.name;
      return acc;
    }, {});

    const counts = {};
    artworks.forEach(({ museum_id, creation_date }) => {
      const year = creation_date.getFullYear();
      const century = Math.floor((year - 1) / 100) + 1;
      if (!counts[museum_id]) counts[museum_id] = {};
      counts[museum_id][century] = (counts[museum_id][century] || 0) + 1;
    });

    return Object.entries(counts).map(([museumIdKey, countsByCentury]) => ({
      museumId: museumIdKey,
      museumName: museumNameMap[museumIdKey] || null,
      countsByCentury,
    }));
  } catch (error) {
    console.error('Error fetching artworks count by century by museum:', error);
    throw error;
  }
}





// ARTISTES LES PLUS REPRESENTES PAR MUSEE (filtrable)
export async function getTopArtistsByMuseum(limit = 10, museumId = null) {
  try {
    const museumCondition = museumId ? `WHERE m.id = ${museumId}` : '';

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
      ${museumCondition}
      GROUP BY m.id, m.name, a.id, a.full_name
      ORDER BY m.id, artworks_count DESC
    `;

    const groupedData = await prisma.$queryRawUnsafe(query);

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




// LISTE DES MUSEES (MENU DEROULANT FRONT)

export async function getMuseumsList() {
  try {
    const museums = await prisma.museums.findMany({
      select: { id: true, name: true },
      //filtrage des musées
      where: {
        name: {
          notIn: ["Musée Bourdelle","Palais Galliera, musée de la Mode de la Ville de Paris", "Petit Palais, musée des Beaux-arts de la Ville de Paris","Musée Zadkine"]
        }
      }
    });

    return museums.map(m => ({ museumId: m.id, museumName: m.name }));
  } catch (error) {
    console.error("Error fetching museums list:", error);
    throw error;
  }
}

