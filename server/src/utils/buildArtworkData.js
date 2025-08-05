
export function buildArtworkData(apiArtworkEntity) {

  if (!apiArtworkEntity) throw new Error("Donnée œuvre manquante");


  const external_id = apiArtworkEntity.entityUuid;

  if (!external_id) throw new Error("Identifiant externe manquant dans l'œuvre");


  // Extraction directe depuis le JSON
  const title = apiArtworkEntity.title || "Sans titre";

  const description =
    apiArtworkEntity.fieldCommentaireHistorique?.value ||
    apiArtworkEntity.fieldOeuvreDescriptionIcono?.value ||
    null;

  const type = apiArtworkEntity.fieldOeuvreTypesObjet?.entity?.name || null;

  //  Formatage date de création
  let creation_date = null;
  const dateProd = apiArtworkEntity.fieldDateProduction;
  if (dateProd?.startYear) {
    const year = dateProd.startYear;
    const month = dateProd.startMonth || 1;
    const day = dateProd.startDay || 1;
    creation_date = new Date(year, month - 1, day);
  }

  // Récupération du nom du musée pour la jointure
  const museum_name = apiArtworkEntity.fieldMusee?.entity?.name || null;

  // Artistes
  const artists = [];
  const auteurs = apiArtworkEntity.fieldOeuvreAuteurs || [];

  for (const auteur of auteurs) {
    const name = auteur.entity?.fieldAuteurAuteur?.entity?.name;
    if (name) {
      artists.push(name.trim());
    }
  }

  // Techniques
  const techniques = [];
  const techs = apiArtworkEntity.fieldMateriauxTechnique || [];
  for (const tech of techs) {
    const name = tech.entity?.name;
    if (name) {
      techniques.push(name.trim());
    }
  }

  // Structure finale à retourner
  return {
    external_id,
    artwork: {
      title,
      description,
      creation_date,
      type,
    },
    museum_name,
    artists,    // tableau de noms
    techniques, // tableau de noms
  };
}
