import prisma from "../prismaClient.js";


const PARIS_MUSEES_API_URL = 'https://apicollections.parismusees.paris.fr/graphql';
const PARIS_MUSEES_API_TOKEN = process.env.PARIS_MUSEES_API_TOKEN;


// Connexions à l'API Paris Musées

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




// Stockage des données "musées"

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
