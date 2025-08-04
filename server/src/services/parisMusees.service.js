const PARIS_MUSEES_API_URL = 'https://apicollections.parismusees.paris.fr/graphql';
const PARIS_MUSEES_API_TOKEN = process.env.PARIS_MUSEES_API_TOKEN;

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
