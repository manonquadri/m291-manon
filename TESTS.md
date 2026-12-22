# Tests

## 1. Mon plan de test

Joué le 15.12.2026 sur la version locale (Live Server), à 390 px de large. À rejouer sur l'adresse du site, en navigation privée.

| N° | Ce qu'on teste | Étapes | Résultat attendu | Résultat obtenu | OK ? |
| --- | --- | --- | --- | --- | --- |
| 1 | Cas normal : le filtre trouve des livres | Accueil, clic sur la barre de recherche, cocher « Romantasy » et « Amour », puis « Voir les livres » | Le bouton annonce un nombre, puis la liste montre seulement des romantasy qui parlent d'amour | Le bouton dit « Voir les 5 livres » ; « Voici 5 livres pour toi » : *Il était une fois un cœur brisé*, *Un palais d'épines et de roses*, *Caraval*, *Ce royaume tissé*, *Assistant to the Villain* | Oui |
| 2 | Cas vide : aucun livre ne correspond | Cocher « Romance », « Haletant » et « Ado », puis « Voir les livres » | Le site dit qu'aucun livre ne correspond et propose de retirer un critère | Le bouton dit « Aucun livre, retire un critère » ; la page affiche « Aucun livre ne correspond exactement à ces critères. Essaie d'en retirer un ou deux. » | Oui |
| 3 | Cas vide : formulaire d'avis vide | Ouvrir la fiche de *L'Étranger*, cliquer sur « Enregistrer mon avis » sans rien remplir | Deux messages dans `#erreurs`, sans fenêtre `alert`, et rien n'est enregistré | « Erreur : Choisis une note de 1 à 5 étoiles. Écris au moins 10 caractères pour expliquer ton avis. » | Oui |
| 4 | Limite : commentaire de 9 puis de 10 caractères | Choisir 3 étoiles, écrire « 123456789 » et enregistrer, puis « 1234567890 » et enregistrer | 9 caractères : refusé ; 10 caractères : accepté | 9 caractères : « Erreur : Écris au moins 10 caractères pour expliquer ton avis. » ; 10 caractères : « Merci ! Ton avis est enregistré dans « Mon espace ». » | Oui |
| 5 | Saisie bizarre : seulement des espaces | Choisir 4 étoiles, écrire 12 espaces, enregistrer | Les espaces ne comptent pas comme un commentaire : refusé | « Erreur : Écris au moins 10 caractères pour expliquer ton avis. » | Oui |
| 6 | Saisie bizarre : majuscules et accents, puis rechargement | Écrire « ÉNORME coup de cœur, à relire ! » avec 4 étoiles, enregistrer, recharger la page, ouvrir « Mon espace » | L'avis est toujours là après le rechargement, avec ses accents et ses majuscules | « 1 avis donné », « « ÉNORME coup de cœur, à relire ! » », « Ton avis : ★★★★☆ » | Oui |

## 2. Test croisé reçu

- **Camarade :** Chloé Cardoso
- **Date :** 22.12.2026
- **Tâche :** Trouver un livre à lire ce soir selon ton envie du moment, et ouvrir sa fiche.
- **Observations :**
  - Sur l'accueil, elle a pensé que la barre de recherche en haut était un champ où on peut écrire.
  - Petite hésitation sur la fiche d'un livre.
- **Réussite :** réussie, sans aide, en 1 minute environ (de 9 h 01 à 9 h 02).

## 3. Ce que j'ai corrigé

| Problème | Gravité | Commit |
| --- | --- | --- |
| Sur l'accueil, Chloé a cru que la barre de recherche était un champ où écrire : le texte gris « Un livre doux, court, qui voyage… » ressemblait à un exemple à remplacer. La barre dit maintenant « Choisis tes critères », en gras et en bleu nuit, comme un bouton. | Moyenne : elle a réussi, mais en partant d'une fausse idée | [24f6b1e](https://github.com/manonquadri/m291-manon/commit/24f6b1e605090082273cad239a7935056a7041fa) |
| Sur la fiche, elle a hésité devant « Pourquoi ce livre pour toi ? » : ouvert depuis l'accueil, sans aucun critère coché, le bloc disait quand même « pour toi ». Il est maintenant caché tant qu'aucun critère n'est coché. | Faible : petite hésitation, sans blocage | [66b8e06](https://github.com/manonquadri/m291-manon/commit/66b8e0600d4db28356f4cb3700865736cf471f37) |

## 4. Nouveau test

Rejoué le 22.12.2026 sur le site en ligne, [mquadri.eleves.mediamatique.ch/bookmatch](https://mquadri.eleves.mediamatique.ch/bookmatch/), après les deux corrections, à 390 px de large, avec un stockage du navigateur vide (comme en navigation privée). Aucun fichier introuvable, pas de défilement de côté, `lang="fr"`.

| N° | Avant | Après | OK ? |
| --- | --- | --- | --- |
| 1 | Le bouton dit « Voir les 5 livres » ; 5 romantasy qui parlent d'amour | Identique : « Voir les 5 livres », « Voici 5 livres pour toi », les mêmes 5 livres. La barre dit maintenant « Choisis tes critères » ; sur la fiche de *Caraval*, « Pourquoi ce livre pour toi ? » affiche « Une romantasy » et « Parle d'amour » | Oui |
| 2 | « Aucun livre, retire un critère » et le message « aucun livre » | Identique : « Aucun livre, retire un critère », puis « Aucun livre ne correspond exactement à ces critères. Essaie d'en retirer un ou deux. » | Oui |
| 3 | Deux messages dans `#erreurs`, sans `alert` | Identique, sans fenêtre `alert`. La fiche de *L'Étranger*, ouverte depuis l'accueil sans critère, n'affiche plus « Pourquoi ce livre pour toi ? » | Oui |
| 4 | 9 caractères refusés, 10 acceptés | Identique : 9 refusés avec le message d'erreur, 10 acceptés avec « Merci ! Ton avis est enregistré dans « Mon espace ». » | Oui |
| 5 | 12 espaces refusés | Identique : « Erreur : Écris au moins 10 caractères pour expliquer ton avis. » | Oui |
| 6 | L'avis reste après le rechargement, avec ses accents | Identique : après rechargement, « Mon espace » affiche « 1 avis donné », « « ÉNORME coup de cœur, à relire ! » » et ★★★★☆ | Oui |
