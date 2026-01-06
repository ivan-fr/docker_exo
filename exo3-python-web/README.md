# Exercice 3 - Web App Python

## Construire l'image

```bash
docker build -t python-web .
```

## Lancer le conteneur

Il faut mapper le port du conteneur (5000) vers un port de la machine hôte (ex: 8080).

```bash
docker run -p 8080:5000 python-web
```

## Tester

Ouvrir [http://localhost:8080](http://localhost:8080) dans le navigateur ou faire :

```bash
curl http://localhost:8080
```
