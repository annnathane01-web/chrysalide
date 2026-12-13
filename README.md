# Chrysalide — mon bilan et ma vision

Un carnet de bord pour faire le bilan de son année, donner un sens à la suivante, puis la suivre semaine après semaine, année après année. Chaque personne l'installe sur son téléphone et le personnalise : son prénom, ses habitudes, son mot de l'année, sa phrase d'accroche. L'application fonctionne entièrement hors ligne, et aucune donnée ne quitte le téléphone sauf quand on exporte ou qu'on sauvegarde.

## Contenu du dossier

```
index.html             l'application (HTML, CSS et JavaScript, tout est dedans)
manifest.webmanifest   nom, couleurs et icônes de l'application installée
sw.js                  service worker : met l'application en cache pour le hors ligne
icons/                 icônes 192, 512, maskable 512, favicon et icône Apple (la chrysalide dorée), et chrysalide.jpg pour l'écran de bienvenue
lib/                   lecteurs PDF (pdf.js) et Word (mammoth) pour importer un bilan, hors ligne
README.md              ce fichier
```

Il n'y a rien à compiler : on dépose le dossier tel quel. Tous les chemins sont relatifs, l'application marche donc à la racine d'un site comme dans un sous-dossier.

---

## Premier lancement

1. Écran de bienvenue : **Commencer**, ou **J'ai une sauvegarde** pour retrouver ses données (par exemple en changeant de téléphone).
2. **Mes réglages** : prénom, année, habitudes à suivre (suggestions ou les siennes, jusqu'à 6), compteur, épargne et devise, note suivie. Tout reste modifiable dans *Mon cap › Mes réglages*.
3. **Par où commencer ?** Faire son bilan maintenant, ou commencer tout de suite son suivi.

## Les onglets

Ils suivent l'ordre du parcours : **Bilan** (relire l'année passée), **Mon cap** (le sens de l'année), **Actions** (le plan), **Semaine** (le suivi au quotidien), **Journal** (les moments et les émotions), **Année** (le point d'étape). Tant qu'aucun bilan n'est fait, l'appli s'ouvre sur le Bilan ; ensuite, sur la Semaine.

## L'onglet Bilan

- **Faire mon bilan** : 7 plans de vie, ses émotions, ce qu'on dépose, puis son mot de l'année, sa phrase d'accroche, sa résolution, sa mission, ses valeurs, sa vision, ses objectifs et son plan d'action.
- **Ma synthèse en cours** se remplit au fil des réponses : nombre de réponses par plan, émotions qui reviennent le plus, ce qu'on dépose, et ce qui revient d'un plan à l'autre (une piste pour le fil rouge). Elle est visible en bas de chaque étape et sur l'accueil du bilan.
- **Reporter dans mon année** : on coche ce qu'on reprend, et le mot, la phrase d'accroche, le cap et les actions remplissent l'année.
- **J'ai déjà fait mon bilan** : importer un PDF, un Word (.docx) ou un texte. L'appli le garde et repère les rubriques (« Mot de l'année », « Phrase d'accroche », « Résolution », « Mission », « Vision », « Valeurs », « Fil rouge », « Objectifs », « Plan d'action » avec T1 à T4 et « premier pas : … »). Les anciens .doc et les PDF scannés ne peuvent pas être lus.
- **Relire mon bilan** : l'onglet s'ouvre directement sur le bilan, avec ce qu'on en a retenu pour l'année et le texte importé. Bouton *Copier* pour l'envoyer ailleurs.

## Les petits plus

- **La communauté Chrysalide** (Mon cap) : une carte avec un bouton par lien (inscription, WhatsApp, Facebook, Instagram, TikTok, YouTube). Pour les activer, coller chaque lien dans `index.html`, dans le bloc `const COMMU = { … }` (entre les apostrophes), puis incrémenter la version de `sw.js`. Un lien vide garde son bouton caché ; sans aucun lien, la carte reste cachée.
- **Mon vision board animé** (Mon cap › Mon vision board) : on ajoute une légende et un domaine à chaque image, un titre et une chanson de sa bande-son. Les images s’animent en plein écran, puis se rassemblent en collage avec sa phrase. On le garde en **PDF** (à imprimer) ou en **vidéo** avec la musique (MP4 ou WebM selon le téléphone ; la vidéo se fabrique pendant qu’elle joue, environ 30 secondes).
- **Dicter au lieu d’écrire** : dans chaque grande zone d’écriture (journal, bulle, victoires, lettre, bilan…), un bouton doré « Dicter » apparaît. On parle, le texte s’écrit. Dire « virgule », « point d’interrogation » ou « à la ligne » ajoute la ponctuation. La dictée a besoin d’internet ; sans réseau, le micro du clavier du téléphone fonctionne aussi.
- **Mon bocal à victoires** (Semaine, accueil du jour, et Année) : chaque jour, on glisse une petite victoire dans un bocal qui se remplit d’étoiles. On le secoue (ou on secoue le téléphone) pour qu’une ancienne victoire ressorte.
- **Jour difficile** (Semaine, accueil du jour) : un moment doux en 5 étapes : une respiration guidée, son image qui inspire et sa phrase, une de ses victoires, puis le choix d’écouter sa musique, d’écrire, d’écrire à son binôme ou d’ouvrir le bocal.
- **Mes grands rêves** (Mon cap) : un rêve, une date, une image (du vision board ou du téléphone) et des étapes datées. Un compte à rebours et une barre montrent le chemin, et une fête quand tout est fait.
- **Le livre de mon année** (Année) : la couverture avec son image, son mot et sa phrase, son cap, l’année en chiffres, ses victoires, ses moments avec photos, ses rêves, ses défis, ses saisons, son bilan et sa lettre. Le bouton PDF permet de l’enregistrer ou de l’imprimer.
- **Ma métamorphose** (Semaine) : l’œuf, la chenille, la chrysalide, l’éclosion puis le papillon, au fil des semaines remplies (étapes à 1, 13, 26 et 40 semaines). Un jardin de papillons se remplit : une semaine à 50 % ou plus = un papillon.
- **La carte du jour** (accueil du jour) : on la retourne chaque matin. Elle donne une affirmation, parfois tirée de son mot, de ses valeurs ou de sa phrase, et une mini-action.
- **Les défis** (Semaine) : une bibliothèque de 26 défis de 7 à 30 jours, rangés par domaine de vie (Moi et mes rêves, Santé, Vie affective, Famille, Vie sociale, Travail et projets, Foi et spiritualité, Argent), avec une flamme de série et un badge « Défi relevé ». « Créer mon propre défi » permet d'inventer le sien (nom, geste du jour, 7 à 30 jours, domaine).
- **Mon année en défis** (Semaine) : un parcours de 52 semaines, un thème par mois (Mon cap, Amour de soi, Mon corps, Mes émotions, Mon argent, Mes relations, Repos et joie, Ma famille, Mon travail et mes projets, Ma foi et mon intériorité, Gratitude, Bilan et célébration) et un défi de 7 jours par semaine. Une semaine est réussie à 5 jours sur 7. « Voir mon année » montre tout le parcours. Il se combine avec un défi de la bibliothèque.
- **Les rendez-vous de saison** : aux semaines 13, 26, 39 et 50, une bannière propose 10 minutes pour relire sa vision, se noter, refaire sa roue de vie et ajuster son cap. On les retrouve dans Année.
- **Partager en image** : sa victoire de la semaine (Semaine) ou son mot (Mon cap), au format story, avec son image ou en couleur.
- **Mon binôme** (Semaine) : on envoie le résumé de sa semaine à une personne de confiance, par WhatsApp ou par partage. Son prénom et son numéro restent sur le téléphone.
- **Mon ambiance en un geste** : le bouton palette, en haut à droite à côté du bouton image, ouvre les 4 ambiances de couleurs (Prune et or, Émeraude, Nuit étoilée, Terracotta). L’appli change tout de suite. Elles sont aussi dans Mon cap, Mes réglages.
- **Mon image qui m’inspire** : une image à soi (photo, femme inspirante, paysage) qui s’affiche en haut de l’appli. L’appli la propose au premier lancement. On la change en touchant le petit bouton image en haut à droite, ou dans Mon cap. Le vision board reste à part, dans Mon cap.
- **Ma bulle d’écriture** (Journal) : un écran plein écran sans distraction. On choisit une durée (5 à 20 min ou libre), une liste de musique et une question pour s’inspirer. Le brouillon est gardé automatiquement, et le texte va dans le journal avec la chanson écoutée.
- **La chanson d’un moment** : dans un moment du journal, on note sa chanson (un son de la bande-son peut se rejouer d’un geste).
- **Mon hymne de l’année** (Année) : la chanson qui porte l’année. Elle joue quand on ouvre l’année en story.
- **Minuterie** (Ma bande-son) : la musique baisse doucement puis s’arrête après 15, 30 ou 60 minutes.
- **Ma bande-son** : le bouton doré avec une note de musique, en bas à droite. Trois listes (Me motiver, Pour écrire, Mes émotions). On ajoute des sons depuis le téléphone ou on s’enregistre au micro. Un mini-lecteur continue de jouer pendant qu’on écrit. En le touchant, on ouvre l’écran « En écoute » en plein écran : la chrysalide tourne, des rayons dorés dansent au rythme du son, la phrase d’accroche s’affiche, et on peut avancer dans le morceau, le répéter ou changer de morceau. Dans le Journal, « En musique » lance la liste Pour écrire. Les sons restent sur le téléphone et ne vont pas dans la sauvegarde.

- **Accueil du jour** en haut de la Semaine : salutation, phrase du jour, intention du jour.
- **Célébrations** quand une semaine est complète, une action faite ou le bilan terminé, et **8 badges** dans l'onglet Année.
- **Mon année en story** (onglet Année) : une rétrospective animée en plein écran.
- **Fond d'écran** (Mon cap › Mon vision board) : une image pour le téléphone avec le mot, la phrase et les valeurs.
- **Rituel de fin de semaine** (Semaine) : respiration, habitudes, humeur, victoire, ce que je retiens, intention pour la semaine suivante.
- **Lettre à moi-même** (Mon cap) : une lettre scellée qui s'ouvre à la date choisie.
- **Bilan immersif** : respiration d'ouverture et un écran d'entrée pour chacun des 7 plans.
- **Ambiances** (Mon cap › Mes réglages) : Prune et or, Émeraude, Nuit étoilée, Terracotta, en clair et en sombre.

## Le mot et la phrase d'accroche

Ils sont propres à chaque personne et à chaque année. Ils s'affichent en haut de l'application et se modifient dans *Mon cap › Modifier*, ou viennent du bilan.

## Au fil des années

- Le bouton de l'année, en haut à gauche (« 2027 · Chrysalide »), ouvre **Mes années** : on passe d'une année à l'autre, et on commence l'année suivante.
- En commençant une nouvelle année, on peut reprendre son cap pour le modifier, et reporter les actions non terminées. Les réglages (habitudes, compteur, épargne) sont repris.
- Quand une nouvelle année commence sur le calendrier, un bandeau propose de l'ouvrir.
- Le journal est commun à toutes les années. Les semaines, les actions, la roue de vie, le cap, le vision board et le bilan sont rangés par année.
- La semaine 1 d'une année est celle (du lundi au dimanche) qui contient le 4 janvier.

## (a) Mise en ligne sur Netlify (glisser-déposer)

1. Aller sur https://app.netlify.com/drop (créer un compte gratuit si besoin).
2. Glisser le **dossier entier** `eveil2027` (pas seulement index.html) dans la zone « Drag and drop your site output folder here ».
3. Attendre quelques secondes : Netlify donne une adresse du type `https://nom-au-hasard.netlify.app`.
4. Facultatif : dans *Site configuration › Change site name*, choisir un nom plus simple, par exemple `eveil2027-anny`.

Pour publier une nouvelle version plus tard : *Deploys › Drag and drop* et redéposer le dossier (voir la partie (d) avant).

## (b) Mise en ligne sur GitHub Pages

1. Sur https://github.com, créer un nouveau dépôt (par exemple `eveil2027`). Il peut être public ou privé (privé demande un compte payant pour Pages).
2. Dans le dépôt : *Add file › Upload files*, puis glisser **le contenu** du dossier (index.html, manifest.webmanifest, sw.js et le dossier icons). Valider avec *Commit changes*.
3. Aller dans *Settings › Pages*. Dans *Build and deployment*, choisir *Source : Deploy from a branch*, branche `main`, dossier `/ (root)`, puis *Save*.
4. Après une ou deux minutes, l'adresse s'affiche en haut de la page : `https://votre-nom.github.io/eveil2027/`.

## (c) Installation sur Android

1. Ouvrir le lien (Netlify ou GitHub Pages) dans **Chrome**, avec du réseau.
2. Laisser la page se charger complètement une fois : l'application et ses polices se mettent en cache.
3. Toucher le menu **⋮** en haut à droite, puis **« Installer l'application »** (ou « Ajouter à l'écran d'accueil »).
4. Confirmer. L'icône apparaît (nom : « Chrysalide ») sur l'écran d'accueil.
5. À partir de là, l'application s'ouvre et fonctionne sans réseau, même en mode avion.

Conseils :
- Les données sont rangées dans le stockage de Chrome sur ce téléphone. Ne pas utiliser « Effacer les données » de Chrome pour ce site, et ne pas désinstaller l'application sans avoir fait une sauvegarde.
- Faire une sauvegarde régulièrement (onglet *Mon cap › Exports et sauvegarde › Sauvegarder*, en cochant « inclure les photos » de temps en temps) et la mettre dans Google Drive ou l'envoyer sur WhatsApp. L'application rappelle discrètement de le faire après 30 jours.
- Pour tout effacer et repartir de zéro : *Mon cap › Tout effacer* (avec confirmation).
- Pour changer de téléphone : sauvegarder avec les photos, installer l'application sur le nouveau téléphone, puis *Restaurer*.

## (d) Mettre à jour l'application sans perdre les données

Les données (semaines, journal, photos, actions, notes) sont dans IndexedDB, sur le téléphone. Elles ne sont **pas** dans les fichiers du site : remplacer les fichiers ne les efface pas.

1. Modifier les fichiers voulus (par exemple index.html).
2. Ouvrir `sw.js` et **incrémenter la version** à la ligne :
   ```js
   const VERSION = 'v32';
   ```
   par exemple `'v33'`, puis `'v34'` à la mise à jour suivante. Sans ce changement, les téléphones garderaient l'ancienne version en cache.
3. Republier le dossier (Netlify : redéposer le dossier ; GitHub : *Upload files* et remplacer les fichiers).
4. Sur le téléphone, ouvrir l'application avec du réseau, puis la fermer complètement et la rouvrir : la nouvelle version s'affiche. Les données sont intactes.

Par prudence, faire une sauvegarde avant une grosse mise à jour.

---

## Ce qui a été testé

Tests faits dans Chrome en émulation Pixel 7, en mode clair et en mode sombre :
- premier lancement : bienvenue, réglages, bilan guidé avec synthèse qui se remplit au fil des réponses, report du mot, de la phrase d'accroche et des actions dans l'année ;
- restauration d'un fichier personnel : mot, phrase d'accroche, habitudes et actions retrouvés ; bilan importé relisible après relance ;
- cases d'habitudes, méditation, épargne (affichée « 15 000 FCFA »), score dans l'anneau (5 points sur 7 = 71 %) ;
- ajout d'un moment avec une photo de 4000 × 3000 px : stockée en JPEG 1280 × 960 (environ 20 Ko) ; filtres, photo en grand, modification et suppression avec confirmation dans l'appli ;
- mode hors ligne : l'application se rouvre en moins de 100 ms sans réseau, avec les données, la photo et les polices ;
- export CSV : UTF-8 avec BOM, séparateur point-virgule, 4 sections, dates JJ/MM/AAAA ;
- synthèse par période et copie dans le presse-papiers ;
- sauvegarde JSON avec photos, puis restauration avec aperçu et confirmation ;
- reprise automatique des données des versions précédentes ;
- passage à 2028 : bandeau, report des actions non terminées, retour à 2027 sans perte ;
- import d'un bilan en PDF, en Word et en texte, au format « Chrysalide » et dans un format libre (titres et listes).

À vérifier sur votre téléphone : le partage vers WhatsApp (dépend d'Android) et l'ouverture du CSV dans Excel.
