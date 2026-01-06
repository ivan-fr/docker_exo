# --- Stage 1: Build ---
FROM node:20-alpine AS builder

WORKDIR /app

# Copie des fichiers de dépendances
COPY package*.json ./

# Installation complète (dev + prod) pour pouvoir compiler
RUN npm install

# Copie du code source et de la config TS
COPY tsconfig.json .
COPY src ./src

# Compilation TypeScript -> JavaScript (crée le dossier dist)
RUN npm run build

# --- Stage 2: Runtime ---
FROM node:20-alpine AS runner

WORKDIR /app

# Copie des fichiers de dépendances pour la prod seulement
COPY package*.json ./

# Installation des dépendances de production uniquement (plus léger)
RUN npm install --only=production

# Copie des fichiers compilés depuis le stage builder
COPY --from=builder /app/dist ./dist

EXPOSE 3000

CMD ["node", "dist/index.js"]
