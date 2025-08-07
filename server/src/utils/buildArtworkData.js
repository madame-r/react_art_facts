
export function buildArtworkData(apiArtworkEntity) {

  if (!apiArtworkEntity) throw new Error("Donnée œuvre manquante");


  const external_id = apiArtworkEntity.entityUuid;
  if (!external_id) throw new Error("Identifiant externe manquant dans l'œuvre");


  // Formatage du titre de l'oeuvre 
  const title = apiArtworkEntity.title || "Sans titre";

    // Formatage de la description de l'oeuvre 
  const description =
    apiArtworkEntity.fieldCommentaireHistorique?.value ||
    apiArtworkEntity.fieldOeuvreDescriptionIcono?.value ||
    null;


  // Formatage du type de l'oeuvre 
  const type = apiArtworkEntity.fieldOeuvreTypesObjet?.[0]?.entity?.name|| null;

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





  // Images
  const visuelEntity = apiArtworkEntity.fieldVisuels?.[0]?.entity;
  const hdVisuelEntity = apiArtworkEntity.fieldHdVisuel?.entity;


  const thumbnail_url = visuelEntity?.vignette || null;
  const image_url = hdVisuelEntity?.fieldMediaImage?.entity?.url || visuelEntity?.publicUrl || null;





  // Structure finale à retourner
  return {
    external_id,
    artwork: {
      title,
      description,
      creation_date,
      type,
      thumbnail_url,
      image_url,
    },
    museum_name,
    artists,
    techniques,
  };
}
