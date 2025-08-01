import { registerUser, authenticateUser } from "../services/auth.service.js";
import { signToken } from "../utils/jwt.js";

export async function register(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email et mot de passe requis" });
    }
    const user = await registerUser(email, password);
    res.status(201).json({ message: "Utilisateur créé", userId: user.id });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email et mot de passe requis" });
    }
    const user = await authenticateUser(email, password);
    const token = signToken({ userId: user.id, email: user.email });
    res.json({ token });
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
}
