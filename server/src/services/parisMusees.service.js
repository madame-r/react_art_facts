import prisma from "../prismaClient.js";
import { buildArtworkData } from "../utils/buildArtworkData.js";


const PARIS_MUSEES_API_URL = 'https://apicollections.parismusees.paris.fr/graphql';
const PARIS_MUSEES_API_TOKEN = process.env.PARIS_MUSEES_API_TOKEN;



/* CONNEXION *************************************** */

// Liste musées

export async function fetchMusees() {
  const query = `
    {
      taxonomyTermQuery(
        filter: {conditions: [{field: "vid", value: "musee"}]}
        limit: 20
      ) {
        count
        entities {
          entityUuid
          entityLabel
          entityType
          ... on TaxonomyTermMusee {
            fieldLrefAdlib
            fieldMuseeCode
            fieldMuseeLogo {
              url
            }
            fieldMuseeTitreCourt
            fieldAdresse {
              countryCode
              locality
              postalCode
              addressLine1
              addressLine2
            }
          }
        }
      }
    }
  `;

  try {
    const response = await fetch(PARIS_MUSEES_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'auth-token': PARIS_MUSEES_API_TOKEN,
      },
      body: JSON.stringify({ query }),
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP ${response.status}`);
    }

    const json = await response.json();
    return json.data.taxonomyTermQuery;
  } catch (error) {
    console.error('Erreur lors de l’appel à l’API Paris Musées:', error.message);
    throw new Error('Erreur récupération données Paris Musées');
  }
}


// Détails d'une oeuvre

export async function fetchOneArtwork(uuid) {

  const query = `
{
  nodeQuery(
    filter: {conditions: [{field: "uuid", value: "${uuid}"}]}
  ) {
    entities {
      entityUuid
      ... on NodeOeuvre {
        title
        absolutePath
        fieldLrefAdlib
        fieldUrlAlias
        fieldTitreDeMediation
        fieldSousTitreDeMediation
        fieldOeuvreAuteurs {
          entity {
            fieldAuteurAuteur {
              entity {
                name
                fieldPipDateNaissance {
                 startPrecision
                  startYear
                  startMonth
                  startDay
                  sort
                  endPrecision
                  endYear
                  endMonth
                  endDay
                  processed
                }
                fieldPipLieuNaissance
                fieldPipDateDeces {
                 startPrecision
                  startYear
                  startMonth
                  startDay
                  sort
                  endPrecision
                  endYear
                  endMonth
                  endDay
                  processed
                }
                 fieldLieuDeces
              }
            }
            fieldAuteurFonction {
              entity {
                name
              }
            }

          }
        }
        fieldVisuels {
          entity {
            name
            vignette
            publicUrl
          }
        }
        fieldDateProduction {
          startPrecision
          startYear
          startMonth
          startDay
          sort
          endPrecision
          endYear
          endMonth
          endDay
          century
          processed
        }
        fieldOeuvreSiecle {
           entity {
            name
          }
        }
        fieldOeuvreTypesObjet {
          entity {
            name
            fieldLrefAdlib
            entityUuid
          }
        }
        fieldDenominations {
          entity {
            name
          }
        }
        fieldMateriauxTechnique{
          entity {
            name
          }
        }
        fieldOeuvreDimensions {
          entity {
            fieldDimensionPartie {
              entity {
                name
              }
            }
            fieldDimensionType {
              entity {
                name
              }
            }
            fieldDimensionValeur
            fieldDimensionUnite {
             entity {
                name
              }
            }
          }
        }
        fieldOeuvreInscriptions{
          entity {
            fieldInscriptionType {
              entity {
                name
              }
            }
            fieldInscriptionMarque {
              value
            }
            fieldInscriptionEcriture {
              entity {
                name
              }
            }
          }
        }
        fieldOeuvreDescriptionIcono {
          value
        }
        fieldCommentaireHistorique {
          value

        }
        fieldOeuvreThemeRepresente	 {
          entity {
            name
          }
        }
        fieldLieuxConcernes {
          entity {
            name
          }
        }
        fieldModaliteAcquisition {
          entity {
            name
          }
        }
        fieldDonateurs {
          entity {
            name
          }
        }
        fieldDateAcquisition {
          startPrecision
          startYear
          startMonth
          startDay
          sort
          endPrecision
          endYear
          endMonth
          endDay
          century
          processed
        }
        fieldOeuvreNumInventaire
        fieldOeuvreStyleMouvement {
          entity {
            name
          }
        }
        fieldMusee {
          entity {
            name
          }
        }
        fieldOeuvreExpose {
          entity {
            name
          }
        }
        fieldOeuvreAudios {
          entity {
            fieldMediaFile {
              entity {
                url
                uri {
                  value
                  url
                }
              }
            }
          }
        }
        fieldOeuvreVideos {
          entity {
            fieldMediaVideoEmbedField
          }
        }
        fieldHdVisuel {
          entity {
            fieldMediaImage {
              entity {
                url
              }
            }
          }
        }
      }
    }
  }
}
`;

  try {

    const response = await fetch(PARIS_MUSEES_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'auth-token': PARIS_MUSEES_API_TOKEN,
      },
      body: JSON.stringify({ query }),
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP ${response.status}`);
    }

    const json = await response.json();
    return json.data.nodeQuery;

  } catch (error) {

    console.error(`Erreur lors de l’appel à l’API Paris Musées:`, error.message);

    throw new Error('Erreur récupération données Paris Musées');

  }

}


// Liste des oeuvres par musée

export async function fetchMuseumArtworksPaginated(museumLrefAdlib, offset = 0, limit = 50) {

  if (!museumLrefAdlib) {
    throw new Error("Code musée manquant.");
  }



  const query = `
    {
      nodeQuery(
        filter: {
          conditions: [
            { field: "field_musee.entity.field_lref_adlib", value: "${museumLrefAdlib}" }
            { field: "type", value: "oeuvre" }
          ]
        }
        sort: [
          { field: "created", direction: ASC }
        ]
        limit: ${limit}
        offset: ${offset}
      ) {
        count
        entities {
          entityUuid
          ... on NodeOeuvre {
            title
            fieldLrefAdlib
          }
        }
      }
    }
  `;



  try {
    const response = await fetch(PARIS_MUSEES_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'auth-token': PARIS_MUSEES_API_TOKEN,
      },
      body: JSON.stringify({ query }),
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP ${response.status}`);
    }

    const json = await response.json();

    const data = json.data.nodeQuery;

    if (!data || !Array.isArray(data.entities)) {
      throw new Error("Données invalides ou absence d’entités.");
    }



    // Filtrer les null
    const validEntities = data.entities.filter(entity => entity !== null);


    return {
      totalCount: data.count,
      artworks: data.entities
        .filter(entity => entity !== null) // Élimine les entrées null
        .map(entity => ({
          uuid: entity.entityUuid,
          title: entity.title,
          external_id: entity.fieldLrefAdlib,
        })),
    };
  } catch (error) {
    console.error("Erreur lors de la récupération des œuvres du musée:", error.message);
    throw new Error("Erreur récupération œuvres du musée");
  }
}







/* RECHERCHE *************************************** */


/**
 * Recherche d’un musée en base via son nom
 */
export async function findMuseumByName(name) {
  if (!name) return null;

  const museum = await prisma.museums.findFirst({
    where: {
      name: {
        equals: name,
        mode: 'insensitive', // ignore la casse
      },
    },
  });

  return museum;
}


/**
 * Recherche d’un artiste en base via son nom
 */

export async function findOrCreateArtistByName(fullName, birthYear = null, deathYear = null) {

  if (!fullName) return null;

  let artist = await prisma.artists.findFirst({
    where: {
      full_name: {
        equals: fullName,
        mode: 'insensitive',
      },
    },
  });

  if (!artist) {
    artist = await prisma.artists.create({
      data: {
        full_name: fullName,
        birth_year: birthYear,
        death_year: deathYear,
      },
    });
  }

  return artist;
}


/**
 * Recherche d’une technique en base via son nom
 */

export async function findOrCreateTechniqueByName(name) {

  if (!name) return null;

  let technique = await prisma.techniques.findFirst({
    where: {
      name: {
        equals: name,
        mode: 'insensitive',
      },
    },
  });

  if (!technique) {
    technique = await prisma.techniques.create({
      data: { name },
    });
  }

  return technique;

}



/* SYNCHRONISATION */

// Pour une oeuvre

export async function syncOneArtwork(uuid) {

  if (!uuid) {
    throw new Error("UUID d’œuvre manquant.");
  }

  // 1. Récupérer les données de l'œuvre depuis l'API
  const result = await fetchOneArtwork(uuid);
  const apiArtwork = result?.entities?.[0];

  if (!apiArtwork) {
    throw new Error("Œuvre introuvable dans l’API.");
  }

  // 2. Construire l’objet local (data à insérer en BDD)
  const artworkData = buildArtworkData(apiArtwork);

  // 3. Chercher le musée lié via son nom (relation)
  const museum = await findMuseumByName(apiArtwork.fieldMusee?.entity?.name);

  if (!museum) {
    throw new Error(`Musée non trouvé pour l’œuvre : ${apiArtwork.title}`);
  }

  artworkData.museum_id = museum.id;

  // 4. Préparer données aplaties pour Prisma
  const artworkDbData = {
    external_id: artworkData.external_id,
    title: artworkData.artwork.title,
    description: artworkData.artwork.description,
    creation_date: artworkData.artwork.creation_date,
    type: artworkData.artwork.type,
    museum_id: artworkData.museum_id,
    thumbnail_url: artworkData.artwork.thumbnail_url,
    image_url: artworkData.artwork.image_url,
  };

  // 5. Upsert en base
  const artwork = await prisma.artworks.upsert({
    where: { external_id: artworkDbData.external_id },
    update: artworkDbData,
    create: artworkDbData,
  });

  // 6. Gérer relations artistes / techniques ici (plus tard)

  // Extraire la liste des artistes depuis l'API
  const apiArtists = apiArtwork.fieldOeuvreAuteurs?.map(auteur => auteur.entity?.fieldAuteurAuteur?.entity) || [];

  for (const apiArtist of apiArtists) {

    try {

      const fullName = apiArtist?.name?.trim();
      if (!fullName) continue;

      const birthYear = apiArtist?.fieldPipDateNaissance?.startYear || null;
      const deathYear = apiArtist?.fieldPipDateDeces?.startYear || null;

      const artist = await findOrCreateArtistByName(fullName, birthYear, deathYear);

      await prisma.artworks_artists.upsert({

        where: { artwork_id_artist_id: { artwork_id: artwork.id, artist_id: artist.id } },
        update: {},
        create: { artwork_id: artwork.id, artist_id: artist.id },

      });

    } catch (err) {
      console.warn(`Erreur lors du lien artiste "${apiArtist?.name}":`, err.message);
    }

  }


  // Extraire la liste techniques depuis l'API

  const apiTechniques = apiArtwork.fieldMateriauxTechnique?.map(t => t.entity) || [];

  for (const apiTech of apiTechniques) {

    try {

      const name = apiTech?.name?.trim();
      if (!name) continue;

      const technique = await findOrCreateTechniqueByName(name);

      await prisma.artworks_techniques.upsert({
        where: { artwork_id_technique_id: { artwork_id: artwork.id, technique_id: technique.id } },
        update: {},
        create: { artwork_id: artwork.id, technique_id: technique.id },
      });

    } catch (error) {

      console.warn(`Erreur lors du lien technique "${apiTech?.name}":`, error.message);

    }


  }


  return artwork;
}


/* STOCKAGE *************************************** */

// Données "musées"

export async function syncMusees() {
  try {
    const data = await fetchMusees();
    const musees = data?.entities || [];

    for (const musee of musees) {
      const code = musee.fieldMuseeCode;
      if (!code) continue;

      await prisma.museums.upsert({
        where: { code },
        update: {
          name: musee.entityLabel,
          short_name: musee.fieldMuseeTitreCourt,
          logo_url: musee.fieldMuseeLogo?.url || null,
          address_line1: musee.fieldAdresse?.addressLine1 || null,
          address_line2: musee.fieldAdresse?.addressLine2 || null,
          postal_code: musee.fieldAdresse?.postalCode || null,
          locality: musee.fieldAdresse?.locality || null,
          country_code: musee.fieldAdresse?.countryCode || null,
        },
        create: {
          code,
          name: musee.entityLabel,
          short_name: musee.fieldMuseeTitreCourt,
          logo_url: musee.fieldMuseeLogo?.url || null,
          address_line1: musee.fieldAdresse?.addressLine1 || null,
          address_line2: musee.fieldAdresse?.addressLine2 || null,
          postal_code: musee.fieldAdresse?.postalCode || null,
          locality: musee.fieldAdresse?.locality || null,
          country_code: musee.fieldAdresse?.countryCode || null,
        },
      });
    }

    return { count: musees.length };
  } catch (error) {
    console.error("Erreur de synchronisation des musées:", error.message);
    throw error;
  }
}
