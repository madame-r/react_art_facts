
import prisma from "../prismaClient.js";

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

