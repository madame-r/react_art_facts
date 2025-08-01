import prisma from "../prismaClient.js";
import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

export async function registerUser(email, password) {
  const existingUser = await prisma.users.findUnique({ where: { email } });
  if (existingUser) {
    throw new Error("Email déjà utilisé");
  }
  const hashed_password = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await prisma.users.create({
    data: { email, hashed_password },
  });
  return user;
}

export async function authenticateUser(email, password) {
  const user = await prisma.users.findUnique({ where: { email } });
  if (!user) {
    throw new Error("Utilisateur non trouvé");
  }
  const isValid = await bcrypt.compare(password, user.hashed_password);
  if (!isValid) {
    throw new Error("Mot de passe invalide");
  }
  return user;
}
