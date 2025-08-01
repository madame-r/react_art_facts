# Dockerfile pour le backend Express
FROM node:20-alpine

# Crée le dossier de travail dans le conteneur
WORKDIR /app

# Copie les fichiers package.json pour installer les dépendances
COPY package*.json ./

# Installe les dépendances
RUN npm install

# Copie le reste du code
COPY . ./

# Génère le client Prisma
RUN npx prisma generate

# Expose le port utilisé par Express
EXPOSE 5000

# Commande de démarrage : nodemon en dev
CMD ["npm", "run", "dev"]
