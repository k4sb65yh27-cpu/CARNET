# Carnet

Carnet d'entraînement complet sur téléphone : musculation, poids du corps, course, cardio hybride, haltérophilie et nutrition. Application web installable (PWA), hors ligne, sans compte : les données restent sur le téléphone.

<p>
<img src="docs/accueil.png" width="200" alt="Accueil">
<img src="docs/seance.png" width="200" alt="Séance guidée">
<img src="docs/exercice.png" width="200" alt="Exercice en 3D">
</p>

## Fonctions

**Accueil guidé par tes objectifs**
Tu choisis ce qui compte (muscle, poids du corps, course, condition physique, forme au quotidien, haltérophilie) et l'accueil affiche la prochaine séance de chaque objectif, la semaine en cours, la régularité et les records récents.

**Musculation**
- Programmes à suivre : séance du jour, progression d'une séance à l'autre, variantes 3 ou 4 jours.
- Séance guidée : dernière séance affichée série par série, charge conseillée, paliers d'échauffement, disques à charger, supersets, effort série par série, chrono de repos, records personnels détectés.
- Remplacement d'un exercice par un équivalent faisable avec ton matériel, pour la séance ou pour la suite du programme.
- Séance sur mesure composée selon ton temps, ton matériel, ton niveau et les muscles reposés.
- Carte musculaire : séries par muscle sur 7 ou 30 jours, récupération estimée.
- Modèles de séance, blocs de surcharge, séance libre, bibliothèque d'exercices.
- Mouvements en 3D dans la fiche des exercices : lecture, ralenti, vue de dos, muscles sollicités en couleur, erreurs à éviter. Un pictogramme remplace la 3D quand le mouvement n'est pas disponible.

**Poids du corps**
Progressions par niveaux pour chaque mouvement (tirage, poussée, dips, jambes, gainage), phases avec critères de passage, circuits lancés seuls avec chrono de maintien.

**Course et cardio**
- Plans de course 5 km, 10 km, semi et marathon : plan daté, allures calculées depuis la VMA ou le temps visé, semaines allégées, affûtage.
- Temps estimés sur 5 km, 10 km, semi et marathon, records et kilométrage.
- Course saisie en une ligne (`20' @6'30 + 8x400m @4'15 r 1' + 10'`), découpée en blocs modifiables.
- Chrono guidé par étapes, catalogue de séances (VO2 max, seuil, ergomètres, workouts au chrono, routine réveil).
- Montre et tapis : export d'une séance en fichier .FIT pour montre Garmin, fiche d'étapes à recopier sur Apple Watch, mode tapis avec vitesses au dixième de km/h et pente conseillée.

**Forme et corps**
Forme du jour en une question, charge des 7 derniers jours comparée à l'habitude, allègement proposé quand la forme est basse. Poids avec tendance, mensurations, objectif.

**Haltérophilie**
RM1 par mouvement, séances par blocs en pourcentage, programmes intégrés, partage de séances du club par fichier ou lien.

**Nutrition**
- Cible calorique et macros calculées depuis le profil (Mifflin-St Jeor, Katch-McArdle) et l'objectif : maintien, perte de gras, prise de muscle.
- Journée type, assiette, menus types avec le plus proche de ta cible, repas à l'extérieur, repères et questions fréquentes.
- Liste de courses : nombre de jours par menu, quantités additionnées et rangées par rayon, partage ou copie.

**Historique**
Séances, volume, distance, tendances sur 12 semaines, régularité, records.

<p>
<img src="docs/plan-course.png" width="200" alt="Plan de course">
<img src="docs/effort.png" width="200" alt="Phase d'effort">
<img src="docs/nutrition.png" width="200" alt="Nutrition">
</p>

## Programmes

Deux programmes sont intégrés et écrits pour Carnet : **Muscle · Bases solides** (corps entier 3 séances ou haut et bas 4 séances, avec sa nutrition complète) et **Poids du corps · Progressions** (niveaux par mouvement, trois phases, circuits).

D'autres programmes, d'un coach, d'un auteur ou d'un club, s'importent en fichier JSON (`carnet-programme/1`). Ils restent sur le téléphone, ne sont jamais publiés avec l'application et s'ajoutent aux programmes existants sans les remplacer.

## Langues

Français et anglais, au choix dans Réglages > Affichage ou au premier démarrage. Les données restent les mêmes ; la traduction se fait à l'affichage, depuis un dictionnaire embarqué (`#i18n-en` dans `index.html`). Un programme importé garde la langue de son fichier.

## Installer

Ouvre le site de l'application sur ton téléphone :
- **iPhone** : Safari, bouton Partager, « Sur l'écran d'accueil ».
- **Android** : Chrome, menu, « Installer l'application ».

L'application fonctionne ensuite hors ligne. Les notes de chaque version sont consultables dans Catalogue > Réglages > Notes de version. Les mouvements 3D consultés restent disponibles hors ligne ; un bouton de Réglages les télécharge tous.

## Données

Tout est stocké localement sur l'appareil (localStorage, et IndexedDB pour les sauvegardes automatiques). Import des historiques Hevy et Strong en CSV, export CSV et sauvegarde complète, image de séance à partager. Aucun compte, aucun serveur, aucun envoi de données. Exporte régulièrement une sauvegarde depuis Réglages : supprimer l'application efface ses données.

## Technique

- Application en un seul fichier `index.html` (HTML, CSS et JavaScript sans dépendance), service worker `sw.js` pour le hors ligne, `manifest.webmanifest`.
- Mouvements 3D dans `ex/` : fichiers binaires et vignettes chargés à la demande, affichés par un moteur WebGL2 écrit pour l'application.
- Politique de sécurité du contenu (CSP) stricte : script autorisé par son empreinte, aucune ressource externe.
- Hébergement statique (GitHub Pages).

## Droits

Tous droits réservés. Le code est consultable mais aucune licence d'utilisation, de copie ou de redistribution n'est accordée. Exceptions : les fichiers de `ex/` et la police Jost, sous leurs licences d'origine (voir `LICENCES.txt`).
