// Bookmatch : trouver un livre selon ses envies du moment.
// Les 30 fiches sont dans data.json. Elles arrivent avec fetch (semaine 11).

const conteneur = document.getElementById("liste-cartes");
const zoneEtat = document.getElementById("etat");

// La pile de tous les livres. Elle est vide tant que data.json n'est pas arrivé.
let tousLesLivres = [];

// =====================================================
// La sauvegarde dans le navigateur (localStorage)
// =====================================================
// Ce que la personne fait (coups de cœur, déjà lus, avis) reste dans
// CE navigateur, même après l'avoir fermé. Rien ne part sur un serveur.

// Lit une valeur sauvegardée, ou renvoie la valeur par défaut.
function lire(cle, parDefaut) {
  try {
    const texte = localStorage.getItem(cle);
    return texte === null ? parDefaut : JSON.parse(texte);
  } catch (erreur) {
    // Navigation privée ou stockage bloqué : on continue sans sauvegarde.
    return parDefaut;
  }
}

// Sauvegarde une valeur (transformée en texte JSON).
function ecrire(cle, valeur) {
  try {
    localStorage.setItem(cle, JSON.stringify(valeur));
  } catch (erreur) {
    console.warn("Sauvegarde impossible :", erreur);
  }
}

// Les livres aimés avec « J'adore », par leur id.
const favoris = lire("bookmatch-favoris", []);

// « Déjà lu » changé par la personne : { id du livre: true ou false }.
const lusModifies = lire("bookmatch-lus", {});

// Les avis : { id du livre: { note: 4, commentaire: "…" } }.
const avis = lire("bookmatch-avis", {});

// Le nombre de cartes sur l'accueil, comme sur la maquette.
const CARTES_ACCUEIL = 9;

// =====================================================
// Les critères (les choix à cocher)
// =====================================================

// Les choix possibles pour chaque critère. Ils viennent de etiquettes.md.
const choix = {
  genre: ["roman", "romance", "romantasy", "fantasy", "science-fiction", "policier", "thriller"],
  longueur: ["court", "long"],
  ambiance: ["feel-good", "réconfortant", "mélancolique", "mystérieux", "haletant"],
  themes: ["amour", "amitié", "famille", "voyage", "nature", "société"],
  public: ["ado", "jeune adulte", "adulte"],
  format: ["one shot", "saga"],
  epoque: ["classique", "moderne", "contemporain"],
  origine: ["suisse", "francophone", "traduit"]
};

// Le titre de chaque groupe de cases dans le panneau.
const titresGroupes = {
  genre: "Genre",
  longueur: "Longueur",
  ambiance: "Ambiance",
  themes: "Thèmes",
  public: "Public",
  format: "Format",
  epoque: "Époque",
  origine: "Origine de l'auteur·ice"
};

// Ce que la personne a coché. Une liste vide veut dire : peu importe.
const criteres = {
  genre: [],
  longueur: [],
  ambiance: [],
  public: [],
  themes: [],
  format: [],
  epoque: [],
  origine: [],
  jamaisLu: false,
  adapte: false
};

// Le texte d'un choix sur une case, une chip ou une étiquette.
function texteDuChoix(critere, valeur) {
  if (critere === "longueur") {
    return valeur === "court" ? "< 300 pages" : "300 pages et +";
  }
  if (critere === "epoque") {
    if (valeur === "classique") return "Classique (avant 1950)";
    if (valeur === "moderne") return "Moderne (1950-1999)";
    return "Contemporain (2000 et +)";
  }
  if (critere === "origine") {
    if (valeur === "suisse") return "Suisse";
    if (valeur === "francophone") return "Francophone";
    return "Traduit";
  }
  return valeur.charAt(0).toUpperCase() + valeur.slice(1);
}

// Range un livre dans "court" (moins de 300 pages) ou "long".
function longueurDe(livre) {
  return livre.nbPages < 300 ? "court" : "long";
}

// Est-ce que ce livre correspond aux critères cochés ?
// Dans un même groupe, un seul choix suffit (roman OU policier).
// Entre les groupes, il faut tout (genre ET longueur ET ambiance…).
function correspond(livre) {
  if (criteres.genre.length > 0 && !criteres.genre.includes(livre.genre)) return false;
  if (criteres.longueur.length > 0 && !criteres.longueur.includes(longueurDe(livre))) return false;
  if (criteres.ambiance.length > 0 && !criteres.ambiance.includes(livre.ambiance)) return false;
  if (criteres.public.length > 0 && !criteres.public.includes(livre.public)) return false;
  if (criteres.format.length > 0 && !criteres.format.includes(livre.format)) return false;
  if (criteres.epoque.length > 0 && !criteres.epoque.includes(livre.epoque)) return false;
  if (criteres.origine.length > 0 && !criteres.origine.includes(livre.origine)) return false;
  // Un livre a plusieurs thèmes : il en suffit d'un parmi ceux cochés.
  if (criteres.themes.length > 0 && !themesCommuns(livre).length) return false;
  if (criteres.jamaisLu && livre.dejaLu) return false;
  if (criteres.adapte && !livre.adapte) return false;
  return true;
}

// Les thèmes du livre qui sont aussi cochés.
function themesCommuns(livre) {
  const themesDuLivre = livre.themes || [];
  return themesDuLivre.filter(function (theme) {
    return criteres.themes.includes(theme);
  });
}

// Les livres qui correspondent aux critères cochés.
function livresChoisis() {
  return tousLesLivres.filter(function (livre) {
    return correspond(livre);
  });
}

// Le nombre de cases cochées.
function nombreDeCriteres() {
  let nombre = 0;
  for (const critere in choix) {
    nombre += criteres[critere].length;
  }
  if (criteres.jamaisLu) nombre++;
  if (criteres.adapte) nombre++;
  return nombre;
}

// =====================================================
// Les écrans
// =====================================================

const ecrans = ["accueil", "resultats", "fiche", "liste", "profil"];
let ecranActuel = "accueil";
let ecranAvantFiche = "accueil";

// Montre un écran, cache les autres, et allume le bon bouton de la barre.
function afficherEcran(nom, boutonNav) {
  for (const ecran of ecrans) {
    document.getElementById("ecran-" + ecran).hidden = ecran !== nom;
  }
  ecranActuel = nom;

  // Le bouton allumé de la barre (aucun sur Résultats et Fiche, comme la maquette).
  let actif = boutonNav || "";
  if (nom === "accueil" || nom === "profil") actif = nom;
  for (const bouton of document.querySelectorAll(".barre-nav button")) {
    if (bouton.dataset.ecran === actif) {
      bouton.setAttribute("aria-current", "page");
    } else {
      bouton.removeAttribute("aria-current");
    }
  }

  window.scrollTo(0, 0);
  // Le lecteur d'écran annonce le titre du nouvel écran.
  const titre = document.querySelector("#ecran-" + nom + " h1");
  titre.focus({ preventScroll: true });
}

// =====================================================
// Les couvertures dessinées en CSS (9 styles, comme la maquette)
// =====================================================

function creerCouverture(livre, avecAuteur) {
  const couverture = document.createElement("div");
  // (id - 1) pour que le livre n° 1 ait la couverture n° 0, comme sur la maquette.
  couverture.className = "couverture couverture-" + ((livre.id - 1) % 9);

  const titre = document.createElement("span");
  titre.className = "couverture-titre";
  titre.textContent = livre.titre;
  couverture.append(titre);

  if (avecAuteur) {
    const auteur = document.createElement("span");
    auteur.className = "couverture-auteur";
    auteur.textContent = livre.auteur;
    couverture.append(auteur);
  }

  // La vraie couverture, si on la connaît. Elle se pose par-dessus
  // la couverture dessinée, qui reste en secours.
  //  - un nombre : le numéro de l'image chez Open Library ;
  //  - un texte : le chemin d'une image de mon dossier images/couvertures.
  if (livre.couverture) {
    const image = document.createElement("img");
    image.className = "couverture-image";
    if (typeof livre.couverture === "number") {
      image.src = "https://covers.openlibrary.org/b/id/" + livre.couverture + "-M.jpg";
    } else {
      image.src = livre.couverture;
    }
    image.alt = "";
    image.loading = "lazy";
    // Si l'image ne charge pas, on l'enlève : la couverture dessinée réapparaît.
    image.addEventListener("error", function () {
      image.remove();
    });
    couverture.append(image);
  }
  return couverture;
}

// =====================================================
// Écran 1 : l'accueil
// =====================================================

// Montre une petite carte par livre (au plus 9) : couverture + auteur.
function afficherLivres(liste) {
  conteneur.textContent = "";

  for (const livre of liste.slice(0, CARTES_ACCUEIL)) {
    const carte = document.createElement("article");
    carte.className = "carte carte-mini";

    const couverture = creerCouverture(livre, false);
    couverture.setAttribute("aria-hidden", "true");

    const auteur = document.createElement("p");
    auteur.className = "carte-auteur";
    auteur.textContent = livre.auteur;
    auteur.setAttribute("aria-hidden", "true");

    // Le bouton porte le titre et couvre toute la carte.
    const lien = document.createElement("button");
    lien.type = "button";
    lien.className = "carte-lien";
    lien.textContent = livre.titre + ", " + livre.auteur;
    lien.addEventListener("click", function () {
      ouvrirFiche(livre);
    });

    carte.append(couverture, auteur, lien);
    conteneur.append(carte);
  }
}

// ----- Semaine 12 : le filtre, qui resserre les cartes à chaque case cochée -----

function appliquerFiltres() {
  const resultats = livresChoisis();
  afficherLivres(resultats);
  document.getElementById("aucun-resultat").hidden = resultats.length > 0;
}

document.getElementById("tout-voir").addEventListener("click", function () {
  afficherResultats();
  afficherEcran("resultats");
});

// =====================================================
// Le panneau des choix à cocher
// =====================================================

const panneau = document.getElementById("panneau-choix");
const boutonVoir = document.getElementById("voir-resultats");

// Fabrique une case à cocher habillée en pilule.
function creerCase(texte, coche, quandChange) {
  const etiquette = document.createElement("label");
  etiquette.className = "option";

  const caseACocher = document.createElement("input");
  caseACocher.type = "checkbox";
  caseACocher.checked = coche;
  caseACocher.addEventListener("change", function () {
    quandChange(caseACocher.checked);
    apresChangement();
  });

  const libelle = document.createElement("span");
  libelle.textContent = texte;

  etiquette.append(caseACocher, libelle);
  return etiquette;
}

// Remplit le panneau : un groupe de cases par critère, puis « Jamais lu ».
function remplirPanneau() {
  const zone = document.getElementById("groupes-choix");
  zone.textContent = "";

  for (const critere in choix) {
    const groupe = document.createElement("fieldset");
    groupe.className = "groupe";

    const legende = document.createElement("legend");
    legende.textContent = titresGroupes[critere];

    const options = document.createElement("div");
    options.className = "options";

    for (const valeur of choix[critere]) {
      const coche = criteres[critere].includes(valeur);
      options.append(creerCase(texteDuChoix(critere, valeur), coche, function (estCoche) {
        if (estCoche) {
          criteres[critere].push(valeur);
        } else {
          criteres[critere].splice(criteres[critere].indexOf(valeur), 1);
        }
      }));
    }

    groupe.append(legende, options);
    zone.append(groupe);
  }

  // Les cases oui/non : « Jamais lu » (fait n° 2 de la persona) et « Adapté »
  const groupe = document.createElement("fieldset");
  groupe.className = "groupe";
  const legende = document.createElement("legend");
  legende.textContent = "En plus";
  const options = document.createElement("div");
  options.className = "options";
  options.append(creerCase("Jamais lu", criteres.jamaisLu, function (estCoche) {
    criteres.jamaisLu = estCoche;
  }));
  options.append(creerCase("Adapté en film ou série", criteres.adapte, function (estCoche) {
    criteres.adapte = estCoche;
  }));
  groupe.append(legende, options);
  zone.append(groupe);

  mettreAJourBoutonVoir();
}

// Le bouton du bas dit combien de livres on va voir.
function mettreAJourBoutonVoir() {
  const nombre = livresChoisis().length;
  if (nombre === 0) {
    boutonVoir.textContent = "Aucun livre, retire un critère";
  } else if (nombre === 1) {
    boutonVoir.textContent = "Voir le livre";
  } else {
    boutonVoir.textContent = "Voir les " + nombre + " livres";
  }
}

// Après chaque case cochée ou décochée : on met tout à jour.
function apresChangement() {
  appliquerFiltres();
  mettreAJourBoutonVoir();
  if (ecranActuel === "resultats") {
    afficherResultats();
  }
}

document.getElementById("ouvrir-choix").addEventListener("click", function () {
  remplirPanneau();
  panneau.showModal();
});

document.getElementById("fermer-choix").addEventListener("click", function () {
  panneau.close();
});

document.getElementById("effacer-choix").addEventListener("click", function () {
  viderCriteres();
  remplirPanneau();
  apresChangement();
});

// « Voir les livres » : on ferme le panneau et on montre les résultats.
document.getElementById("form-choix").addEventListener("submit", function () {
  afficherResultats();
  afficherEcran("resultats");
});

function viderCriteres() {
  for (const critere in choix) {
    criteres[critere] = [];
  }
  criteres.jamaisLu = false;
  criteres.adapte = false;
}

// =====================================================
// Les chips de critères (écrans 2 et 3)
// =====================================================

// Fabrique une chip. choisie = true : fond pêche et ×, un clic la retire.
function creerChip(texte, choisie, quandClic) {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = choisie ? "chip chip-choisie" : "chip";

  const libelle = document.createElement("span");
  libelle.textContent = texte;
  chip.append(libelle);

  if (choisie) {
    const croix = document.createElement("span");
    croix.className = "chip-croix";
    croix.setAttribute("aria-hidden", "true");
    croix.textContent = "×";
    chip.append(croix);
    chip.setAttribute("aria-label", texte + " : retirer ce critère");
  } else {
    chip.setAttribute("aria-label", texte + " : ajouter ce critère");
  }

  chip.addEventListener("click", quandClic);
  return chip;
}

// Remplit une rangée de chips avec les critères cochés.
// avecAjout : une dernière chip « + Critères » rouvre le panneau.
function remplirChips(zone, avecAjout, apresClic) {
  zone.textContent = "";

  for (const critere in choix) {
    for (const valeur of criteres[critere]) {
      zone.append(creerChip(texteDuChoix(critere, valeur), true, function () {
        criteres[critere].splice(criteres[critere].indexOf(valeur), 1);
        appliquerFiltres();
        apresClic();
      }));
    }
  }
  if (criteres.jamaisLu) {
    zone.append(creerChip("Jamais lu", true, function () {
      criteres.jamaisLu = false;
      appliquerFiltres();
      apresClic();
    }));
  }
  if (criteres.adapte) {
    zone.append(creerChip("Adapté en film ou série", true, function () {
      criteres.adapte = false;
      appliquerFiltres();
      apresClic();
    }));
  }

  if (avecAjout) {
    const ajout = creerChip("+ Critères", false, function () {
      remplirPanneau();
      panneau.showModal();
    });
    ajout.setAttribute("aria-label", "Ajouter des critères");
    ajout.setAttribute("aria-haspopup", "dialog");
    zone.append(ajout);
  }
}

// =====================================================
// Écran 2 : les résultats
// =====================================================

// Une grande carte de résultat : couverture, titre, infos, « Pourquoi ce livre ? ».
function creerCarteResultat(livre) {
  const carte = document.createElement("article");
  carte.className = "carte carte-resultat";

  const couverture = creerCouverture(livre, false);
  couverture.setAttribute("aria-hidden", "true");

  const infos = document.createElement("div");
  infos.className = "carte-infos";

  const titre = document.createElement("h2");
  const lien = document.createElement("button");
  lien.type = "button";
  lien.className = "carte-lien";
  lien.textContent = livre.titre;
  lien.addEventListener("click", function () {
    ouvrirFiche(livre);
  });
  titre.append(lien);

  const details = document.createElement("p");
  details.className = "auteur";
  details.textContent = livre.auteur + " · " + texteDuChoix("genre", livre.genre);
  if (livre.nbPages > 0) {
    details.textContent += " · " + livre.nbPages + " p";
  }

  // Le bloc « Pourquoi ce livre ? » (fait n° 3 de la persona).
  const pourquoi = document.createElement("p");
  pourquoi.className = "pourquoi";
  const debut = document.createElement("strong");
  debut.textContent = "Pourquoi ce livre ? ";
  pourquoi.append(debut, livre.resume);

  infos.append(titre, details, pourquoi);

  // Si la personne a donné un avis, on le rappelle sur la carte.
  if (avis[livre.id]) {
    const rappel = document.createElement("p");
    rappel.className = "badge-avis";
    rappel.textContent = "Ton avis : " + etoiles(avis[livre.id].note);
    rappel.setAttribute("aria-label", "Ton avis : " + avis[livre.id].note + " étoiles sur 5");
    infos.append(rappel);
  }

  carte.append(couverture, infos);
  return carte;
}

function afficherResultats() {
  const resultats = livresChoisis();

  const liste = document.getElementById("liste-resultats");
  liste.textContent = "";
  for (const livre of resultats) {
    liste.append(creerCarteResultat(livre));
  }

  const nombre = resultats.length;
  let titre = "Voici " + nombre + " livres pour toi";
  if (nombre === 1) titre = "Voici 1 livre pour toi";
  if (nombre === 0) titre = "Aucun livre pour l'instant";
  document.getElementById("titre-resultats").textContent = titre;

  const n = nombreDeCriteres();
  let phrase = "Tous nos livres : ajoute des critères juste au-dessus";
  if (n === 1) phrase = "Sélectionnés selon ton critère";
  if (n > 1) phrase = "Sélectionnés selon tes " + n + " critères";
  document.getElementById("sous-titre-resultats").textContent = phrase;

  document.getElementById("aucun-match").hidden = nombre > 0;
  remplirChips(document.getElementById("chips-resultats"), true, afficherResultats);
}

document.getElementById("recommencer").addEventListener("click", function () {
  viderCriteres();
  appliquerFiltres();
  afficherResultats();
});

// =====================================================
// Écran 3 : la fiche d'un livre
// =====================================================

const boutonAdore = document.getElementById("bouton-adore");
const boutonLu = document.getElementById("bouton-lu");
let livreOuvert = null;

function ouvrirFiche(livre) {
  livreOuvert = livre;
  if (ecranActuel !== "fiche") {
    ecranAvantFiche = ecranActuel;
  }

  document.getElementById("fiche-titre").textContent = livre.titre;
  document.getElementById("fiche-auteur").textContent =
    livre.annee > 0 ? livre.auteur + " · " + livre.annee : livre.auteur;
  document.getElementById("fiche-resume").textContent = livre.resume;

  const couverture = creerCouverture(livre, true);
  couverture.id = "fiche-couverture";
  couverture.setAttribute("aria-hidden", "true");
  document.getElementById("fiche-couverture").replaceWith(couverture);

  // Les étiquettes du livre (2 × 2 comme sur la maquette).
  const tags = document.getElementById("fiche-tags");
  tags.textContent = "";
  const textes = [texteDuChoix("genre", livre.genre)];
  if (livre.nbPages > 0) {
    textes.push(livre.nbPages + " pages");
  }
  textes.push(texteDuChoix("ambiance", livre.ambiance), texteDuChoix("public", livre.public));
  for (const texte of textes) {
    const tag = document.createElement("li");
    tag.textContent = texte;
    tags.append(tag);
  }

  remplirFicheCriteres();
  mettreAJourBoutonsFiche();
  remplirAvis();
  afficherEcran("fiche");
}

// « Un roman », « Une romance », « De la fantasy »…
function genreAvecArticle(genre) {
  if (genre === "romance" || genre === "romantasy") return "Une " + genre;
  if (genre === "fantasy" || genre === "science-fiction") return "De la " + genre;
  return "Un " + genre;
}

// « Pourquoi ce livre pour toi ? » : les critères choisis que le livre coche.
// Sans critère choisi : ce que le livre offre.
function remplirFicheCriteres() {
  const livre = livreOuvert;
  const coches = document.getElementById("fiche-coches");
  coches.textContent = "";

  const lignes = [];
  const tous = nombreDeCriteres() === 0;

  // Correction du test croisé : sans critère coché, on ne peut pas dire
  // « pour toi ». Le bloc est donc caché tant que rien n'est coché.
  document.querySelector(".pourquoi-toi").hidden = tous;
  if (tous || criteres.genre.length > 0) lignes.push(genreAvecArticle(livre.genre));
  if ((tous || criteres.longueur.length > 0) && livre.nbPages > 0) {
    lignes.push(longueurDe(livre) === "court" ? "Moins de 300\u00a0p" : "300\u00a0p et +");
  }
  if (tous || criteres.ambiance.length > 0) lignes.push(texteDuChoix("ambiance", livre.ambiance));
  if (tous || criteres.public.length > 0) lignes.push("Public " + livre.public);
  for (const theme of themesCommuns(livre)) {
    // « Parle d'amour » mais « Parle de famille »
    const debut = "aeiouéè".includes(theme.charAt(0)) ? "Parle d'" : "Parle de ";
    lignes.push(debut + theme);
  }
  if (criteres.format.length > 0) lignes.push(livre.format === "saga" ? "Une saga" : "Un one shot");
  if (criteres.epoque.length > 0) lignes.push(texteDuChoix("epoque", livre.epoque));
  if (criteres.origine.length > 0) lignes.push("Auteur·ice " + (livre.origine === "traduit" ? "traduit·e" : livre.origine));
  if (criteres.jamaisLu) lignes.push("Jamais lu");
  if (criteres.adapte) lignes.push("Adapté à l'écran");

  for (const texte of lignes) {
    const ligne = document.createElement("li");
    ligne.textContent = texte;
    coches.append(ligne);
  }

  remplirChips(document.getElementById("chips-fiche"), false, function () {
    remplirFicheCriteres();
    afficherResultats();
  });
}

function mettreAJourBoutonsFiche() {
  const estFavori = favoris.includes(livreOuvert.id);
  boutonAdore.setAttribute("aria-pressed", String(estFavori));
  document.getElementById("texte-adore").textContent = estFavori ? "Coup de cœur" : "J'adore";

  boutonLu.setAttribute("aria-pressed", String(livreOuvert.dejaLu));
  document.getElementById("texte-lu").textContent = livreOuvert.dejaLu ? "Lu" : "Déjà lu";
}

boutonAdore.addEventListener("click", function () {
  const position = favoris.indexOf(livreOuvert.id);
  if (position === -1) {
    favoris.push(livreOuvert.id);
  } else {
    favoris.splice(position, 1);
  }
  ecrire("bookmatch-favoris", favoris);
  mettreAJourBoutonsFiche();
});

boutonLu.addEventListener("click", function () {
  livreOuvert.dejaLu = !livreOuvert.dejaLu;
  lusModifies[livreOuvert.id] = livreOuvert.dejaLu;
  ecrire("bookmatch-lus", lusModifies);
  mettreAJourBoutonsFiche();
});

document.getElementById("retour").addEventListener("click", function () {
  // On remet à jour l'écran d'avant (un livre « Déjà lu » peut en sortir).
  if (ecranAvantFiche === "resultats") afficherResultats();
  if (ecranAvantFiche === "accueil") appliquerFiltres();
  if (ecranAvantFiche === "liste") afficherListe(listeActuelle);
  if (ecranAvantFiche === "profil") afficherMesAvis();
  afficherEcran(ecranAvantFiche, ecranAvantFiche === "liste" ? listeActuelle : "");
});

// =====================================================
// Coups de cœur et Déjà lus (barre du bas)
// =====================================================

let listeActuelle = "favoris";

function afficherListe(quelle) {
  listeActuelle = quelle;
  let livres;
  if (quelle === "favoris") {
    document.getElementById("titre-liste").textContent = "Tes coups de cœur";
    livres = tousLesLivres.filter(function (livre) {
      return favoris.includes(livre.id);
    });
  } else {
    document.getElementById("titre-liste").textContent = "Tes livres lus";
    livres = tousLesLivres.filter(function (livre) {
      return livre.dejaLu;
    });
  }

  let phrase = livres.length + " livres";
  if (livres.length === 1) phrase = "1 livre";
  if (livres.length === 0) {
    phrase = quelle === "favoris"
      ? "Aucun pour l'instant. Touche « J'adore » sur la fiche d'un livre."
      : "Aucun pour l'instant. Touche « Déjà lu » sur la fiche d'un livre.";
  }
  document.getElementById("sous-titre-liste").textContent = phrase;

  const zone = document.getElementById("liste-perso");
  zone.textContent = "";
  for (const livre of livres) {
    zone.append(creerCarteResultat(livre));
  }
}

for (const bouton of document.querySelectorAll(".barre-nav button")) {
  bouton.addEventListener("click", function () {
    const cible = bouton.dataset.ecran;
    if (cible === "favoris" || cible === "lus") {
      afficherListe(cible);
      afficherEcran("liste", cible);
    } else {
      if (cible === "accueil") appliquerFiltres();
      if (cible === "profil") afficherMesAvis();
      afficherEcran(cible);
    }
  });
}

// =====================================================
// Bonjour ou Bonsoir selon l'heure
// =====================================================

const heure = new Date().getHours();
if (heure >= 5 && heure < 17) {
  document.getElementById("titre-accueil").textContent = "Bonjour !";
  document.getElementById("question-du-moment").textContent = "Qu'est-ce qui te ferait envie aujourd'hui ?";
}

// =====================================================
// Semaine 11 : charger data.json
// =====================================================

zoneEtat.textContent = "Chargement des livres…";

fetch("data.json")
  .then(function (reponse) {
    if (!reponse.ok) {
      throw new Error("Fichier introuvable : code " + reponse.status);
    }
    return reponse.json();
  })
  .then(function (donnees) {
    zoneEtat.textContent = "";
    tousLesLivres = donnees;

    // On remet les « Déjà lu » que la personne avait changés.
    for (const livre of tousLesLivres) {
      if (lusModifies[livre.id] !== undefined) {
        livre.dejaLu = lusModifies[livre.id];
      }
    }
    if (tousLesLivres.length === 0) {
      zoneEtat.textContent = "Aucun livre pour le moment.";
      return;
    }
    appliquerFiltres();
  })
  .catch(function (erreur) {
    console.error(erreur);
    zoneEtat.textContent = "Impossible de charger les livres. Recharge la page dans un moment.";
  });

// =====================================================
// Semaine 12 : le formulaire d'avis (sur la fiche d'un livre)
// =====================================================

const formulaire = document.getElementById("avis");
const zoneErreurs = document.getElementById("erreurs");
const zoneConfirmation = document.getElementById("confirmation");
const boutonSupprimer = document.getElementById("supprimer-avis");

// « ★★★★☆ » pour une note de 4.
function etoiles(note) {
  return "★".repeat(note) + "☆".repeat(5 - note);
}

// Remplit le formulaire avec l'avis déjà donné sur ce livre, ou le vide.
function remplirAvis() {
  formulaire.reset();
  zoneErreurs.textContent = "";
  zoneConfirmation.textContent = "";

  const avisDuLivre = avis[livreOuvert.id];
  if (avisDuLivre) {
    document.getElementById("note-" + avisDuLivre.note).checked = true;
    document.getElementById("champ-commentaire").value = avisDuLivre.commentaire;
  }
  boutonSupprimer.hidden = !avisDuLivre;
}

formulaire.addEventListener("submit", function (event) {
  // Empêche le navigateur de recharger la page à l'envoi.
  event.preventDefault();

  const donnees = new FormData(formulaire);
  const note = Number(donnees.get("note"));
  const commentaire = donnees.get("commentaire").trim();
  zoneConfirmation.textContent = "";

  const erreurs = [];

  // Règle 1 : une note de 1 à 5 étoiles.
  if (!note) {
    erreurs.push("Choisis une note de 1 à 5 étoiles.");
  }
  // Règle 2 : un commentaire d'au moins 10 caractères.
  if (commentaire.length < 10) {
    erreurs.push("Écris au moins 10 caractères pour expliquer ton avis.");
  }

  if (erreurs.length > 0) {
    zoneErreurs.textContent = "Erreur : " + erreurs.join(" ");
    return;
  }
  zoneErreurs.textContent = "";

  avis[livreOuvert.id] = { note: note, commentaire: commentaire };
  ecrire("bookmatch-avis", avis);

  boutonSupprimer.hidden = false;
  zoneConfirmation.textContent = "Merci ! Ton avis est enregistré dans « Mon espace ».";
});

boutonSupprimer.addEventListener("click", function () {
  delete avis[livreOuvert.id];
  ecrire("bookmatch-avis", avis);
  remplirAvis();
  zoneConfirmation.textContent = "Ton avis est supprimé.";
});

// =====================================================
// Mon espace : la liste de mes avis
// =====================================================

function afficherMesAvis() {
  const livresAvecAvis = tousLesLivres.filter(function (livre) {
    return avis[livre.id];
  });

  let phrase = livresAvecAvis.length + " avis donnés";
  if (livresAvecAvis.length === 1) phrase = "1 avis donné";
  if (livresAvecAvis.length === 0) {
    phrase = "Aucun avis pour l'instant. Ouvre la fiche d'un livre pour donner le tien.";
  }
  document.getElementById("sous-titre-profil").textContent = phrase;

  const zone = document.getElementById("liste-avis");
  zone.textContent = "";
  for (const livre of livresAvecAvis) {
    const carte = creerCarteResultat(livre);
    // On montre le commentaire à la place de « Pourquoi ce livre ? ».
    const pourquoi = carte.querySelector(".pourquoi");
    pourquoi.textContent = "« " + avis[livre.id].commentaire + " »";
    zone.append(carte);
  }
}
