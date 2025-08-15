
import express from "express";
import authenticateToken from "../middlewares/auth.middleware.js";
import {
  getTopArtistsHandler,
  getArtworksCountHandler,
  getArtworksTypesCountHandler,
  getArtworksByCenturyHandler,
  getMuseumsListHandler,
} from "../controllers/museumsStats.controller.js";

const router = express.Router();

// Toutes les routes sont protégées par le middleware d'authentification
router.use(authenticateToken);


/*
GET /api/museums/stats/artworks-count
NOMBRE D'OEUVRES PAR MUSEE
 */
router.get("/artworks-count", getArtworksCountHandler);

/*
GET /api/museums/stats/types-count
TYPES D'OEUVRES PAR MUSEE
 */
router.get("/types-count", getArtworksTypesCountHandler);

/*
GET /api/museums/stats/by-century
ŒUVRES PAR SIECLE ET PAR MUSEE
 */
router.get("/by-century", getArtworksByCenturyHandler);

/*
GET /api/museums/stats/top-artists
ARTISTES LES PLUS REPRESENTES PAR MUSEE
 */
router.get("/top-artists", getTopArtistsHandler);


/*
GET /api/museums/stats/list-museums
LISTE DES MUSEES
*/
router.get("/list-museums", getMuseumsListHandler);




export default router;
