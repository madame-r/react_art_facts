import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import prisma from "./prismaClient.js"; 


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());



app.get("/", (req, res) => {
  res.send("Hello from Express backend!");
});


// Route test pour récupérer les artworks (remplace 'artwork' par le nom exact de ton modèle Prisma)
app.get("/test-artworks", async (req, res) => {
  try {
    const artworks = await prisma.artworks.findMany();
    res.json(artworks);
  } catch (error) {
    console.error("Erreur lors de la récupération des artworks:", error);
    res.status(500).json({ error: "Erreur serveur" });
  }
});



app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
