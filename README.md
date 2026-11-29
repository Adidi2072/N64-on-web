# N64-on-Web 1.0.0

Projet indépendant pour lancer des jeux Nintendo 64 dans un navigateur avec EmulatorJS.

## Formats acceptés
- `.z64`
- `.n64`
- `.v64`

## Installation
1. Décompresse l'archive.
2. Envoie les fichiers du dossier à ton dépôt GitHub.
3. Importe le dépôt dans Vercel en tant que site statique.
4. Ouvre le site et sélectionne une ROM N64 que tu es autorisé à utiliser.

Aucune ROM n'est fournie avec le projet.

## Configuration technique
Le projet configure EmulatorJS avec le cœur `mupen64plus_next`. La bibliothèque d'émulation est chargée uniquement après la sélection d'un fichier ROM.

## Compatibilité
La Nintendo 64 est plus exigeante que la NES et la SNES. Les performances et la compatibilité dépendent du téléphone, du navigateur et du jeu. Tous les jeux ne fonctionneront pas forcément correctement sur Android.
