# UX

## 1. Pour qui, pour quoi

- **Persona :** Élise, 24 ans, étudiante en master de lettres, qui cherche sa prochaine lecture le soir sur son téléphone ; aujourd'hui elle perd du temps à scroller des avis contradictoires et tombe sur des best-sellers qu'elle connaît déjà · [persona](design/persona.pdf)
- **Tâche principale :** « Trouver un livre à lire selon mes envies du moment. » · [user flow](design/user-flow.pdf)
- **Ce que le site lui apporte :** en quelques cases cochées, une liste de vrais livres qui lui correspondent, chacun avec son « pourquoi », sans compte à créer.

## 2. Du brief au site

| Écran du brief | Ce que le site fait | Écart avec le brief ? | Où le voir |
| --- | --- | --- | --- |
| Accueil : « Trouver un livre » | « Bonsoir ! », une barre de recherche et 9 livres « Pour ta soirée » | Le bouton « Trouver un livre » est devenu la barre de recherche de la maquette B, qui ouvre les critères | La page d'accueil, en haut |
| Choix des critères (à choix + critère libre en texte) | Un panneau de cases à cocher : genre, longueur, ambiance, thèmes, public, format, époque, origine, « Jamais lu », « Adapté » ; le bouton dit combien de livres correspondent | Le critère libre en texte est retiré : taper le bon mot était difficile, et les cases sont plus rapides pour Élise | Clic sur la barre de recherche de l'accueil |
| Résultats avec le « pourquoi » | « Voici 5 livres pour toi », les critères en chips retirables, et une carte par livre avec « Pourquoi ce livre ? » ; le message d'échec du user flow quand rien ne correspond | Aucune | Le bouton « Voir les livres » du panneau |
| Fiche complète d'un livre | Couverture, étiquettes, « J'adore », « Déjà lu », l'histoire, « Pourquoi ce livre pour toi ? » avec les critères cochés, et « Ton avis » | Ajout du formulaire d'avis, sauvegardé dans le navigateur | Clic sur une carte de livre |

Liens utiles : [brief](design/brief.md) · [wireframes](design/README.md) · [maquette B choisie](design/maquettes/piste-B-chaleureuse.png) · [choix de la maquette](design/choix.md) · [maquette finale](design/maquette-finale.html)

## 3. Les cinq critères

| Critère | Ma preuve | Où l'ouvrir |
| --- | --- | --- |
| Lisibilité | Texte courant en **16 px** (police Nunito Sans) : `body`, le résumé de la fiche, les blocs « Pourquoi ce livre ? » et le formulaire. L'app garde la largeur d'un téléphone (430 px), donc les lignes restent courtes (environ 45 caractères). | F12, sélectionner un paragraphe de la fiche, onglet « Calculé », `font-size` ; `style.css`, `--text-md` |
| Navigation | L'onglet actif de la barre du bas est une pilule pêche avec son nom (« Accueil », « Mon espace ») ; les critères en cours restent visibles en chips en haut des résultats ; la fiche a un bouton ← « Retour » qui ramène à l'écran d'avant | La barre du bas ; une fiche, en haut à gauche |
| Retour visuel | Clic : les boutons changent de couleur avec un halo (« Il dit : ceci se clique ») ; erreur : les messages apparaissent en fondu dans `#erreurs` ; chargement : « Chargement des livres… » ; aucun résultat : « Aucun livre ne correspond exactement à ces critères » ; avis enregistré : « Merci ! Ton avis est enregistré » | La fiche, « Enregistrer mon avis » sans rien remplir ; README, partie « Micro-interactions » |
| Cohérence | Un seul bouton principal bleu nuit en pilule (« Voir les livres », « Enregistrer mon avis », « J'adore ») ; tous les titres en Fraunces ; les mêmes cartes blanches à contour bleu nuit sur l'accueil, les résultats, les coups de cœur et « Mon espace » | Accueil et Résultats côte à côte |
| Accessibilité visuelle | Contrastes mesurés (formule WCAG, comme WebAIM) : texte bleu nuit `#1d1b34` sur blanc **16,7:1** ; texte gris `#5e5b73` sur blanc **6,5:1** ; bleu nuit sur pêche clair `#fde6d2` **13,8:1** ; bleu nuit sur pêche `#f7b587` (onglet actif) **9,5:1** ; lilas `#d9d6ea` sur bleu nuit (en-tête) **11,7:1** ; erreurs `#b42318` sur blanc **6,6:1**. Rien par la couleur seule : la note s'affiche en étoiles **pleines** ou **creuses**, un critère choisi porte un **×**, un « Déjà lu » change de texte (« Lu »), et le texte des erreurs commence par « Erreur : » | [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) avec ces couleurs ; la fiche, « Ton avis » |

## 4. Ce que le test a changé

- **Ce qu'on a observé :** au test de la note 1, Emma Favre a résumé l'app par « trouver des livres selon un thème » et elle est allée sans hésiter sur la recherche pour trouver un livre mélancolique · [observation](design/observation.md)
- **Ce que j'ai changé :** comme prévu sur la fiche d'observation (« ajouter le design de la maquette C dans la B »), j'ai repris l'idée de la maquette C que ma critique jugeait la plus claire : un accès direct aux critères. Puisqu'Emma va d'abord sur la recherche, la barre de recherche ouvre maintenant directement le panneau des critères à cocher.
- **Commit :** [66bf04e](https://github.com/manonquadri/m291-manon/commit/66bf04ea029b1b3e1e202c9856ab4a892da23fc2). Ce changement n'a pas de commit à lui seul : je l'ai envoyé sur GitHub en même temps que d'autres travaux, dans le commit « Ajoute le dossier design (note 1) ». On le voit dans `index.html` (le bouton `#ouvrir-choix` et le panneau `#panneau-choix`) et dans `app.js` (`remplirPanneau`, `appliquerFiltres`).
- **Avant / après :** avant, la barre de recherche attendait un texte libre qu'il fallait savoir formuler ; après, un clic sur la barre ouvre les cases à cocher, et le bouton dit combien de livres correspondent.

## 5. Ce qui reste faible

- **Le point le plus faible du site pour la persona :** la navigation. Dans la barre du bas, seuls les onglets actifs affichent leur nom ; les trois autres sont des icônes sans texte visible (le nom n'est lu que par les lecteurs d'écran). C'était déjà la faiblesse relevée sur la maquette A dans ma [critique](design/critiques/critique-A-sobre.md). Preuve : sur l'accueil, le cœur et le livre de la barre du bas n'ont pas de libellé.
- **Ce que je changerais avec une semaine de plus :** afficher un petit libellé sous chaque icône de la barre (« Coups de cœur », « Déjà lus »), et le faire tester à Élise ou à un·e camarade pour vérifier que la barre se comprend sans essayer chaque bouton.
