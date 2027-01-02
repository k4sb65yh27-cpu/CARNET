# DESIGN.md · Carnet v3.5

## Règle centrale

La séance est la machine. Un écran = un objet, une mesure, une action. La couleur dit l'état, le noir dit l'action. Un seul aplat de couleur par écran, en haut et pleine largeur : c'est le point focal. Un mot accompagne toujours la couleur d'un verdict ou d'une intensité de course.

## Couleurs d'état

| État | Dégradé | Texte clair | Texte sombre | Sens |
|---|---|---|---|---|
| g | #96d6a2 à #4fae7a | #1f7a42 | #7ddc8f | Facile, dans les temps |
| a | #f3c763 à #e39a45 | #8a5a00 | #f2c25b | Soutenu, à surveiller, série en cours |
| o | #f6a274 à #e9774c | #b3431a | #f58a5c | Intense, à rattraper, dix dernières secondes de repos |
| n | #cfd8df à #a9b7c3 | | | Aucun état à juger (poids, VMA) |
| k | #0b1016 | | | Navigation, recherche, zone de courbe |

Texte sur un aplat : #12181e, secondaire #1f262c, jamais blanc. Une mesure n'a un état que face à un objectif saisi ou à son propre historique.

## Jetons

| Jeton | Clair | Sombre | Rôle |
|---|---|---|---|
| bg | #ffffff | #0c1522 | Fond |
| pl | #eceeef | #172232 | Bouton secondaire |
| ink | #1b2430 | #eef2f5 | Texte, données |
| mu | #5a6470 | #98a5b4 | Texte secondaire |
| li | #d3d8dc | #2a384a | Filets |
| fa | #b9c0c7 | #4a5a6e | Fait, à venir, graduations (jamais du texte) |
| to | #141a20 | #eef2f5 | Action : bouton principal, curseur |
| on | #ffffff | #0c1522 | Texte posé sur to |

Typographie : Jost variable (SIL OFL), embarquée en woff2 base64 (26 Ko avant encodage). 300 à partir de 26 px, 400 pour le texte, 500 pour l'état actif et sous 16 px. Mesures : 54 à 148 px. Texte courant : 18 px. Minimum : 15 px. Aucune capitale forcée.
Rayon : 4 px. Aucune ombre, aucun flou, aucune carte, aucun dégradé hors aplats d'état. Séparation par filet de 1 px ou par espace.

## Composants

- Turbine : couronne d'ailettes. Course : une ailette = 30 s, longueur = intensité. Musculation : trois ailettes = une série. Repos : une ailette = 1,5 s. Toujours calculée depuis la séance réelle.
- Profil : la même donnée à plat (détail, plan).
- Règle graduée : réglage de charge, reps, RPE, lecture d'une courbe. Boutons moins et plus aux extrémités pour la charge et les reps.
- Fond d'effort : tout l'écran prend la couleur de la phase (vert récupération, ambre seuil, orange effort).
- Verdict : une ligne de 44 px en tête de Plan et de Mesures.
- Courbe : sur fond noir, colorée par seuil, avec l'échelle de couleur à gauche.
- Navigation : 4 mots (Jour, Plan, Mesures, Catalogue), sans icône ; absente pendant une séance. Retour en haut à gauche.

- Exercice : corps gris clair, muscles sollicités en cuivre, matériel gris, fond transparent. Vignette fixe dans les listes, mouvement dans la fiche. Pictogramme si le mouvement manque.
- Icône : fond bleu nuit, turbine ouverte en forme de C, dernières ailettes en cuivre.

## Correspondance avec la v2

Aujourd'hui → Jour ; Plan → Plan ; Progrès → Mesures ; Explorer et Profil → Catalogue (Réglages en dernière ligne). Aucune fonction supprimée.

## Contraintes inchangées

Fichier unique, zéro dépendance, CSP par empreinte (à recalculer), localStorage, migrations additives, cibles dérivées des saisies, correctif 100lvh iOS conservé.
