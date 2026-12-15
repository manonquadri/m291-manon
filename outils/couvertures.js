// Outil à lancer une seule fois : il trouve une couverture pour chaque livre
// sur Open Library (https://openlibrary.org), sans ISBN, par titre et auteur.
// Il ajoute à chaque fiche une étiquette « couverture » : le numéro de l'image,
// ou null pour garder la couverture dessinée.

const RECHERCHE = "https://openlibrary.org/search.json";
const IMAGE = "https://covers.openlibrary.org/b/id/";

let livres = [];

// Les livres traduits sont souvent connus d'Open Library sous leur titre original.
// Ce titre est proposé dans le champ « Autre titre » de la ligne du livre.
const autresTitres = {
  "Il était une fois un cœur brisé": "Once Upon a Broken Heart",
  "Le Cercle littéraire des amateurs d'épluchures de patates": "The Guernsey Literary and Potato Peel Pie Society",
  "Le Lion, la Sorcière blanche et l'Armoire magique": "The Lion, the Witch and the Wardrobe",
  "Un palais d'épines et de roses": "A Court of Thorns and Roses",
  "Ce royaume tissé": "This Woven Kingdom",
  "La Prof": "The Teacher"
};

// Pour chaque livre : la liste des couvertures trouvées, et laquelle est choisie.
// choisie = -1 veut dire « Aucune ».
const trouvees = {};

// Attendre un peu entre deux recherches, pour ne pas surcharger Open Library.
function attendre(millisecondes) {
  return new Promise(function (resolve) {
    setTimeout(resolve, millisecondes);
  });
}

// Le nom de famille, pour une recherche plus large (« Garber » plutôt que « Stéphanie Garber »).
function nomDeFamille(auteur) {
  const mots = auteur.split(" et ")[0].split(" ");
  return mots[mots.length - 1];
}

// Une recherche sur Open Library. Renvoie les numéros de couverture trouvés.
function chercher(parametres) {
  const adresse = RECHERCHE + "?" + parametres + "&limit=10&fields=title,author_name,cover_i,language";
  return fetch(adresse)
    .then(function (reponse) {
      if (!reponse.ok) {
        throw new Error("Open Library répond " + reponse.status);
      }
      return reponse.json();
    })
    .then(function (donnees) {
      const avecCouverture = donnees.docs.filter(function (doc) {
        return doc.cover_i;
      });
      // Les éditions en français d'abord.
      avecCouverture.sort(function (a, b) {
        const aFr = (a.language || []).includes("fre") ? 0 : 1;
        const bFr = (b.language || []).includes("fre") ? 0 : 1;
        return aFr - bFr;
      });
      return avecCouverture.map(function (doc) {
        return doc.cover_i;
      });
    });
}

// Essaie plusieurs recherches, de la plus précise à la plus large.
async function trouverCouvertures(livre, titreCherche) {
  const titreTexte = titreCherche || livre.titre;
  const titre = encodeURIComponent(titreTexte);
  const auteur = encodeURIComponent(nomDeFamille(livre.auteur));
  const essais = [
    "title=" + titre + "&author=" + auteur,
    "q=" + encodeURIComponent(titreTexte + " " + nomDeFamille(livre.auteur))
  ];

  let numeros = [];
  for (const essai of essais) {
    const resultat = await chercher(essai);
    for (const numero of resultat) {
      if (!numeros.includes(numero)) {
        numeros.push(numero);
      }
    }
    if (numeros.length >= 3) {
      break;
    }
    await attendre(300);
  }
  return numeros.slice(0, 8);
}

// Fabrique la ligne d'un livre dans la liste.
function creerLigne(livre) {
  const ligne = document.createElement("li");
  ligne.id = "livre-" + livre.id;

  const image = document.createElement("img");
  image.alt = "";
  image.width = 90;
  image.height = 135;

  const infos = document.createElement("div");
  const titre = document.createElement("strong");
  titre.textContent = livre.titre;
  const auteur = document.createElement("span");
  auteur.textContent = livre.auteur;
  const etat = document.createElement("p");
  etat.className = "etat";
  etat.textContent = "En attente…";

  const boutons = document.createElement("div");
  boutons.className = "boutons";

  const precedente = document.createElement("button");
  precedente.type = "button";
  precedente.textContent = "◀";
  precedente.setAttribute("aria-label", "Couverture précédente pour " + livre.titre);
  precedente.addEventListener("click", function () {
    changer(livre, -1);
  });

  const suivante = document.createElement("button");
  suivante.type = "button";
  suivante.textContent = "▶";
  suivante.setAttribute("aria-label", "Couverture suivante pour " + livre.titre);
  suivante.addEventListener("click", function () {
    changer(livre, 1);
  });

  const aucune = document.createElement("button");
  aucune.type = "button";
  aucune.textContent = "Aucune";
  aucune.setAttribute("aria-label", "Aucune couverture pour " + livre.titre);
  aucune.addEventListener("click", function () {
    trouvees[livre.id].choisie = -1;
    afficherChoix(livre);
  });

  boutons.append(precedente, suivante, aucune);

  // Chercher ce livre avec un autre titre (par exemple le titre anglais).
  const zoneAutre = document.createElement("div");
  zoneAutre.className = "autre-titre";
  const etiquette = document.createElement("label");
  etiquette.htmlFor = "autre-" + livre.id;
  etiquette.textContent = "Autre titre à chercher";
  const champ = document.createElement("input");
  champ.type = "text";
  champ.id = "autre-" + livre.id;
  champ.value = autresTitres[livre.titre] || "";
  const chercherCeLivre = document.createElement("button");
  chercherCeLivre.type = "button";
  chercherCeLivre.textContent = "Chercher";
  chercherCeLivre.addEventListener("click", function () {
    chercherUnLivre(livre);
  });
  zoneAutre.append(etiquette, champ, chercherCeLivre);

  infos.append(titre, auteur, etat, boutons, zoneAutre);
  ligne.append(image, infos);
  return ligne;
}

// Passe à la couverture précédente ou suivante.
function changer(livre, sens) {
  const trouve = trouvees[livre.id];
  if (!trouve || trouve.numeros.length === 0) {
    return;
  }
  let position = trouve.choisie + sens;
  if (position < 0) position = trouve.numeros.length - 1;
  if (position >= trouve.numeros.length) position = 0;
  trouve.choisie = position;
  afficherChoix(livre);
}

// Montre la couverture choisie pour un livre.
function afficherChoix(livre) {
  const ligne = document.getElementById("livre-" + livre.id);
  const image = ligne.querySelector("img");
  const etat = ligne.querySelector(".etat");
  const trouve = trouvees[livre.id];

  if (trouve.choisie === -1 || trouve.numeros.length === 0) {
    // Une image vide et transparente, pour ne pas afficher d'icône d'image cassée.
    image.src = "data:image/gif;base64,R0lGODlhAQABAAAAACw=";
    image.className = "vide";
    etat.textContent = trouve.numeros.length === 0
      ? "Rien trouvé : la couverture dessinée sera gardée."
      : "Aucune : la couverture dessinée sera gardée.";
    return;
  }
  image.className = "";
  const choix = trouve.numeros[trouve.choisie];
  // Un texte = une image de mon dossier (chemin depuis la racine du projet).
  image.src = typeof choix === "number" ? IMAGE + choix + "-M.jpg" : "../" + choix;
  etat.textContent = "Couverture " + (trouve.choisie + 1) + " sur " + trouve.numeros.length;
}

// Cherche un livre : avec l'autre titre s'il y en a un, sinon avec son titre.
async function chercherUnLivre(livre) {
  const ligne = document.getElementById("livre-" + livre.id);
  const autreTitre = document.getElementById("autre-" + livre.id).value.trim();
  ligne.querySelector(".etat").textContent = "Recherche…";

  try {
    const numeros = await trouverCouvertures(livre, autreTitre);
    // Un livre qui a déjà une couverture la garde comme premier choix.
    if (livre.couverture && !numeros.includes(livre.couverture)) {
      numeros.unshift(livre.couverture);
    }
    let choisie = numeros.length > 0 ? 0 : -1;
    if (livre.couverture) {
      choisie = numeros.indexOf(livre.couverture);
    }
    trouvees[livre.id] = { numeros: numeros, choisie: choisie };
  } catch (erreur) {
    console.error(erreur);
    trouvees[livre.id] = { numeros: [], choisie: -1 };
  }
  afficherChoix(livre);
}

// Lance la recherche pour une liste de livres, l'un après l'autre.
async function toutChercher(aChercher) {
  const progression = document.getElementById("progression");
  let fait = 0;

  for (const livre of aChercher) {
    await chercherUnLivre(livre);

    fait++;
    progression.textContent = fait + " livres sur " + aChercher.length;
    await attendre(300);
  }
  progression.textContent = "Terminé : vérifie chaque couverture, puis génère data.json.";
}

// ----- Au chargement -----

fetch("../data.json")
  .then(function (reponse) {
    return reponse.json();
  })
  .then(function (donnees) {
    livres = donnees;
    const liste = document.getElementById("liste");
    let sansCouverture = 0;
    for (const livre of livres) {
      liste.append(creerLigne(livre));
      // Une couverture déjà connue s'affiche tout de suite.
      if (livre.couverture) {
        trouvees[livre.id] = { numeros: [livre.couverture], choisie: 0 };
      } else {
        trouvees[livre.id] = { numeros: [], choisie: -1 };
        sansCouverture++;
      }
      afficherChoix(livre);
    }
    document.getElementById("progression").textContent =
      livres.length + " livres, dont " + sansCouverture + " sans couverture.";
  })
  .catch(function (erreur) {
    console.error(erreur);
    document.getElementById("progression").textContent =
      "Impossible de lire data.json. Ouvre cette page avec Live Server.";
  });

document.getElementById("lancer").addEventListener("click", function () {
  document.getElementById("lancer").disabled = true;
  toutChercher(livres);
});

document.getElementById("lancer-sans").addEventListener("click", function () {
  document.getElementById("lancer-sans").disabled = true;
  const sansCouverture = livres.filter(function (livre) {
    return !livre.couverture;
  });
  toutChercher(sansCouverture);
});

// ----- Générer le nouveau data.json -----

document.getElementById("generer").addEventListener("click", function () {
  const resultat = livres.map(function (livre) {
    const trouve = trouvees[livre.id];
    let couverture = livre.couverture || null;
    if (trouve) {
      couverture = trouve.choisie === -1 ? null : trouve.numeros[trouve.choisie];
    }
    const copie = Object.assign({}, livre);
    copie.couverture = couverture;
    return copie;
  });

  const avec = resultat.filter(function (livre) {
    return livre.couverture !== null;
  }).length;

  document.getElementById("resultat").value = JSON.stringify(resultat, null, 2);
  document.getElementById("copier").hidden = false;
  document.getElementById("message").textContent =
    avec + " livres sur " + resultat.length + " ont une couverture.";
});

document.getElementById("copier").addEventListener("click", function () {
  const texte = document.getElementById("resultat").value;
  navigator.clipboard.writeText(texte).then(function () {
    document.getElementById("message").textContent =
      "Copié ! Colle-le à la place de tout le contenu de data.json.";
  });
});
