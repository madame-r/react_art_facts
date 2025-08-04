import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import prisma from "./prismaClient.js"; 
import authRoutes from "./routes/auth.routes.js"; 
import authenticateToken from "./middlewares/auth.middleware.js";
import parisMuseesRoutes from "./routes/parisMusees.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());



app.get("/", (req, res) => {
  res.send("Hello from Express backend!");
});


// Route test pour récupérer les artworks (fonctionne)
app.get("/test-artworks", async (req, res) => {
  try {
    const artworks = await prisma.artworks.findMany();
    res.json(artworks);
  } catch (error) {
    console.error("Erreur lors de la récupération des artworks:", error);
    res.status(500).json({ error: "Erreur serveur" });
  }
});



// Routes d'authentification
app.use("/auth", authRoutes);

app.get("/protected", authenticateToken, (req, res) => {
  res.json({ message: `Bonjour ${req.user.email}, tu es authentifié.` });
});



// Routes API Paris Musées 
app.use("/api/paris-musees", parisMuseesRoutes);




app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
