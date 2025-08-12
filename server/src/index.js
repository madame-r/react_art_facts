import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.routes.js"; 
import authenticateToken from "./middlewares/auth.middleware.js";
import parisMuseesRoutes from "./routes/parisMusees.routes.js";
import museumsStatsRoutes from "./routes/museumsStats.routes.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());



app.get("/", (req, res) => {
  res.send("Hello from Express backend!");
});





// Routes d'authentification
app.use("/auth", authRoutes);

app.get("/protected", authenticateToken, (req, res) => {
  res.json({ message: `Bonjour ${req.user.email}, tu es authentifié.` });
});


// Routes API Paris Musées 
app.use("/api/paris-musees", parisMuseesRoutes);


// Routes API Statistique Musées
app.use("/api/museums/stats", museumsStatsRoutes);





app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
