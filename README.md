# Bookmatch

Bookmatch aide Élise, étudiante qui lit le soir entre deux révisions, à trouver vite un livre qui correspond à son envie du moment, avec pour chaque livre une explication du « pourquoi ».

Site : ADRESSE-DU-SITE

Dossier design (note 1) : [design/](design/) · [persona](design/persona.pdf) · [user flow](design/user-flow.pdf) · [brief](design/brief.md) · [maquette finale](design/maquette-finale.html) · [choix de la maquette](design/choix.md) · [contrastes](design/contrastes.md) · [observation](design/observation.md)

## Ce que fait l'app

L'app reprend les trois écrans de la maquette (piste B).

- **Accueil** : « Bonsoir ! » et la barre de recherche. Un clic ouvre un panneau de **choix à cocher**. Chaque case cochée resserre tout de suite les cartes de l'accueil, et le bouton dit combien de livres correspondent.
- **Résultats** (« Voir les livres » ou « Tout voir ») : les critères cochés en chips avec un × pour les retirer, et une chip « + Critères » pour rouvrir le panneau. Chaque carte explique « Pourquoi ce livre ? ». Le bouton ↺ efface tout.
- **Fiche** d'un livre : étiquettes, « J'adore », « Déjà lu », l'histoire, « Pourquoi ce livre pour toi ? » avec les critères cochés, et le formulaire « Ton avis ».
- **Barre du bas** : Accueil, Coups de cœur, Déjà lus et Mon espace (la liste de mes avis).
- **Les critères** : genre, longueur, ambiance, thèmes, public, format (one shot ou saga), époque, origine de l'auteur·ice, « Jamais lu » et « Adapté en film ou série ».
- **Comment le filtre décide** : dans un même groupe, un seul choix suffit (roman *ou* policier, amour *ou* amitié) ; entre les groupes, il faut tout (genre *et* longueur *et* ambiance).
- **Les données** : 77 vrais livres dans `data.json`, chargé avec `fetch("data.json")`. La liste a été préparée dans un tableau, puis convertie.

### Formulaire : ton avis sur un livre

Le formulaire est sur la fiche de chaque livre. Il a deux champs : `note` (1 à 5 étoiles) et `commentaire`. Deux règles : une note doit être choisie, et le commentaire doit faire au moins 10 caractères. Les erreurs s'affichent dans `#erreurs`, sans `alert`, et `preventDefault` empêche la page de se recharger à l'envoi.

### Ce qui est sauvegardé, et où

- **Les livres** sont dans `data.json`. Ce fichier est seulement lu, ce n'est pas une base de données.
- **Les avis, les coups de cœur et les « Déjà lu »** sont sauvegardés dans le navigateur avec `localStorage`. Ils restent quand on ferme et rouvre la page, mais seulement sur cet appareil et dans ce navigateur : il n'y a pas de serveur ni de compte.

## Écarts avec la maquette

- **Recherche** : sur la maquette, la barre de recherche attend du texte libre. Dans le site, elle ouvre un panneau de cases à cocher. Taper le bon mot était difficile, et Élise veut aller vite (fait n° 1 de la persona).
- **Chips des résultats** : la maquette ne montre que les critères choisis. Le site ajoute une chip « + Critères » pour en ajouter sans revenir à l'accueil.
- **Barre du bas** : sur la maquette, les icônes n'ont pas de destination définie. Dans le site, elles mènent à Accueil, Coups de cœur, Déjà lus et Mon espace. Accueil est placé à gauche, en premier.
- **Fiche** : le site ajoute le formulaire « Ton avis » sous « L'histoire ». Les étiquettes sont genre, pages, ambiance et public, parce que les données n'ont pas d'étiquette « Dépaysant ».
- **« Pourquoi ce livre ? »** sur les cartes : il affiche le résumé du livre, car `data.json` n'a pas de phrase d'explication par livre. Les critères cochés sont listés dans la fiche.
- **Couvertures** : la maquette montre des couvertures dessinées. Le site affiche les vraies couvertures, et garde la couverture dessinée quand une image manque.
- **Étoiles de l'avis** : la note choisie s'affiche en étoiles pleines, le reste en étoiles creuses, pour que la note ne passe pas par la couleur seule.
- **Accueil** : « Bonsoir ! » devient « Bonjour ! » pendant la journée.
- **Texte** : le texte courant fait 16 px, un peu plus grand que sur la maquette, pour être lisible le soir sur téléphone.
- **Grand écran** : l'app garde la largeur d'un téléphone (430 px), centrée sur un fond lilas.

## Ce que j'ai ajouté

1. **« Pourquoi ce livre pour toi ? » avec les critères cochés.** Sur la fiche, une liste coche les critères choisis que le livre respecte (« Une romantasy · Parle d'amour · Une saga »). *Pourquoi pour Élise :* elle fait confiance à une recommandation seulement si elle explique pourquoi le livre lui correspond (fait n° 3 de la persona). Sur la maquette, la liste était fixe ; dans le site, elle se construit avec les critères vraiment cochés. *Où le voir :* ouvrir la fiche d'un livre, sous « L'histoire ».
2. **Le critère « Jamais lu » et le bouton « Déjà lu » sauvegardé.** *Pourquoi pour Élise :* elle a une bibliothèque mentale de livres déjà lus qu'elle ne veut pas revoir (fait n° 2). *Où le voir :* la case « Jamais lu » dans le panneau des critères (groupe « En plus »), et le bouton « Déjà lu » sur la fiche.
3. **Mes avis, sauvegardés dans le navigateur.** Une note en étoiles et un commentaire sur chaque livre, retrouvés dans « Mon espace ». *Pourquoi pour Élise :* elle se souvient de ce qu'elle a pensé d'un livre sans avoir à créer de compte, ce qui la ferait fermer l'onglet. *Où le voir :* la fiche d'un livre, puis l'onglet « Mon espace ».
4. **77 vrais livres et des critères en plus** (époque, origine de l'auteur·ice dont des auteurs suisses, format one shot ou saga, adapté en film ou série). *Pourquoi pour Élise :* étudiante en lettres, elle veut des résultats qui ne soient pas que des best-sellers qu'elle connaît déjà. *Où le voir :* le panneau des critères.

**Alternatives écartées**
- **La recherche en texte libre** (étape 3 de mon user flow) : je l'ai remplacée par des cases à cocher. Il fallait taper exactement le bon mot, alors qu'Élise veut un résultat rapide.
- **« Créer un compte »** pour garder les coups de cœur : écarté, parce qu'Élise ferme l'onglet quand une app lui demande un compte (persona) et qu'un vrai compte demande un serveur. J'ai gardé les données dans le navigateur.
- **Le formulaire « Proposer un livre »** : remplacé par l'avis, plus utile pour Élise.

## Micro-interactions

- **Les boutons** changent de couleur en douceur, avec un halo pêche clair au survol. Il dit : « ceci se clique, je t'ai entendue ».
- **Les cartes de livres** apparaissent en fondu, au chargement et à chaque case cochée. Il dit : « la liste a changé ».
- **Les erreurs du formulaire** apparaissent en fondu. Il dit : « regarde ici : il y a quelque chose à corriger ».
- **Les onglets de la barre du bas** s'éclairent au survol. Il dit : « ceci t'emmène ailleurs ».

Les mouvements sont coupés quand l'appareil demande moins d'animations (`prefers-reduced-motion`).

## Sources des icônes

| Icône ou image | Source | Licence |
| --- | --- | --- |
| `icones/loupe.svg`, `icones/fleche.svg`, `icones/coche.svg` | Dessinées pour Bookmatch en code SVG, avec l'aide de Claude (IA) | Création pour ce projet, libre d'utilisation ici |
| Icônes de la barre du bas, du bouton retour, de ↺, du cœur et du livre (SVG dans `index.html`) | Dessinées pour Bookmatch en code SVG, avec l'aide de Claude (IA) | Création pour ce projet, libre d'utilisation ici |
| Couvertures dessinées en CSS (formes de la maquette) | Créées pour Bookmatch | Création pour ce projet |
| 72 couvertures de livres | [Open Library](https://openlibrary.org), affichées depuis leur site avec le [Covers API](https://openlibrary.org/dev/docs/api/covers) | Mises à disposition par Open Library, avec crédit sur la page ; couvertures © leurs éditeurs |
| 5 couvertures dans `images/couvertures/` | Sites des éditeurs et des librairies : *Fou de la reine* (Albin Michel / Nox), *Campus Drivers* (Hugo Roman), *Insomnia* (Hugo Roman), *Altitude* (éditeur d'Ema Dinkel), *Ce royaume tissé* (De Saxus) | © les éditeurs, utilisées pour présenter le livre dans un projet scolaire non commercial |
| Polices Fraunces et Nunito Sans | [Google Fonts](https://fonts.google.com) | SIL Open Font License 1.1 |

## Journal IA

**1. Créer la liste de vrais livres**
- **Prompt :** « J'aimerais ajouter des critères en plus ainsi que mettre des livres qui existent vraiment. »
- **Ce que l'IA a fait :** elle a proposé 60 livres dans un tableau partagé, avec les critères époque, thèmes, origine et adapté.
- **Ce que j'ai corrigé à la main :** dans le tableau, j'ai ajouté la colonne « format » (one shot ou saga), le genre « romantasy » et mes propres livres, et j'ai retiré un livre que je ne voulais pas.
- **Où le voir dans le code :** `data.json`, les étiquettes `format` et `genre: "romantasy"` ; `app.js`, `choix.format`.

**2. Ajouter les couvertures**
- **Prompt :** « Le prof aimerait que je mette les couvertures, mais je n'ai pas appris à faire un ISBN. »
- **Ce que l'IA a fait :** elle a créé une page-outil (`outils/couvertures.html`) qui cherche chaque livre sur Open Library par titre et auteur.
- **Ce que j'ai corrigé à la main :** j'ai vérifié chaque couverture une par une dans l'outil, et j'ai fourni moi-même les couvertures françaises des livres introuvables.
- **Où le voir dans le code :** `data.json`, l'étiquette `couverture` ; le dossier `images/couvertures/`.

**3. Reproduire la maquette**
- **Prompt :** « Fais que ça ressemble vraiment à 100 % » (avec la capture de ma maquette B).
- **Ce que l'IA a fait :** elle a recodé les trois écrans, avec une recherche en texte libre qui transforme des mots en critères.
- **Ce que j'ai décidé moi-même :** remplacer le texte libre par des cases à cocher, plus rapides pour Élise, et mettre Accueil à gauche dans la barre du bas.
- **Où le voir dans le code :** `index.html`, le bouton `#ouvrir-choix` et le panneau `#panneau-choix` ; `app.js`, la fonction `remplirPanneau()`.

**4. Remplacer le formulaire**
- **Prompt :** « La page proposer un livre n'est pas super, ne serait-ce pas plus simple de créer un compte ? »
- **Ce que l'IA a fait :** elle a expliqué qu'un vrai compte demande un serveur, et a proposé un profil local, l'ancien formulaire ou un avis sur un livre.
- **Ce que j'ai décidé moi-même :** l'avis sur un livre.
- **Où le voir dans le code :** `index.html`, le formulaire `#avis` ; `app.js`, l'écouteur `submit` de `formulaire`.

## État du projet

*Mis à jour le 22 décembre 2026.*

- **Fait :** les trois écrans de la maquette, 77 livres chargés par `fetch`, le filtre à cases à cocher avec son message « aucun livre », le formulaire d'avis avec deux règles et `#erreurs`, la sauvegarde dans le navigateur, les couvertures, quatre micro-interactions, l'affichage à 390 px, les icônes SVG, le dossier [design/](design/) de la note 1, `UX.md` et le plan de test dans `TESTS.md` (joué en local, 6 cas réussis).
- **En cours :** publication de la dernière version sur mediamatique.ch, puis test croisé sur le site en ligne.
- **À faire :** les deux corrections tirées du test croisé (un commit chacune), rejouer le plan de test sur le site en ligne, et la release à la dernière séance.

## À propos

Manon Quadri, médiamaticienne en 3e année. GitHub : manonquadri.
