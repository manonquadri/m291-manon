// Bookmatch : la page qui affiche les livres.
// Les 30 fiches sont dans data.json. Elles arrivent avec fetch (semaine 11).

const conteneur = document.getElementById("liste-cartes");
const zoneEtat = document.getElementById("etat");

// La pile de tous les livres. Elle est vide tant que data.json n'est pas arrivé.
let tousLesLivres = [];

// Montre une carte par livre de la liste qu'on lui donne.
// Elle efface d'abord les cartes déjà affichées.
function afficherLivres(liste) {
  conteneur.textContent = "";

  for (const livre of liste) {
    const carte = document.createElement("article");
    carte.className = "carte";

    const titre = document.createElement("h3");
    titre.textContent = livre.titre;

    const auteur = document.createElement("p");
    auteur.className = "auteur";
    auteur.textContent = livre.auteur;

    carte.append(titre, auteur);
    conteneur.append(carte);
  }
}

// ----- Semaine 11 : charger data.json -----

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
    if (tousLesLivres.length === 0) {
      zoneEtat.textContent = "Aucun livre pour le moment.";
      return;
    }
    afficherLivres(tousLesLivres);
  })
  .catch(function (erreur) {
    console.error(erreur);
    zoneEtat.textContent = "Impossible de charger les livres. Rechargez la page dans un moment.";
  });

// ----- Semaine 12 : la recherche (exercice 1) -----

const champRecherche = document.getElementById("recherche");

function appliquerFiltres() {
  const texte = champRecherche.value.trim().toLowerCase();

  const resultats = tousLesLivres.filter(function (livre) {
    return livre.titre.toLowerCase().includes(texte)
      || livre.auteur.toLowerCase().includes(texte);
  });

  afficherLivres(resultats);
  document.getElementById("aucun-resultat").hidden = resultats.length > 0;
}

champRecherche.addEventListener("input", function () {
  appliquerFiltres();
});

// ----- Semaine 12 : le formulaire (exercice 2) -----

const formulaire = document.getElementById("proposer");

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();

  const donnees = new FormData(formulaire);
  const titre = donnees.get("titre").trim();
  const auteur = donnees.get("auteur").trim();

  const erreurs = [];

  if (titre.length < 2) {
    erreurs.push("Le titre doit avoir au moins 2 caractères.");
  }
  if (auteur === "") {
    erreurs.push("Indiquez l'auteur ou l'autrice du livre.");
  }

  const zoneErreurs = document.getElementById("erreurs");
  if (erreurs.length > 0) {
    zoneErreurs.textContent = "Erreur : " + erreurs.join(" ");
    return;
  }
  zoneErreurs.textContent = "";

  tousLesLivres.unshift({
    id: tousLesLivres.length + 1,
    titre: titre,
    auteur: auteur,
    genre: "à préciser",
    nbPages: 0,
    ambiance: "à préciser",
    public: "à préciser",
    resume: "Proposé par une lectrice ou un lecteur, à vérifier.",
    dejaLu: false
  });
  afficherLivres(tousLesLivres);
  formulaire.reset();
});
