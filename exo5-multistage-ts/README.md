# Exercice 5 - Multi-stage Build (TypeScript)

## Construire l'image

```bash
docker build -t ts-app .
```

## Lancer le conteneur

```bash
docker run -p 3000:3000 ts-app
```

## Vérification

```bash
curl http://localhost:3000
```
