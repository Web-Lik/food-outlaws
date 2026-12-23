# Food Outlaws (@atfols) — Modèle Vitrine Web Lik

Second template de démonstration du portfolio de l'agence **Web Lik**.
Stack : **Vite · Vanilla JS · CSS** (site statique prêt à déployer). Aucun WebGL, aucun canvas, aucune dépendance 3D, aucun backend ni panier.

## Lancer en local

```bash
npm install
npm run dev
```

Le serveur de développement tourne sur le port **5175**.

Pour générer la version de production dans `dist/` :

```bash
npm run build
npm run preview
```

Le serveur de prévisualisation tourne sur le port **4175**.

## Modifier les prix et coordonnées

Tout se trouve dans un seul fichier commenté en français : **`src/data.js`**.
- `BRAND` : nom, numéro WhatsApp, téléphone, adresse, Instagram, note Google, lien Google Maps.
- `DUEL` : les deux best-sellers du duel (El Bandido, El Patrón) — prix, ingrédients, photo, message WhatsApp.
- `WRAPS` : wraps et sandwichs, option menu (+14 DH).
- `TACOS_450` : tacos 450 gr et leurs options (+14 DH menu, +8 DH sauce fromagère).
- `TACOS_SIZES`, `TACOS_MEATS`, `TACOS_SAUCES`, `TACOS_EXTRAS`, `TACOS_RULES` : composeur de french tacos.
- `SIDES` : guilty sides et leurs paliers de prix.
- `LOADED` : loaded fries (L / XL).
- `STEL` : Stel Chicken (à emporter / sur place).
- `BOWLS`, `DESSERTS`, `DRINKS` : bols, desserts et boissons (pas de prix pour bols et desserts).

Les prix sont ceux de la carte du restaurant (posters), jamais ceux de Glovo.

## Système de design

Voir **`DESIGN-DNA.md`** et **`src/tokens.css`** : noir `#050505`, blanc cassé `#f4f1e8`, un seul accent jaune `#ffd60a`. Typographies *Anton* (titres), *Barlow Condensed* (condensé italique), *Space Grotesk* (corps) et *Roboto Mono* (méta).

## Assets

- `public/images/` : photos retouchées (IA) et affiches du restaurant.
- `public/favicon.svg` — icône.
- `public/images/weblik-logo.png` — crédit agence dans le pied de page.

## Photos en attente

Les images suivantes n'ont pas encore été fournies. Elles ne sont pas référencées dans le code pour éviter les images cassées. Quand elles arrivent, les déposer dans `public/images/` et les brancher dans `src/data.js` :

- `merguez-ai.jpg` — photo pour le tacos 450 gr El Oriental (trio saucisses, merguez).
- `el-diablo.jpg` et `el-kentucky.jpg` — déjà branchées (photos tacos 450 gr).
- `bowl-ai.jpg` — photo pour la section Bowls.
- `sides-ai.jpg` — photo pour la section Guilty sides.
- `flan-ai.jpg` — photo pour le dessert Flan vénézuélien.
- `stel-ai.jpg` — photo pour la section Stel Chicken.
- Affiche « guilty sides » (poster) — à brancher dans `SIDES` si elle arrive.

## Animations (mouvement)

- Mascotte animée : GIF du logo en haut au centre, fixé, en boucle infinie, flotte, grossit au survol / au toucher, suit le pointeur avec un ressort amorti (aucun WebGL). `mix-blend-mode: screen` sur fond noir. Désactivé sous `prefers-reduced-motion: reduce` (le GIF continue de jouer).
- Bandeau défilant jaune (ticker).
- Révélation au scroll via `IntersectionObserver` (désactivée si mouvement réduit).
- En-tête qui prend un fond plein dès qu'on quitte le haut de page.
- Composeur de french tacos : prix calculé en direct, récapitulatif, message WhatsApp pré-rempli.

Sous `prefers-reduced-motion: reduce` : aucune épingle, aucun flottement, aucun aimant, aucun défilement, aucune révélation masquée. Le GIF continue de jouer. Le site s'affiche à l'identique sans JavaScript pour le contenu (les états masqués ne s'appliquent qu'avec `.has-motion`).

## Compétences design (non versionnées)

Le dossier `.agents/skills/` (dans `.gitignore`) contient les skills utilisés. Les planches de référence sont dans `.agents/refs/`, également non versionnées.

## Crédit

Site de démonstration réalisé par **Web Lik**. Photos non contractuelles. Prix en dirhams (DH) issus de la carte du restaurant, susceptibles de changer.