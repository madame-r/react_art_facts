
import {
  getTopArtistsByMuseum,
  getArtworksCountByMuseum,
  getArtworksTypesCountByMuseum,
  getArtworksCountByCenturyByMuseum,
  getMuseumsList,
} from "../services/museumsStats.service.js";





/*
NOMBRE D'OEUVRES PAR MUSEE
 * Query:
 *   - museumId (optional) : pour ne récupérer que le musée ciblé
 */

export async function getArtworksCountHandler(req, res) {
  try {
    const museumIdFilter = req.query.museumId;
    let result = await getArtworksCountByMuseum();

    if (museumIdFilter) {
      result = result.filter(m => String(m.museumId) === String(museumIdFilter));
    }

    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    console.error("getArtworksCountHandler error:", error);
    return res.status(500).json({ success: false, message: "Erreur serveur lors de la récupération du nombre d'œuvres." });
  }
}



/*
TYPES D'OEUVRES PAR MUSEE
 * Query:
 *   - museumId (optional) : pour ne récupérer que le musée ciblé
 *   - type (optional) : filtrer par type d'œuvre (ex: 'Peinture')
 */
export async function getArtworksTypesCountHandler(req, res) {
  try {
    const { museumId, type } = req.query;
    let result = await getArtworksTypesCountByMuseum();

    if (museumId) {
      result = result.filter(r => String(r.museumId) === String(museumId));
    }

    if (type) {
      result = result.filter(r => String(r.type).toLowerCase() === String(type).toLowerCase());
    }

    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    console.error("getArtworksTypesCountHandler error:", error);
    return res.status(500).json({ success: false, message: "Erreur serveur lors de la récupération des types d'œuvres." });
  }
}



/*
ŒUVRES PAR SIECLE ET PAR MUSEE
 * Query:
 *   - museumId (optional) : pour ne récupérer que le musée ciblé
 *   - century (optional) : pour ne récupérer qu'un siècle précis (ex: 19)
 */
export async function getArtworksByCenturyHandler(req, res) {
  try {
    const { museumId, century } = req.query;
    let result = await getArtworksCountByCenturyByMuseum();

    if (museumId) {
      result = result.filter(r => String(r.museumId) === String(museumId));
    }

    if (century) {
      // Filtrer les objets pour ne garder que le siècle demandé dans countsByCentury
      result = result
        .map(r => ({
          ...r,
          countsByCentury: {
            [century]: r.countsByCentury ? r.countsByCentury[century] || 0 : 0
          }
        }))
        .filter(r => r.countsByCentury && Object.keys(r.countsByCentury).length > 0);
    }

    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    console.error("getArtworksByCenturyHandler error:", error);
    return res.status(500).json({ success: false, message: "Erreur serveur lors de la récupération par siècle." });
  }
}



/*
ARTISTES LES PLUS REPRESENTES PAR MUSEE
 * Query:
 *   - limit (optional) : nombre d'artistes par musée (par défaut 10)
 *   - museumId (optional) : filtrer le résultat pour un musée spécifique
 */

export async function getTopArtistsHandler(req, res) {
  try {
    const limitQuery = req.query.limit;
    const limit = limitQuery ? parseInt(limitQuery, 10) : 10;

    if (limitQuery && (isNaN(limit) || limit <= 0)) {
      return res.status(400).json({ success: false, message: "Paramètre 'limit' invalide." });
    }

    const museumIdFilter = req.query.museumId;

    // Appel du service
    let result = await getTopArtistsByMuseum(limit);

    // Optionnel : filtrer côté controller si museumId fourni (service renvoie le top par musée)
    if (museumIdFilter) {
      result = result.filter(m => String(m.museumId) === String(museumIdFilter));
    }

    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    console.error("getTopArtistsHandler error:", error);
    return res.status(500).json({ success: false, message: "Erreur serveur lors de la récupération des top artists." });
  }
}


/*
LISTE DES MUSEES
*/
export async function getMuseumsListHandler(req, res) {
  try {
    const museums = await getMuseumsList();
    return res.status(200).json({ success: true, data: museums });
  } catch (error) {
    console.error("getMuseumsListHandler error:", error);
    return res.status(500).json({
      success: false,
      message: "Erreur serveur lors de la récupération de la liste des musées."
    });
  }
}
