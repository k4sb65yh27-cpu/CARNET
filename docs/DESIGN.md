# DESIGN.md · Carnet

Version du document : 1 (2026-12-10). Cible : Carnet v1.27.0.
Statut : proposition soumise à validation. Rien n'est intégré dans l'application.

## 0. Source et lecture

Post analysé : Ainreek (@AinreekAI), 2026, « this is better than apple's liquid glass [lien] Free and open source ». X bloque la lecture directe ; le texte provient de l'index de recherche, le lien raccourci t.co n'a pas pu être ouvert.

[Inférence] Le projet présenté est **liquefy-ui** (github.com/liquefy-ui/liquefy-ui, licence MIT) : la description publiée par AGI Hunt du même lancement (« Liquid Glass UI », réfraction WebGL2, composants React, registre shadcn, llms.txt, accessibilité déléguée à Base UI) correspond trait pour trait au README de liquefy-ui. Le lien t.co n'ayant pas été résolu, l'identification reste une déduction.

Ce que la source apporte :

| Élément de la source | Valeur dans liquefy-ui | Transposable à Carnet ? |
|---|---|---|
| Réfraction des bords (SVG feDisplacementMap dans backdrop-filter, WebGL2) | Rendue par Chromium seulement ; WebKit et Gecko reçoivent un matériau CSS flou | Non. iPhone = WebKit : la réfraction n'y serait jamais visible. Le matériau CSS de repli devient la référence |
| Verre réservé aux couches d'interaction et de navigation, jamais au contenu | Principe n° 1 du README | Oui, règle centrale |
| Liseré de lumière (rim) de 1,6 px, trois intensités (vif, moyen, atténué) | Sombre 1 / .55 / .7 ; clair .94 / .4 / .62 | Oui, en CSS (dégradé conique masqué) |
| Voile (veil) qui garantit la lisibilité sur fond chargé | Plancher .34 en sombre, 0 en clair | Oui |
| Ressorts sous-amortis (effet gelée) à l'appui, indicateurs qui glissent | Décrits sans valeurs | Oui, en CSS `linear()` (courbe de ressort précalculée), zéro script |
| Effets d'interaction (reflet mobile, ondulation) actifs seulement pendant l'interaction | Règle de performance | Oui |
| Un seul contexte graphique partagé | Règle de performance | Sans objet (pas de WebGL) |
| Mouvement et transparence actifs par défaut, préférences OS ignorées | Choix de la bibliothèque | Non. Carnet respecte `prefers-reduced-motion` et `prefers-reduced-transparency` |
| Rayon par défaut 18 px, unité d'espacement 4 px, durée 420 ms, `cubic-bezier(.22,1,.36,1)` | Jetons publiés (llms-full.txt) | Oui, alignés sur l'existant |

Ce qui est exclu : React, Base UI, WebGL, toute dépendance, toute copie de code ou de nom de composant. Seuls les principes et des ordres de grandeur numériques sont repris.

## 1. Intention

Carnet est un outil de terrain : saisie entre deux séries, chronomètre au tapis, lecture d'une allure en courant. La refonte vise trois effets mesurables :

1. Hiérarchie immédiate : la couche qu'on touche (navigation, commandes, feuilles) se distingue au premier regard de la couche qu'on lit (cartes, listes, chiffres).
2. Réponse tactile perçue : chaque appui produit un retour visuel en moins de 100 ms, de forme cohérente partout.
3. Densité lisible : les chiffres d'entraînement (kg, reps, min/km, bpm) restent les éléments les plus contrastés de l'écran.

Ce que la refonte ne change pas : architecture en 5 onglets (Aujourd'hui, Plan, Explorer, Progrès, Profil), parcours, données, libellés, palettes au choix (bleu par défaut, orange, violet, gris), thèmes sombre et clair.

## 2. Règle des deux couches

Fond d'ambiance : deux lueurs radiales statiques de la couleur de la palette (haut gauche, bas droit), 26 % et 16 % en sombre, 14 % et 9 % en clair. Sans elles, le verre posé sur un fond uni noir ou gris est invisible. Désactivées pendant une séance en cours (écran chronomètre).


| Couche | Rôle | Matériau | Exemples |
|---|---|---|---|
| Verre | On la touche, elle flotte | Translucide, flou, liseré de lumière, ombre portée douce | Barre d'onglets, barre du haut au défilement, feuilles, commandes segmentées, CTA flottant, commandes du chronomètre, toasts, bulle de navigation repliée |
| Matière | On la lit | Opaque, aplat, aucun flou | Cartes, listes, tableaux de séries, graphiques, fiches d'exercice |

Interdits : verre sur verre au delà de deux profondeurs ; verre sur une carte de contenu ; texte de données posé directement sur du verre sans voile ; flou appliqué à un élément qui défile en continu sous le doigt (coût GPU sur iPhone).

## 3. Jetons

### 3.1 Verre (nouveaux)

Trois profondeurs, conformément à la convention « liquid glass 3 profondeurs » du projet.

| Jeton | Sombre | Clair | Usage |
|---|---|---|---|
| `--g1-fill` | `color-mix(in srgb, var(--bg) 62%, transparent)` | `rgba(255,255,255,.62)` | Profondeur 1 : barre d'onglets, barre du haut |
| `--g2-fill` | `color-mix(in srgb, var(--el1) 78%, transparent)` | `rgba(255,255,255,.78)` | Profondeur 2 : feuilles, CTA, toasts |
| `--g3-fill` | `rgba(255,255,255,.10)` | `rgba(255,255,255,.55)` | Profondeur 3 : commandes posées sur du verre (pastille active, segment) |
| `--g-blur` | `blur(24px) saturate(180%)` | `blur(24px) saturate(160%)` | Toutes profondeurs |
| `--g-veil` | `.34` | `0` | Assombrissement de lisibilité sous le texte |
| `--rim-w` | `1.5px` (source : 1.6px) | `1.5px` | Épaisseur du liseré |
| `--rim-hi` / `--rim-mid` / `--rim-lo` | `rgba(255,255,255,.55 / .22 / .08)` | `rgba(255,255,255,.95 / .45 / .2)` | Liseré : haut gauche vif, côtés moyens, bas atténué |
| `--rim-tint` | `color-mix(in srgb, var(--ac) 35%, transparent)` | idem 22 % | Reflet coloré par la palette sur le bord bas |
| `--g-shadow` | `0 10px 30px rgba(0,0,0,.38), 0 1px 0 rgba(255,255,255,.05) inset` | `0 10px 30px rgba(42,55,91,.12)` | Ombre portée du verre |

[Inférence] Les valeurs du liseré sont plus basses que celles de liquefy-ui (1 / .55 / .7) parce que la bibliothèque les applique sur un reflet WebGL qui s'atténue au centre, alors qu'en CSS le liseré est uniforme : à intensité égale il paraîtrait plus dur. À valider sur captures.

### 3.2 Matière (ajustés)

| Jeton | Actuel | Proposé | Raison |
|---|---|---|---|
| `--r2` (carte) | 16 px | 18 px | Aligné sur le rayon de référence de la source |
| `--r3` (feuille) | 22 px | 28 px | Feuilles plus « objet » |
| `--r` (champ) | 12 px | 12 px | Inchangé |
| Bordure de carte sombre | aucune | `inset 0 0 0 .5px rgba(255,255,255,.06)` | Sépare la carte du fond noir sans élévation |
| Ombre de carte claire | `0 1px 2px rgba(0,0,0,.04)` | `0 1px 2px rgba(0,0,0,.04), 0 6px 20px rgba(42,55,91,.06)` | Relief plus net en clair, sans flou |

Palettes : inchangées (jetons `--ac`, `--acf`, `--acs` par `data-pal`). Le verre lit `--ac` pour son reflet, la refonte suit donc automatiquement la palette choisie.

### 3.3 Espacement

Unité 4 px. Échelle : 4, 8, 12, 16, 20, 24, 32. Marges latérales d'écran 16 px. Écart entre cartes 12 px (14 px actuellement). Hauteur minimale de cible tactile 44 px, 52 px pour les commandes du chronomètre.

### 3.4 Typographie

Inchangée dans ses familles : système (SF Pro) pour le texte, OSO 900 pour les grands titres en capitales, chiffres tabulaires partout. Ajustements :

| Rôle | Taille / graisse | Note |
|---|---|---|
| Grand titre d'écran | 34 / 900 OSO | +1 px |
| Chiffre héros (charge, allure, chrono) | 44 à 64 / 700, `tabular-nums`, interlettrage -0,02 em | Nouveau rôle explicite |
| Titre de carte | 19 / 650 | Inchangé |
| Corps | 17 / 400 | Inchangé |
| Libellé de section | 13 / 600, capitales, interlettrage +0,04 em | Remplace 15 / 600 en casse normale, gagne de la hauteur |
| Légende | 13 / 500 | Inchangé |

Taille minimale 12 px, réservée aux légendes de graphiques.

## 4. Mouvement

| Jeton | Valeur | Usage |
|---|---|---|
| `--m-fast` | 160 ms | Appui, changement d'état d'un contrôle |
| `--m-base` | 280 ms | Indicateur qui glisse, apparition d'un toast |
| `--m-slow` | 420 ms | Feuille, repli de la barre d'onglets |
| `--ez-out` | `cubic-bezier(.22,1,.36,1)` | Sorties et apparitions (source) |
| `--ez-spring` | `linear(...)` précalculé : ressort raideur 380, amortissement 22, masse 1 (dépassement d'environ 6 %) | Indicateurs, pastille active, bulle de navigation |
| `--ez-jelly` | `linear(...)` : ressort sous-amorti, dépassement d'environ 12 % | Appui sur bouton principal uniquement |

Règles :
- Appui : `scale(.96)` immédiat, retour en `--ez-jelly` sur `--m-base`. Pas de baisse d'opacité sur les boutons principaux (le changement d'échelle suffit).
- La pastille active de la barre d'onglets et l'indicateur des commandes segmentées glissent d'une position à l'autre (un seul élément déplacé) au lieu de changer de fond par bouton.
- Reflet (sheen) : un dégradé linéaire traverse le verre une seule fois à l'appui, 600 ms. Aucune animation en boucle.
- Sortie plus rapide que l'entrée : fermeture d'une feuille en 280 ms, ouverture en 420 ms.
- `prefers-reduced-motion: reduce` : ressorts remplacés par des fondus de 120 ms, aucun reflet, aucun dépassement.
- `prefers-reduced-transparency: reduce` et réglage Carnet « Transparence réduite » : verre remplacé par un aplat `--el1` / `--el2` avec le liseré conservé.

## 5. Composants

| Composant | Avant | Après |
|---|---|---|
| Barre d'onglets (bulle rétractable) | Verre unique, fond teinté par bouton actif | Verre profondeur 1 avec liseré, pastille active en profondeur 3 qui glisse en `--ez-spring`, icône active pleine. Repli en bulle conservé |
| Barre du haut | Verre qui apparaît au défilement | Identique, liseré bas seulement, voile sur le titre |
| Feuilles | Aplat `--el1`, rayon 22 px | Verre profondeur 2, rayon 28 px, poignée en verre, contenu intérieur en matière (`--el2`) |
| Commandes segmentées | Fond `--el2`, segment actif ombré | Rail en verre profondeur 3, indicateur unique qui glisse |
| Bouton principal | Aplat `--acf` | Aplat `--acf` + liseré intérieur clair en haut + reflet à l'appui + appui gelée |
| Boutons secondaires | Aplats `--el2` / `--el3` | Inchangés en matière ; dans une feuille, passent en verre profondeur 3 |
| CTA flottant (« Démarrer ») | Dégradé de fond jusqu'au bas | Dégradé conservé (un rail de verre autour du bouton a été essayé : double contour, abandonné) ; bouton principal avec halo coloré et reflet |
| Pastilles de filtre (chips) | Aplat, actif `--ac` | Inchangé en matière ; actif avec liseré |
| Cartes et listes | Aplat | Matière ajustée (3.2). Aucun verre |
| Chronomètre et mode tapis | Plein écran | Chiffre héros en matière, commandes (pause, suivant, +/-) en verre profondeur 2, 52 px minimum |
| Toasts | Verre simple | Verre profondeur 2, entrée en `--ez-spring` depuis le bas |
| Alertes (customConfirm) | Style iOS | Verre profondeur 2, rayon 28 px, boutons pleine largeur |

## 6. Accessibilité

- Contraste texte ≥ 4,5:1 mesuré sur la pire combinaison : verre au dessus d'une carte claire en thème sombre, et verre au dessus d'un graphique coloré en thème clair. Le voile `--g-veil` est ajusté jusqu'à respecter le seuil.
- Liseré et reflets sont décoratifs : aucune information ne passe par eux.
- Anneau de focus conservé (2,5 px `--ac`), visible sur verre comme sur matière.
- Cibles 44 px minimum, zones d'appui étendues existantes conservées.

## 7. Performance

- Nombre de surfaces floutées simultanées ≤ 3 (barre du haut, barre d'onglets, feuille ou CTA).
- Aucun `backdrop-filter` sur un élément de liste ou une carte.
- Animations limitées à `transform` et `opacity`.
- Aucune animation continue hors chronomètre.

## 8. Mise en œuvre

- Une couche CSS ajoutée en fin de feuille (`/* DESIGN v2 */`), qui surcharge les jetons et les composants existants sans renommer de classe. [Inférence] Les indicateurs glissants demandent quelques lignes de script (position de la pastille active) : l'empreinte CSP du script sera recalculée.
- Réglage Profil > Affichage > « Transparence réduite » : nouveau champ persistant `S.prefs.verre` ('auto' par défaut), donc schéma 27 avec migration additive idempotente.
- Version 1.27.0, `APP_VERSION`, clé de cache du service worker et note de version synchronisées.
- Porte de pré-visuel : captures de 10 écrans (Aujourd'hui, Plan, Explorer, Progrès, Profil, séance en cours, feuille de saisie, chronomètre tapis, alerte, barre repliée) en sombre et clair, palette bleue, plus 2 captures orange et violet. Validation de Thomas avant toute intégration sur main.
- QA : `node --check` sur le script et sw.js, matrice Playwright 3 langues × 2 thèmes, zéro console.error et pageerror, régression des scripts QA existants.

## 9. Lot 2 : matière

Décidé par Thomas le 2026-12-10 (lot 2 avant mise en ligne). CSS seul, aucun changement de script ni de schéma.

| Élément | Après |
|---|---|
| Cartes, listes, tuiles | Léger relief : dégradé vertical de `--el1` éclairci de 4 % vers `--el1` sur 140 px (sombre), ombre double en clair |
| Carte héros « à suivre » | Dégradé de la palette, reflet radial en haut à droite, liseré, halo coloré, appui gelée |
| Carte plan de course | Lueur radiale de la palette en haut à droite |
| Chiffres héros (tuiles, totaux, calendrier, date du journal, cible du chrono) | OSO 800, 26 à 32 px, chiffres tabulaires |
| Tuiles d'icônes | Dégradé de la couleur de catégorie (26 % vers 11 %), liseré clair, rayons 10 à 24 px |
| Lignes de liste | 56 px minimum, appui teinté par la palette |
| Jours de la semaine | 34 px, jour fait en dégradé avec halo, jour courant avec anneau |
| Barres de progression | 10 px, dégradé, ombre interne |
| Champs | Rayon 12 px, halo de focus de 4 px teinté |
| Segment actif (sombre) | Teinté par la palette |

## 10. Couleurs : règle du nombre d'or

Source : reel Instagram de niki.aroca, « Golden color ratio » (lu sur images fixes extraites des enregistrements d'écran fournis par Thomas). Remplace les palettes de la v1.24 jugées incohérentes (audit : audit-couleurs.md).

| Couleur | Règle (TSL : teinte, saturation, luminosité HSB) | Sarcelle (défaut) |
|---|---|---|
| Main | H, 80 %, 70 % | #24B2A7 |
| Accent | H - 137,5° (angle d'or), 80 %, 95 % | #F2AA30 |
| Light | H, 31 % (80 % - 61,8 %), 81 % | #8FCFC9 |
| Dark | H, 80 %, 70 % x 0,382 | #0E4540 |

Rôles : main = boutons, onglet actif, carte héros ; light = accent de texte et d'icône en sombre ; dark = accent de texte en clair ; accent = records et mises en avant, une seule teinte chaude. Neutres de fond tirés de H à faible saturation, une seule famille par palette. Catégories : musculation main, course accent, ergomètres light, hybride accent désaturé. Zones d'effort fixes pour toutes les palettes (récupération bleu, Z2 vert, seuil jaune, effort rouge orangé), désaturées. Texte posé sur main : clair ou sombre selon le contraste calculé. Contrastes : texte 4,5:1, graphiques 3:1, ajustés automatiquement par luminosité (générateur palcss.py).

Palettes : Sarcelle 175°, Bleu 228°, Orange 20°, Violet 262°, Ardoise 200° (saturation 35 %). Migration du schéma 27 : toutes les installations repassent sur Sarcelle, Gris devient Ardoise.

## 11. Décisions ouvertes

1. Intensité du liseré : valeurs du tableau 3.1 ou valeurs de la source (plus marquées).
2. Feuilles en verre (proposé) ou en matière opaque (plus sobre, plus lisible).
3. Ajout du réglage « Transparence réduite » (proposé) ou respect seul de la préférence iOS.
