# Contrastes et parcours au clavier

Maquette contrôlée : la **maquette finale** ([maquette-finale.html](maquette-finale.html), [capture](maquette-finale.png)). C'est ma maquette « hybride accessible » ([avant correction](maquettes/hybride-accessible/)) : la piste B avec des éléments de la C, corrigée pour la vision, puis corrigée selon mon audit d'accessibilité de la semaine 8.

## 1. Contrastes (WebAIM)

Outil : [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/). Seuil WCAG AA : **4,5:1** pour le texte, **3:1** pour le gros texte, les icônes et les contours.

| Où dans la maquette | Texte | Fond | Ratio | Seuil | Résultat |
| --- | --- | --- | --- | --- | --- |
| Titres et texte courant | `#1D1B34` bleu nuit | `#FFFFFF` blanc | 16,69:1 | 4,5:1 | ✅ |
| Auteur·ice, pages, sous-titres, placeholder | `#5E5B73` gris | `#FFFFFF` blanc | 6,52:1 | 4,5:1 | ✅ |
| « Qu'est-ce qui te ferait envie ce soir ? » | `#D9D6EA` lilas | `#1D1B34` bleu nuit | 11,72:1 | 4,5:1 | ✅ |
| « Bonsoir ! », texte des blocs « Pourquoi ? », boutons pleins | `#FFFFFF` blanc | `#1D1B34` bleu nuit | 16,69:1 | 4,5:1 | ✅ |
| Titres « Pourquoi ? · 4/4 critères » et score « 94 % » | `#F7B587` pêche | `#1D1B34` bleu nuit | 9,47:1 | 4,5:1 | ✅ |
| Chips, étiquettes | `#1D1B34` bleu nuit | `#FDE6D2` pêche clair | 13,85:1 | 4,5:1 | ✅ |
| Onglet actif « Accueil », bouton des critères | `#1D1B34` bleu nuit | `#F7B587` pêche | 9,47:1 | 4,5:1 | ✅ |
| Titre sur couverture « Onze Lunes » | `#FDE6D2` pêche clair | `#3A3760` violet | 9,19:1 | 4,5:1 | ✅ |
| Titre sur couverture « Sous la glycine » | `#1D1B34` bleu nuit | `#F3F1F8` lilas clair | 14,90:1 | 4,5:1 | ✅ |
| Icônes de la barre du bas | `#FFFFFF` blanc | `#1D1B34` bleu nuit | 16,69:1 | 3:1 | ✅ |
| Soulignement pêche de « Tout voir » | `#F7B587` pêche | `#FFFFFF` blanc | 1,76:1 | — | Décoratif : le texte « Tout voir » reste en bleu nuit (16,69:1) |

**À retenir :** jamais de texte blanc sur la pêche (1,76:1). La pêche ne va qu'avec le bleu nuit.

**Rien ne passe par la couleur seule :** le score est toujours écrit (« 94 % », « 4/4 critères »), un critère choisi a un ×, les critères qui correspondent ont une coche ✓, « J'adore » (plein) et « Déjà lu » (contour) se distinguent aussi par leur forme.

## 2. Parcours au clavier

Fait sur la maquette finale, avec Tab, Maj+Tab, Entrée et Espace, sans souris.

| Tab | Élément atteint | Focus visible ? |
| --- | --- | --- |
| 1 | Champ de recherche « Un livre doux, qui voyage… » | ✅ contour bleu nuit dans la pilule blanche |
| 2 | Flèche « Trouver un livre » (Entrée dans le champ lance aussi la recherche) | ✅ contour pêche 3 px |
| 3 | Bouton « Choisir mes critères » | ✅ contour pêche 3 px |
| 4 | Lien « Tout voir » | ✅ contour bleu nuit 3 px |
| 5 à 13 | Les 9 livres, dans l'ordre de lecture | ✅ contour bleu nuit 3 px |
| 14 à 17 | Barre du bas : Favoris, Déjà lus, Accueil, Profil | ✅ contour pêche 3 px |
| Résultats | Réinitialiser → croix des 5 critères → couverture et titre de chaque livre → barre du bas | ✅ |
| Fiche | Retour → croix des critères → « J'adore » → « Déjà lu » → barre du bas | ✅ |

L'ordre suit l'ordre visuel (en-tête → contenu → barre du bas), aucun élément n'est sauté, rien ne bloque le focus.

## 3. Corrections faites (plan de mon audit s08)

| Priorité | Problème trouvé | Correction dans la maquette finale | Critère WCAG |
| --- | --- | --- | --- |
| 1 | Aucun style de focus, et `outline: none` sur le champ de recherche | Contour de 3 px partout : bleu nuit sur fond clair (16,69:1), pêche sur fond bleu nuit (9,47:1) ; `outline: none` retiré | 2.4.7 |
| 2 | La flèche « Trouver » était un lien : Entrée dans le champ ne faisait rien | Champ et flèche dans un `<form>` avec un `<button type="submit">` | 2.1.1 |
| 2 | « J'adore » et « Déjà lu » n'annoncent pas leur état | `aria-pressed` sur les deux boutons | 4.1.2 |
| 2 | Pas de titre H1 sur l'accueil | « Bonsoir ! » devient un `<h1>` | 1.3.1 |
| 3 | Cibles trop petites pour le standard du cours (48 px) | Retour, réinitialiser et flèche passent de 44 à 48 px, « J'adore » et « Déjà lu » de 44 à 48 px de haut (les croix des chips avaient déjà une zone de 44 px dans la version accessible) | Standard du cours |
| 3 | Aucun onglet actif sur Résultats et Fiche | `aria-current="page"` sur « Accueil », le parcours de recherche partant de l'accueil | Repérage |

Les problèmes de l'audit propres à la piste C (bordure du bouton « Déjà lu » à 1,71:1, étiquettes mono à 9–10,5 px) ne concernent plus la maquette finale : elle garde les boutons à contour bleu nuit et la typo de la B.
