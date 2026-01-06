# Exercice 2 - Script Python

## Description
Un script Python qui utilise une variable d'environnement pour personnaliser l'affichage.

## Commandes

### Construire l'image
```bash
docker build -t python-hello .
```

### Lancer (sans variable)
```bash
docker run python-hello
```
Sortie : `Hello Monde!`

### Lancer (avec variable)
```bash
docker run -e NAME="Ivan" python-hello
```
Sortie : `Hello Ivan!`
