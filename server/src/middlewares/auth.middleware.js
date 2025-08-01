import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

function authenticateToken(req, res, next) {

    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1]; // Récupère le token après "Bearer"

    if (!token) {
        return res.status(401).json({ message: "Token manquant" });
    }

    // Utiliser la même logique que dans jwt.js
    jwt.verify(token, process.env.JWT_SECRET || "default_secret", (err, user) => {
        if (err) {

            console.error("Erreur JWT:", err.message); // Ajouter ce log pour debug
            return res.status(403).json({ message: "Token invalide" });

        }

        req.user = user;
        next();

    });
}


export default authenticateToken