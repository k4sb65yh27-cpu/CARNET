# DESIGN.md · Carnet v3

## Règle centrale

La séance est la machine. Un écran = un objet, une mesure, une action. La couleur veut dire « agir », jamais « décorer » ni « classer ».

## Jetons

| Jeton | Clair | Sombre | Rôle |
|---|---|---|---|
| bg | #ffffff | #0c1522 | Fond |
| pl | #eceeef | #172232 | Bouton secondaire |
| ink | #1b2430 | #eef2f5 | Texte, données |
| mu | #5a6470 | #98a5b4 | Texte secondaire |
| li | #d3d8dc | #2a384a | Filets |
| fa | #b9c0c7 | #4a5a6e | Fait, à venir, graduations (jamais du texte) |
| to | #b04e26 | #e08c5a | Action : bouton principal, curseur, fond de la phase d'effort |
| on | #ffffff | #1b0f08 | Texte posé sur to |

Typographie : Jost variable (SIL OFL), embarquée en woff2 base64 (26 Ko avant encodage). 300 à partir de 26 px, 400 pour le texte, 500 pour l'état actif et sous 16 px. Mesures : 54 à 148 px. Texte courant : 18 px. Minimum : 15 px. Aucune capitale forcée.
Rayon : 4 px. Aucune ombre, aucun flou, aucun dégradé, aucune carte. Séparation par filet de 1 px ou par espace.

## Composants

- Turbine : couronne d'ailettes. Course : une ailette = 30 s, longueur = intensité. Musculation : trois ailettes = une série. Repos : une ailette = 1,5 s. Toujours calculée depuis la séance réelle.
- Profil : la même donnée à plat (détail, plan).
- Règle graduée : réglage de charge, reps, RPE, lecture d'une courbe. Boutons moins et plus aux extrémités pour la charge et les reps.
- Fond d'effort : tout l'écran prend la couleur to pendant une phase rapide.
- Navigation : 4 mots (Jour, Plan, Mesures, Catalogue), sans icône ; absente pendant une séance. Retour en haut à gauche.

- Exercice : corps gris clair, muscles sollicités en cuivre, matériel gris, fond transparent. Vignette fixe dans les listes, mouvement dans la fiche. Pictogramme si le mouvement manque.
- Icône : fond bleu nuit, turbine ouverte en forme de C, dernières ailettes en cuivre.

## Correspondance avec la v2

Aujourd'hui → Jour ; Plan → Plan ; Progrès → Mesures ; Explorer et Profil → Catalogue (Réglages en dernière ligne). Aucune fonction supprimée.

## Contraintes inchangées

Fichier unique, zéro dépendance, CSP par empreinte (à recalculer), localStorage, migrations additives, cibles dérivées des saisies, correctif 100lvh iOS conservé.
