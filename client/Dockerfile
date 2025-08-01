# Dockerfile pour le client React
FROM node:20-alpine

# Crée un dossier de travail dans le conteneur
WORKDIR /app

# Copie les fichiers package pour installer les dépendances
COPY package*.json ./

# Installe les dépendances
RUN npm install

# Copie tout le reste (mais dans le conteneur)
COPY . ./

# Port exposé pour Vite ou React-scripts
EXPOSE 5173

# Démarre le serveur dev
CMD ["npm", "run", "dev"]