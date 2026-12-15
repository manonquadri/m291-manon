# Brief – Bookmatch

Brief de départ (semaine 6), écrit à partir du [pitch](pitch.pdf), de la [persona](persona.pdf) et du [user flow](user-flow.pdf). Il a servi à faire les wireframes et les 3 maquettes. Ce qui a changé ensuite, après le test, est expliqué dans [observation.md](observation.md).

## Le projet

- **Nom :** Bookmatch
- **En une phrase :** une app mobile qui recommande des livres qui existent, selon les critères que la personne choisit, comme le ferait une conseillère en librairie.
- **Support :** téléphone d'abord (390 px de large). Sur ordinateur, l'app garde la largeur d'un téléphone, centrée.

## Pour qui

- **Persona :** Élise, 24 ans, étudiante en dernière année de master de lettres modernes.
- **Quand :** le soir, dans son lit ou dans les transports, entre deux sessions de révision. Sessions courtes.
- **Objectif :** trouver vite un livre qui correspond à son humeur du moment, sans scroller des avis contradictoires.
- **Ce qui lui fait fermer l'app :** des best-sellers qu'elle connaît déjà, un formulaire trop long, devoir créer un compte avant de voir une suggestion.

## La tâche principale

Trouver un livre à lire selon ses envies du moment.

1. Elle ouvre l'app et arrive sur l'accueil.
2. Elle ouvre les critères depuis la barre de recherche.
3. Elle choisit ses critères (genre, longueur, ambiance…) et peut ajouter un critère libre en texte.
4. Elle appuie sur « Voir les résultats ».
5. Elle lit la liste des livres proposés, chacun avec une courte explication du « pourquoi ».
6. Elle ouvre la fiche d'un livre.

**Si rien ne correspond, l'écran dit :** « Aucun livre ne correspond exactement à ces critères. Essaie d'en retirer un ou deux. »

## Les écrans et leurs blocs

| Écran | Blocs, de haut en bas |
| --- | --- |
| 1. Accueil | Salutation et question (« Qu'est-ce qui te ferait envie ce soir ? ») · barre de recherche · titre « Pour ta soirée » et lien « Tout voir » · grille de 9 livres (couverture, titre, auteur·ice) · barre du bas |
| 2. Résultats | Bouton « Recommencer » · critères choisis en chips avec un × pour les retirer · titre « Voici N livres pour toi » · une carte par livre : couverture, titre, auteur·ice, genre, pages, bloc « Pourquoi ce livre ? » · barre du bas |
| 3. Fiche d'un livre | Bouton « Retour » · chips des critères · couverture · titre, auteur·ice, étiquettes (genre, pages, ambiance) · bouton « J'adore » (principal) · bouton « Déjà lu » (secondaire) · résumé « L'histoire » · « Pourquoi ce livre pour toi ? » avec les critères qui correspondent · barre du bas |

**Barre du bas (sur tous les écrans) :** Accueil, Coups de cœur, Déjà lus, Mon espace.

## Les données

Des fiches de livres : titre, auteur·ice, genre, nombre de pages, résumé court, ambiance (« mélancolique », « haletant », « feel-good »…), public, déjà lu ou non.

## Le ton

- On tutoie Élise (« Voici 3 livres pour toi »).
- Phrases courtes, chaleureuses, comme une libraire qui conseille.
- Chaque livre proposé dit **pourquoi** il est proposé.

## Les interdits

- Pas de création de compte ni de connexion avant de voir une suggestion.
- Pas plus de 3 écrans pour arriver à un livre.
- Pas de texte courant sous 16 px.
- Pas de contraste sous 4,5:1 pour le texte (WCAG AA).
- Pas d'information donnée par la couleur seule (un critère actif a aussi un ×, un état a aussi un texte).
- Pas d'icône sans nom : chaque bouton icône a un libellé, visible ou lu par le lecteur d'écran.
- Pas de liste de livres sans le « pourquoi ».
- Pas de pub, pas de pop-up, pas de note en étoiles d'inconnus.
- Pas de bibliothèque externe (pas de Bootstrap, pas de React) : HTML, CSS et JavaScript seulement.

## Ce qui sera réussi

Élise trouve un livre qui lui plaît en moins d'une minute, comprend pourquoi il lui est proposé, et peut le garder en favori.
