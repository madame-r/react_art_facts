
import express from "express";
import { getMusees, syncMuseesController } from "../controllers/parisMusees.controller.js";

const router = express.Router();


// Connexions à l'API Paris Musées
router.get("/musees", getMusees);


// Stockage des données "musées"
router.post("/sync-musees", syncMuseesController);


export default router;
