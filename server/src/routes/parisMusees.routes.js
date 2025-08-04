
import express from "express";
import { getMusees } from "../controllers/parisMusees.controller.js";

const router = express.Router();

router.get("/musees", getMusees);

export default router;
