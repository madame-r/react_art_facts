import { registerUser, authenticateUser } from "../services/auth.service.js";
import { signToken } from "../utils/jwt.js";


const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


export async function register(req, res) {

  try {

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    // VALIDATIONS DU FORMULAIRE

    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email" });
    }

    if (password.length < 8) {
      return res.status(400).json({ message: "Password must contain at least 8 characters" });
    }


    // CREATION D'UN UTILISATEUR
    const user = await registerUser(email, password);
    res.status(201).json({ message: "User created", userId: user.id });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export async function login(req, res) {

  try {

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    // VALIDATIONS DU FORMULAIRE
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email" });
    }

    if (password.length < 8) {
      return res.status(400).json({ message: "Password must contain at least 8 characters" });
    }

    // AUTHENTIFICATION
    const user = await authenticateUser(email, password);

    // JWT TOKEN
    const token = signToken({ userId: user.id, email: user.email });

    res.json({ token });

  } catch (error) {
    res.status(401).json({ message: error.message });
  }
}
