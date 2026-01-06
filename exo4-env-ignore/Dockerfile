FROM node:20-alpine

WORKDIR /app

# Copie des fichiers (pas de package.json complexe pour l'instant)
COPY server.js .

# Exposition du port
ENV APP_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["node", "server.js"]
