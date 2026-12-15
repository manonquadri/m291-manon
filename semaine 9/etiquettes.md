# Mes étiquettes

Projet : Bookmatch

Une ligne par étiquette. Chaque étiquette, sauf `id`, doit servir à afficher, filtrer ou trier sur au moins un écran de votre brief (méthode en 6 questions, exercice 3).

| Étiquette | Écran du brief qui l'affiche | Sert à (afficher, filtrer, trier) | Sorte de valeur (texte, nombre, vrai/faux) | Unique ? | Exemple |
| --- | --- | --- | --- | --- | --- |
| `id` | aucun | distinguer les fiches | nombre | oui | 1 |
| `titre` | Résultats, Fiche livre | afficher | texte | non | "Les Heures salées" |
| `auteur` | Résultats, Fiche livre | afficher | texte | non | "Anouk Verlaine" |
| `genre` | Résultats, Fiche livre | afficher, filtrer | texte | non | "roman", "romance", "romantasy", "fantasy", "science-fiction", "policier", "thriller" |
| `nbPages` | Résultats, Fiche livre | afficher, filtrer (longueur : moins de 300 pages ou plus) | nombre | non | 190 |
| `ambiance` | Fiche livre | afficher, filtrer | texte | non | "mélancolique", "haletant", "feel-good", "mystérieux", "réconfortant" |
| `public` | Fiche livre | afficher, filtrer | texte | non | "ado", "jeune adulte", "adulte" |
| `resume` | Fiche livre | afficher | texte | non | "Une gardienne de phare…" |
| `dejaLu` | Fiche livre (icône livre) | afficher, filtrer (exclure les livres déjà lus) | vrai/faux | non | false |
| `annee` | Fiche livre (à côté de l'auteur) | afficher | nombre | non | 1942 |
| `epoque` | Panneau des critères | filtrer | texte | non | "classique" (avant 1950), "moderne" (1950-1999), "contemporain" (2000 et +) |
| `origine` | Panneau des critères | filtrer | texte | non | "suisse", "francophone", "traduit" |
| `format` | Panneau des critères | filtrer | texte | non | "one shot", "saga" |
| `themes` | Fiche livre (« Pourquoi ce livre pour toi ? ») | afficher, filtrer | liste de textes | non | ["voyage", "amitié"] parmi amour, amitié, famille, voyage, nature, société |
| `adapte` | Panneau des critères | filtrer (adapté en film ou série) | vrai/faux | non | true |
| `couverture` | Accueil, Résultats, Fiche livre | afficher | nombre, texte ou null | oui | 8231856 (numéro d'image Open Library), "images/couvertures/altitude.jpg" (image du dossier) ; null = couverture dessinée |
| `note` | Fiche livre (formulaire « Ton avis »), Mon espace | afficher, saisir | nombre de 1 à 5 | oui | 4 (sauvegardé dans le navigateur, pas dans data.json) |
| `commentaire` | Fiche livre (formulaire « Ton avis »), Mon espace | afficher, saisir | texte (10 à 300 caractères) | oui | "Magnifique et triste." (sauvegardé dans le navigateur) |

Les livres sont de vrais livres. La liste a été préparée dans un tableau partagé, puis convertie en `data.json` (77 fiches). Le nombre de pages est approximatif : il change selon l'édition.
