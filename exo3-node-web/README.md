# Exercice 3 - Web App Node.js

## Construire l'image

```bash
docker build -t node-web .
```

## Lancer le conteneur

Il faut mapper le port du conteneur (3000) vers un port de la machine hôte (ex: 8080).

```bash
docker run -p 8080:3000 node-web
```

## Tester

```bash
curl http://localhost:8080
```
