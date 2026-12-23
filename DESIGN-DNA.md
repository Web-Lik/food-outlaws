# Food Outlaws (@atfols) — Design DNA

Système visuel du modèle vitrine **Web Lik**. Direction streetwear / affiche : noir, blanc, un seul accent jaune, kinetic poster.

---

## 1. Principes directeurs

1. **Photo d'abord** : les photos de food (retouchées IA) mènent la mise en page. Aucun WebGL, aucun canvas, aucun modèle 3D.
2. **Affiche signature** : grands titres condensés italiques, prix en jaune, ombres dures (box-shadow décalé), rotation légère des affiches du resto. Grille 8 pt.
3. **Noir & blanc, un seul accent** : le jaune est le seul accent (prix, boutons, glow, filets). Le rouge reste à l'intérieur des photos de food uniquement.
4. **Faits avant adjectifs** : le texte est court et concret (ingrédients, poids, prix). Pas de superlatifs, pas d'exclamations, pas de tirets cadratins.

---

## 2. Palette (`src/tokens.css`)

| Token | Valeur | Rôle |
| --- | --- | --- |
| `--black` / `--bg` | `#050505` | Fond principal |
| `--bg-soft` | `#0c0c0c` | Sections alternées |
| `--bg-raised` | `#141414` | Cartes, cadres photo |
| `--white` | `#f4f1e8` | Texte principal (blanc cassé) |
| `--white-pure` | `#ffffff` | Texte sur jaune, ombres |
| `--muted` | `#a8a59c` | Texte secondaire |
| `--muted-dim` | `#7a776f` | Méta discrète |
| `--yellow` | `#ffd60a` | Accent unique (prix, boutons, glow) |
| `--yellow-hot` | `#ffe24a` | Hover accent |
| `--yellow-deep` | `#e0b400` | Accent profond |
| `--line` | `rgba(244,241,232,.14)` | Filets sur fond noir |
| `--line-strong` | `rgba(244,241,232,.34)` | Filets forts |
| `--line-dark` | `rgba(5,5,5,.16)` | Filets sur fond jaune |

Un seul accent : le jaune. Le bouton WhatsApp est jaune (icône WhatsApp conservée), pas de vert.

---

## 3. Typographie

- **Titres display** : `Anton` (400) — `--font-display`. Hero, footer wordmark.
- **Titres condensés** : `Barlow Condensed` (500 à 800, italique) — `--font-condensed`. Titres de section, noms de produits.
- **Corps de texte** : `Space Grotesk` (400 à 700) — `--font-body`.
- **Méta / labels** : `Roboto Mono` (500, 700) — `--font-mono`. Kicker, prix cur, labels.

Échelle :
- `--text-hero` : `clamp(4.25rem, 11.5vw, 10rem)`, line-height `0.82`
- `--text-h2` : `clamp(2.75rem, 7vw, 6.25rem)`, line-height `0.86`
- `--text-h3` : `clamp(1.75rem, 3vw, 2.75rem)`
- `--text-price` : `clamp(1.6rem, 2.2vw, 2.25rem)`
- `--text-lead` : `clamp(1.05rem, 1.3vw, 1.25rem)`
- `--text-body` : `1rem`
- `--text-small` : `0.875rem`
- `--text-label` : `0.75rem`, Roboto Mono 700, tracking `0.16em`, capitales

---

## 4. Structure de la page

1. **En-tête fixe** — logo texte + ville, navigation (Le duel / La carte / Composer / Infos), bouton Appeler. Fond plein au scroll.
2. **Mascotte** — GIF du logo en haut au centre, fixé, flotte, grossit au survol/toucher, suit le pointeur.
3. **Hero** — titre « Food Outlaws », tagline, CTA WhatsApp + voir la carte, photo El Bandido avec ticket prix, 3 faits.
4. **Ticker** — bandeau défilant jaune (El Bandido, El Patrón, Tacos 450 gr, ...).
5. **Duel** — Team El Bandido ou Team El Patrón ? Deux photos full-bleed, vote visuel, lien WhatsApp.
6. **Wraps & sandwichs** — liste de prix + affiche du resto, option menu +14 DH.
7. **Tacos 450 gr** — liste de prix + photos Diablo/Kentucky + affiche, options +14/+8 DH.
8. **French tacos à composer** — composeur 4 étapes, prix en direct, ticket récapitulatif jaune, WhatsApp.
9. **Guilty sides** — grille de sides avec paliers de prix.
10. **Bande photo** — original.jpg plein largeur avec titre.
11. **Loaded fries** — affiche + liste L/XL.
12. **Stel Chicken** — bandeau jaune, prix à emporter/sur place, WhatsApp.
13. **Bowls, desserts & boissons** — trois blocs (pas de prix pour bowls/desserts, boissons 15 DH).
14. **Infos pratiques** — téléphone, adresse, CTA, liens Instagram/itinéraire, 3 cartes.
15. **Pied de page** — wordmark géant, méta, nav, crédit Web Lik, mention légale.

---

## 5. Mouvement

- Mascotte : GIF en boucle (CSS, pas de WebGL), flottement vertical, grossissement au survol/toucher, aimant au pointeur (ressort amorti en JS, rAF). `mix-blend-mode: screen` pour faire disparaître le carré noir du GIF. Désactivé sous `prefers-reduced-motion: reduce` (le GIF continue de jouer).
- Ticker : défilement horizontal continu, désactivé sous mouvement réduit.
- Révélation au scroll : `IntersectionObserver` + classe `.is-in`, désactivée sous mouvement réduit.
- En-tête : fond plein dès qu'on quitte le haut de page.
- Composeur : prix calculé en direct, récapitulatif, message WhatsApp pré-rempli.
- Sous `prefers-reduced-motion: reduce` : aucune épingle, aucun flottement, aucun aimant, aucun défilement, aucune révélation masquée. Le GIF continue de jouer. Sans JavaScript, tout le contenu est visible (les états masqués ne s'appliquent qu'avec `.has-motion`).

---

## 6. Grille et espacements

Grille 8 pt : `4 / 8 / 12 / 16 / 24 / 32 / 40 / 48 / 64 / 80 / 96 / 128 px`.
Conteneur max `1360px`, gouttière `clamp(1.5rem, 4vw, 3.5rem)`, padding de section `clamp(4.5rem, 9vw, 8.5rem)`. Header `64px` (56px sous 760px).

---

## 7. Responsive

- `max-width: 1180px` : grilles en 2 colonnes (hero, tacos, composer, loaded, stel, infos).
- `max-width: 980px` : menu en 1 colonne, sides en 2 colonnes, extras en 2 colonnes.
- `max-width: 860px` : infos cards en 1 colonne.
- `max-width: 760px` : header 56px, duel en 1 colonne, extras en 2 colonnes.
- `max-width: 640px` : actions hero pleine largeur, size-grid en 2 colonnes, sides en 1 colonne, extras en 1 colonne.
- `max-width: 420px` : ticket lines resserrées, band min-height 260px.
- `max-width: 359px` : hero title 3.75rem.