# Les Chroniques du Voile

Jeu de rôle narratif fantasy en français, jouable directement dans le navigateur. Le maître du jeu génère le récit et des illustrations à la volée, tandis que l'application gère personnage, jets de dés, inventaire, quêtes et sauvegardes localement.

## Jouer

Ouvrez `index.html` via un serveur statique ou publiez le contenu à la racine d'un site GitHub Pages. Aucun outil de compilation n'est nécessaire.

- Créez un personnage : nom, peuple, voie, origine, univers et attributs (budget de 27 points ou tirage 4d6, puis ajustement au budget).
- Choisissez une proposition ou saisissez une action libre. Les épreuves sont résolues au d20 avec modificateurs et difficulté.
- La partie est autosauvegardée dans le navigateur. Le menu Parties propose trois emplacements, l'import et l'export JSON.
- Le panneau Réglages permet de fournir un endpoint compatible OpenAI, un modèle et une clé API. Ces options restent dans le `localStorage` du navigateur, pas dans le dépôt.

## Services externes

Par défaut, le récit utilise `https://text.pollinations.ai/openai` (format compatible OpenAI) et les illustrations `https://image.pollinations.ai/prompt/...`. Une clé n'est pas requise par l'interface; la disponibilité, les limites ou les modalités des services peuvent évoluer. Une narration de secours locale permet de continuer si le service de texte ne répond pas. Les images sont facultatives.

Ne saisissez une clé personnelle que si vous faites confiance à votre navigateur et à l'endpoint choisi. Les appels s'effectuent depuis le client; aucun backend ni secret n'est inclus dans le projet.

## Développement

Projet statique organisé en `index.html`, `css/` et modules natifs dans `js/`. Test de logique sans build :

```sh
node --experimental-default-type=module --test js/core.test.js
```

## Licence

MIT — voir `LICENSE`.
