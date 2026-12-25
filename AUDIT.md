# Audit du site Food Outlaws (https://food-outlaws.vercel.app/)

Date : 25 décembre 2026. Page live mesurée au navigateur sans tête (Chrome via Playwright), mouvement réduit, images chargées, à 1440×900, 1600×900, 1920×1080, 768×1024 et 390×844.

## Méthode

Pour chaque taille : capture de chaque section à chaque état de défilement (début, milieu, bas quand la section dépasse l'écran), relevé des positions et tailles (CADRE du bloc, colonnes de grille, images : dimensions naturelles, dimensions affichées, `object-fit`, taux de recadrage, taux de remplissage du cadre), et hauteur totale de chaque section.

Mesures clés : taux de recadrage = écart entre le ratio affiché et le ratio naturel ; taux visible = part de l'image réellement montrée avec `object-fit: cover`.

Repères : `taille` = largeur × hauteur rendues. « Tient » = hauteur de section ≤ hauteur d'écran.

## Hauteurs de section relevées (avant corrections)

| Section | 1440×900 | 1600×900 | 1920×1080 | 768×1024 | 390×844 |
|---|---|---|---|---|---|
| 00 Hero | 900 ✓ | 900 ✓ | 1080 ✓ | 1610 ✗ | 1271 ✗ |
| 01 Le duel | 1396 ✗ | 1462 ✗ | 1462 ✗ | 984 ✓ | 1516 ✗ |
| 02 Wraps | 1259 ✗ | 1276 ✗ | 1276 ✗ | 1264 ✗ | 1476 ✗ |
| 03 Tacos 450 gr | 2154 ✗ | 2205 ✗ | 2205 ✗ | 3139 ✗ | 2428 ✗ |
| 04 Composeur | 1863 ✗ | 1879 ✗ | 1879 ✗ | 2183 ✗ | 2994 ✗ |
| 05 Guilty sides | 808 ✓ | 810 ✓ | 810 ✓ | 1997 ✗ | 2249 ✗ |
| Bande photo | 480 ✓ | 480 ✓ | 480 ✓ | 320 ✓ | 260 ✓ |
| 06 Loaded fries | 995 ✗ | 1012 ✗ | 1012 ✓ | 1179 ✗ | 1281 ✗ |
| 07 Stel Chicken | 1710 ✗ | 1751 ✗ | 1751 ✗ | 1841 ✗ | 1307 ✗ |
| 08 Bowls, desserts, boissons | 1246 ✗ | 1275 ✗ | 1275 ✗ | 737 ✓ | 1901 ✗ |
| 09 Infos pratiques | 831 ✓ | 844 ✓ | 844 ✓ | 941 ✗ | 1091 ✗ |
| Pied de page | 426 ✓ | 428 ✓ | 428 ✓ | 398 ✓ | 474 ✓ |

Aucun débordement horizontal (`overflowX = 0`) à aucune taille.

## Bureau 1440×900, 1600×900, 1920×1080

Le conteneur fait 1360 px de contenu utile à 1600 et 1920 (marges 280 px de chaque côté, centrage normal), 1328 px à 1440. Les sections ont toutes `deadL = 0` et `deadR = 0` au niveau du premier niveau (les blocs remplissent la largeur du conteneur). Le vide noir vient donc de l'intérieur des grilles, pas des bords.

### 00 Hero — OK
- 1440 : 900 (tient). 1920 : 1080 (tient).
- Colonnes 747 / 533, pas de vide latéral. Photo 533×756 (recadrage 5,8 %, 94,5 % visible) et 547×936 à 1920 (recadrage 12,4 %, 87,6 % visible) : le sandwich et les frites restent lisibles.
- La pastille Web Lik recouvre la première statistique « Dès 35 DH » en bas à gauche au défilement 0 : attendu, elle est fixe. Non modifiée.

### 01 Le duel — hauteur 1396 (1440) / 1462 (1600, 1920)
- Tient sur 1,55 écran (1440) et 1,35 écran (1920). Contenu : titre 279 px + deux cartes 691 px + barre de résultat 55 px. La hauteur vient des deux cartes.
- Cartes 602×691 à 1440, 618×740 à 1600 : images `cover`, 76,6 % à 79,9 % visibles (recadrage 25 à 31 %). Les sandwichs restent entiers et lisibles ; le recadrage touche le haut du pain et le bas du plateau.
- Aucune colonne vide ; « VS » centré. Barre de résultat : seul le texte est affiché tant qu'aucun camp n'est choisi (le bouton WhatsApp n'apparaît qu'après le vote) — c'est le comportement prévu.
- **Verdict** : pas de correction de mise en page. Section longue par nécessité (deux cartes de comparaison).

### 02 Wraps & sandwichs — 1259 (1440) / 1276 (1600, 1920)
- Liste des prix 853×582 à gauche, affiche 435×304 à droite (image 407×237, ratio 479×270 naturel, pas de recadrage).
- L'affiche est collante : elle suit le défilement. Colonne droite de 427 px remplie par l'affiche. Pas de tiers vide.
- Affiche à 407 px de large pour 479 px naturels : les grands titres sont lisibles, les lignes d'ingrédients sont petites (≈ 7 px). **Difficulté de lecture : petite**.
- Section > 1 écran : titre 279 + liste 582 + ligne d'option 35 + marges 259 + 72 = 1227. Le contenu (4 fiches détaillées + option) ne tient pas sous 900 px sans réduire le texte. **Accepté**.

### 03 Tacos 450 gr — 2154 (1440) / 2205 (1600, 1920) : **défaut majeur**
- Colonne gauche : liste des 7 prix, 747×875 (1440). Colonne droite : photos 533×1477 (1440) / 547×1511 (1600).
- **Déséquilibre** : la colonne droite est 600 px plus haute que la gauche. Dès qu'on descend, la moitié gauche de l'écran est vide sur ~600 px (captures d'état milieu et bas). C'est le « vide noir » signalé.
- Photo merguez : 533×711 (1440) / 545×727 (1600) en cadre 3:4 alors que la photo est 2:3 → **recadrage 12,4 %, 89 % visible**, le pain et le bas du tacos sont coupés.
- Photos El Diablo et El Kentucky : 257×343 / 263×352, cadre 3:4 → recadrage 12,3 %.
- Affiche Tacos 450 : carte 542×370 alors que la colonne fait 533 px → débordement de 9 px à droite (rotation) ; texte petit.
- **Correction** : la liste et l'affiche à gauche, la grande photo merguez puis la rangée des deux photos à droite ; toutes les photos en ratio 2:3 (entières).

### 04 Composeur de French tacos — 1863 (1440) / 1879 (1600, 1920) : **défaut**
- Colonne gauche : 4 étapes + affiche = 853×1339. Colonne droite : ticket 427×487, collant.
- Le ticket suit le défilement, mais sous le ticket la colonne droite reste vide sur ~320 px pendant la moitié basse du formulaire (captures 1 et 2). L'affiche French tacos (446 px) est seule en bas à gauche, la droite de la rangée est vide.
- Affiche 419×253 (naturel 492×290) : titre lisible, lignes de prix très petites.
- **Correction** : l'affiche passe dans la colonne droite sous les étapes (à côté des suppléments), le ticket reste collant au-dessus ; la hauteur de section baisse d'environ 300 px.

### 05 Guilty sides — 808 (1440) / 810 (1600, 1920) : **défaut**
- Tient sur un écran (✓) et le bloc est bien sur une rangée : affiche 389×263, photo 360×540, grille de prix 486×526.
- **Photo des sides trop petite** : 360×540 dans une colonne de 389 px, soit 60 % de la hauteur d'écran, alors que la grille voisine fait 526 px de haut sur 486 px de large. La photo est prise de très près (l'image source coupe déjà les onion rings et les tenders sur ses propres bords) ; à 360 px de large, les onion rings ne se lisent pas bien. **Aucun recadrage CSS** (ratio 2:3 exact, 100 % visible), mais l'image paraît « coupée et petite ».
- **Affiche trop petite** : 379×217 (naturel 493×282) → 77 % de la taille naturelle ; le texte de l'affiche (tailles et prix) est illisible (≈ 6 px).
- **Correction** : photo agrandie à 416×624 (colonne centrale dimensionnée sur la photo, hauteur calculée pour tenir sous 900 px), affiche et grille à 416/432 px de large ; section 892 px (1440) / 894 px (1600) → tient sur un écran. Ordre mobile inchangé (affiche, photo, liste).

### Bande photo — 480 (1440, 1600) / 480 (1920)
- Image `cover` plein cadre : 22 % visible à 1440, 16,7 % à 1920. Bande décorative avec dégradé et titre : le wrap au centre reste lisible. **Accepté** (bandeau d'ambiance).

### 06 Loaded fries — 995 (1440) / 1012 (1600, 1920)
- Affiche 509×350 à gauche (image 481×283), liste 765×471 à droite. Équilibre correct, affiche collante.
- Hauteur 995 : dépasse 900 de 95 px alors que le contenu (affiche 350, liste 471) tiendrait. **Correction** : marges de section réduites → 864 px (1440) / 868 px (1600).
- Affiche : titre « Loaded Fries » lisible, noms de recettes petits (≈ 7 px). **Difficulté de lecture : petite**.

### 07 Stel Chicken — 1710 (1440) / 1751 (1600, 1920) : **défaut majeur**
- La grille a 3 enfants pour 2 colonnes : photo (colonne 1, 765×1148), texte (colonne 2, 547×518), carte prix (rangée 2, colonne 1, 765×283).
- **La carte prix se place sous la photo, à gauche : la moitié droite de cette rangée est entièrement jaune et vide** (capture 1). La photo fait 1148 px de haut (1,3 écran).
- **Correction** : photo à gauche (440×660, ratio 2:3, entière), texte en haut à droite, carte prix en bas à droite ; marges de section réduites. Section ≈ 770 px → tient sur un écran, aucune zone vide.

### 08 Bowls, desserts & boissons — 1246 (1440) / 1275 (1600, 1920) : **défaut**
- 3 colonnes : Bowls (427×810), Desserts (427×812), Boissons (427×179).
- **Tiers droit vide** : la colonne Boissons s'arrête à 179 px alors que les deux autres font 810 px → le tiers droit de la section est noir sur ~630 px.
- Photos bowl et flan : 416×624 / 427×640, ratio 2:3 exact, entières.
- **Correction** : Bowls et Desserts deviennent deux blocs photo (384×576, texte à droite) ; Boissons passe en rangée pleine largeur en dessous (titre + prix, note, chips). Section ≈ 870 px → tient sur un écran.

### 09 Infos pratiques — 831 (1440) / 844 (1600, 1920)
- Contact 765×322 à gauche, 3 cartes 547×381 à droite. Équilibre correct, pas de vide. OK.

### Pied de page — 426 / 428
- Mot géant, ligne de liens, crédit Web Lik, mention légale. OK.

## Tablette 768×1024

- **Hero** : 1610 (photo 707×883). Long mais l'empilement est normal en dessous de 980 px.
- **Duel** : 984, deux cartes côte à côte 291×520, OK.
- **Wraps** : 1264, liste puis affiche 448×312 alignée à gauche, OK.
- **Tacos 450** : 3139. Photo merguez 707×942 (3:4) puis rangée de deux photos 345×460 et affiche 718×473. Très long, photo merguez trop grande et recadrée. **Correction** : photo merguez limitée à 420 px de large et ratio 2:3 ; les autres photos aussi en 2:3.
- **Composeur** : 2183, étapes puis ticket, OK.
- **Guilty sides** : 1997. Affiche 493×322 (214 px de vide à sa droite), photo 480×720. **Correction** : affiche sur toute la largeur (707×405, texte plus lisible), photo plafonnée à 640 px de haut et centrée.
- **Loaded fries** : 1179, affiche 448×312 puis liste, OK.
- **Stel** : 1841, photo 707×1060. **Correction** : photo plafonnée à 660 px de haut et centrée.
- **Bowls, desserts, boissons** : 737 mais **3 colonnes de 209 px** : photos 209×314 trop petites et texte à l'étroit. **Correction** : 2 colonnes sous 980 px, Boissons en pleine largeur.
- **Infos** : 941, OK.

## Mobile 390×844

- Hero 1271, duel 1516, wraps 1476, tacos 2428, composeur 2994, sides 2249, loaded 1281, stel 1307, douceurs 1901, infos 1091 : empilement sur une colonne de 342 px, aucun débordement horizontal.
- **Guilty sides** : ordre affiche (342×236, lisible), photo (342×513, entière), liste des prix en une colonne. **Conservé**.
- Photos 342×513 (ratio 2:3) : entières. Aucune zone vide latérale.
- **Verdict** : pas de correction de structure. Seule conséquence des corrections : les photos Tacos 450 passent en 2:3 (entières) et Grandes photos plafonnées à 660 px à partir de 640 px de large.

## Liste des défauts à corriger

1. **Stel Chicken (07)** : carte prix seule sous la photo, moitié droite vide, photo 1148 px de haut. Section 1710/1751 px.
2. **Bowls, desserts & boissons (08)** : tiers droit vide (colonne Boissons 179 px contre 810 px). Section 1246/1275 px.
3. **Guilty sides (05)** : photo des onion rings petite (360×540) dans sa colonne, affiche à 77 % de sa taille naturelle et illisible. Section tient déjà sur un écran (808 px).
4. **Tacos 450 (03)** : colonne photos 1477/1511 px contre liste 875 px → demi-écran gauche vide en bas ; photos recadrées de 12 % (cadre 3:4 au lieu de 2:3) ; affiche qui déborde de 9 px.
5. **Composeur (04)** : tiers droit vide sous le ticket collant, affiche isolée en bas à gauche. Section 1863/1879 px.
6. **Loaded fries (06)** : dépasse 900 px de 95 px sans nécessité.
7. **Tablette 768** : grille 3 colonnes trop serrée sur les douceurs, affiche des sides à 493 px avec 214 px de vide à droite, photo Stel et photo merguez surdimensionnées.
8. **Lisibilité des affiches** : lignes de prix petites sur Wrap, Tacos 450, Loaded fries et Guilty sides (texte natif de l'affiche réduit). Amélioration par agrandissement quand la place le permet.
9. **Accepté / non modifié** : hauteurs du duel (deux cartes de comparaison), des wraps (4 fiches + option), bande photo décorative ; recadrage `cover` des cartes du duel ; recouvrement de la pastille Web Lik (fixe, non déplacée).

## Corrections appliquées

- Feuille `src/style.css` uniquement : suppression de l'ancien bloc `@media (min-width: 1200px)` de la section 12, ajout d'un bloc « 18b. Composition bureau large (≥ 1200 px) » avant les révélations au scroll, et compléments dans les blocs responsives `≤ 980 px` et `≤ 760 px`.
- Aucun changement de HTML, de texte, de prix, de logo, de photo, d'affiche, de bouton WhatsApp / Appeler ni de la pastille Web Lik.
- Huit-point : gouttières et écarts en 24 / 32 / 40 / 48 px ; largeurs de photos 384 / 416 / 440 px.

## Résultat après corrections (mêmes tailles, mêmes captures)

| Section | 1440×900 | 1600×900 | 1920×1080 | 768×1024 | 390×844 |
|---|---|---|---|---|---|
| 00 Hero | 900 ✓ | 900 ✓ | 1080 ✓ | 1610 | 1271 |
| 01 Le duel | 1396 | 1462 | 1462 | 984 ✓ | 1516 |
| 02 Wraps | 1259 | 1276 | 1276 | 1264 | 1476 |
| 03 Tacos 450 gr | 1972 | 1999 | 1999 | 2885 | 2512 |
| 04 Composeur | 1534 | 1557 | 1557 | 2183 | 2994 |
| 05 Guilty sides | **892 ✓** | **894 ✓** | **894 ✓** | 2040 | 2249 |
| Bande photo | 480 ✓ | 480 ✓ | 480 ✓ | 320 ✓ | 260 ✓ |
| 06 Loaded fries | **864 ✓** | **868 ✓** | **868 ✓** | 1179 | 1281 |
| 07 Stel Chicken | **777 ✓** | **788 ✓** | **788 ✓** | 1441 | 1307 |
| 08 Bowls, desserts, boissons | **871 ✓** | **871 ✓** | **871 ✓** | 1105 | 1901 |
| 09 Infos pratiques | 831 ✓ | 844 ✓ | 844 ✓ | 941 | 1091 |
| Pied de page | 426 ✓ | 428 ✓ | 428 ✓ | 398 ✓ | 474 ✓ |

- **05 Guilty sides** : affiche 416 / 432 px (au lieu de 379 / 389), photo 416×624 (1440) et 416×624 (1600, 1920), grille 416 / 432 px. Les trois colonnes mesurent 416 px à 1440 et 432 / 416 / 432 px à 1600. Le texte de l'affiche est plus grand et lisible à 1600 et 1920 ; les onion rings sont nettement plus grands. Aucun recadrage (ratio 2:3, 100 % visible). Section sous 900 px aux trois tailles bureau.
- **07 Stel Chicken** : photo 440×660 à gauche, texte 840 / 872 px en haut à droite, carte prix 840 / 872 px en bas à droite. Plus aucune zone vide. Section sous 790 px.
- **08 Bowls, desserts, boissons** : bowl 360×540 + texte, flan 360×540 + texte, rangée Boissons pleine largeur (titre + prix, note, chips) en dessous. Plus de tiers vide. Section 871 px.
- **03 Tacos 450 gr** : liste 875 px + affiche 440 px à gauche (1221 px), photo merguez 533×800 + rangée de deux photos 259×388 à droite (1220 px). Colonnes équilibrées, les photos passent en 2:3 (entières), plus de recadrage ni de débordement d'affiche. Section 1972 px (7 fiches + 3 photos + affiche).
- **04 Composeur** : étapes à gauche (956 px), ticket collant puis affiche 433×311 à droite. La colonne droite est remplie au bas du formulaire. Section 1534 px (au lieu de 1863).
- **06 Loaded fries** : 864 / 868 px, tient sur un écran.
- **Tablette 768** : douceurs en 2 colonnes + Boissons pleine largeur ; affiche des sides sur toute la largeur (707×405, texte lisible), photo 427×640 centrée ; photo Stel 440×660 centrée ; photo merguez 420×630 centrée.
- **Mobile 390** : ordre et tailles conservés (affiche 342×236, photo 342×513, liste des prix en une colonne pour les sides). Photos Tacos 450 en 2:3, entières.
- Aucun débordement horizontal (`overflowX = 0`) à aucune taille. Pastille Web Lik, boutons WhatsApp / Appeler, textes, prix, logo, photos et affiches inchangés.

### Points encore assumés

- **01 Le duel** (1396 px à 1440, 1462 px à 1600) et **02 Wraps** (1259 px) dépassent un écran : deux cartes de comparaison et quatre fiches détaillées avec l'option +14 DH ne tiennent pas sous 900 px sans réduire le texte. Aucune colonne vide.
- **03 Tacos 450 gr** et **04 Composeur** dépassent un écran : contenu réel (7 fiches + 3 photos + affiche ; formulaire en 4 étapes). Les deux colonnes se terminent à la même hauteur.
- **Lisibilité des affiches** : les lignes de prix des affiches (texte natif petit) restent petites sur Wraps (407 px), Tacos 450 et Composeur (≈ 420 px), Loaded fries (481 px). Titres lisibles. Les agrandir demanderait plus de largeur que la colonne.
- **Bande photo** : recadrage `cover` volontaire (bandeau d'ambiance).
- **Pastille Web Lik** : fixe, recouvre le bas gauche au défilement (comportement voulu, non modifiée).
- **Tablette et mobile** : sections longues par empilement (une colonne), sans vide latéral.
