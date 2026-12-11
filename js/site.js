// Comportements de la page : statut ouvert ou fermé, fermetures à venir,
// tableau du menu, caisse (ticket avec taxes) et fontaine à essences.
// Les données viennent de js/donnees.js (window.WILENSKY).

const W = window.WILENSKY;
const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

function argent(montant) {
  return montant.toFixed(2).replace(".", ",") + " $";
}

// ---------- Heure de Montréal ----------

// Date et heure actuelles à Montréal, peu importe le fuseau du visiteur.
function maintenantMontreal() {
  const morceaux = {};
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Montreal", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hour12: false, weekday: "short",
  }).formatToParts(new Date()).forEach(function (p) { morceaux[p.type] = p.value; });
  const jourSemaine = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(morceaux.weekday);
  return {
    iso: `${morceaux.year}-${morceaux.month}-${morceaux.day}`,
    jourSemaine: jourSemaine,
    heure: Number(morceaux.hour) % 24 + Number(morceaux.minute) / 60,
  };
}

function fermetureDu(iso) {
  return W.fermetures.find(function (f) { return iso >= f.debut && iso <= f.fin; }) || null;
}

function dateLisible(iso) {
  const morceaux = iso.split("-").map(Number);
  const jour = morceaux[2] === 1 ? "1er" : String(morceaux[2]);
  return `${jour} ${MOIS[morceaux[1] - 1]} ${morceaux[0]}`;
}

// Prochain jour ouvert après la date donnée (cherche sur 60 jours).
function prochainJourOuvert(iso) {
  const date = new Date(iso + "T12:00:00");
  for (let i = 1; i <= 60; i++) {
    date.setDate(date.getDate() + 1);
    const candidat = date.toISOString().slice(0, 10);
    if (W.joursOuverts.includes(date.getDay()) && !fermetureDu(candidat)) {
      return i === 1 ? "demain" : `${JOURS[date.getDay()]} ${dateLisible(candidat).replace(/ \d{4}$/, "")}`;
    }
  }
  return "bientôt";
}

function afficherStatut() {
  const ici = maintenantMontreal();
  const fermeture = fermetureDu(ici.iso);
  const jourOuvert = W.joursOuverts.includes(ici.jourSemaine) && !fermeture;
  const ouvert = jourOuvert && ici.heure >= W.ouverture && ici.heure < W.fermeture;

  let court;
  let long;
  if (ouvert) {
    court = "Ouvert jusqu'à 16 h";
    long = "En ce moment, c'est ouvert jusqu'à 16 h.";
  } else if (jourOuvert && ici.heure < W.ouverture) {
    court = "Ouvre à 10 h";
    long = "Fermé pour l'instant : ça ouvre à 10 h aujourd'hui.";
  } else {
    const raison = fermeture ? ` (${fermeture.nom.toLowerCase()})` : "";
    court = `Fermé, rouvre ${prochainJourOuvert(ici.iso)}`;
    long = `En ce moment, c'est fermé${raison}. On rouvre ${prochainJourOuvert(ici.iso)} à 10 h.`;
  }
  const pastille = document.querySelector("[data-statut]");
  pastille.classList.add(ouvert ? "ouvert" : "ferme");
  document.querySelector("[data-statut-texte]").textContent = court;
  document.querySelector("[data-statut-long]").textContent = long;

  // Seulement les fermetures qui ne sont pas encore passées
  const aVenir = W.fermetures.filter(function (f) { return f.fin >= ici.iso; }).slice(0, 4);
  document.querySelector("[data-fermetures]").innerHTML = aVenir.length
    ? aVenir.map(function (f) {
      const quand = f.debut === f.fin ? dateLisible(f.debut) : `du ${dateLisible(f.debut).replace(/ \d{4}$/, "")} au ${dateLisible(f.fin)}`;
      return `<li>${quand}<span>${f.nom}</span></li>`;
    }).join("")
    : "<li>Aucune fermeture annoncée</li>";
}

// ---------- Tableau du menu ----------

function afficherMenu() {
  const tableau = document.querySelector("[data-menu]");
  tableau.innerHTML = W.menu.map(function (categorie) {
    const articles = categorie.articles.map(function (a) {
      const vedette = a.id === "special" ? " vedette" : "";
      const note = a.note ? `<span class="article-note">${a.note}</span>` : "";
      return `<button class="article${vedette}" type="button" data-article="${a.id}" aria-label="Ajouter ${a.nom} à la caisse, ${argent(a.prix)}">
        <span class="article-nom">${a.nom}</span><span class="article-prix">${argent(a.prix)}</span>${note}</button>`;
    }).join("");
    return `<div class="categorie"><h3>${categorie.titre}</h3>${articles}</div>`;
  }).join("");

  document.querySelector("[data-prix-special]").textContent = argent(W.menu[0].articles[0].prix);
  document.querySelector("[data-prix-regulier]").textContent = argent(W.sodaRegulier);
  document.querySelector("[data-prix-grand]").textContent = argent(W.sodaGrand);
}

// ---------- La caisse ----------

const commande = [];
const ticketMessage = document.querySelector("[data-ticket-message]");

function trouverArticle(id) {
  for (const categorie of W.menu) {
    const article = categorie.articles.find(function (a) { return a.id === id; });
    if (article) return article;
  }
  return null;
}

// Les deux règles de la maison, répétées gentiment à la caisse.
const REFUS = {
  couper: "Non. Le Spécial n'est jamais coupé. C'est comme ça depuis 1932.",
  moutarde: "Non. Le Spécial n'est jamais sans moutarde. Ne vous posez pas de questions.",
};

function refuser(cle) {
  ticketMessage.textContent = REFUS[cle];
  const ticket = document.querySelector(".ticket");
  ticket.classList.remove("secoue");
  void ticket.offsetWidth; // relance l'animation
  ticket.classList.add("secoue");
}

function afficherTicket() {
  const lignes = document.querySelector("[data-ticket-lignes]");
  lignes.innerHTML = commande.map(function (ligne, i) {
    const options = ligne.estSpecial
      ? `<span class="ticket-options"><button type="button" data-refus="couper">Couper en deux</button><button type="button" data-refus="moutarde">Sans moutarde</button><button class="ticket-retirer" type="button" data-retirer="${i}">Retirer</button></span>`
      : `<span class="ticket-options"><button class="ticket-retirer" type="button" data-retirer="${i}">Retirer</button></span>`;
    return `<li><span>${ligne.nom.toUpperCase()}</span><span>${argent(ligne.prix)}</span>${options}</li>`;
  }).join("");

  let sousTotal = 0;
  commande.forEach(function (ligne) { sousTotal += ligne.prix; });
  const tps = sousTotal * W.tps;
  const tvq = sousTotal * W.tvq;
  document.querySelector("[data-ticket-vide]").hidden = commande.length > 0;
  document.querySelector("[data-ticket-totaux]").hidden = commande.length === 0;
  document.querySelector("[data-sous-total]").textContent = argent(sousTotal);
  document.querySelector("[data-tps]").textContent = argent(tps);
  document.querySelector("[data-tvq]").textContent = argent(tvq);
  document.querySelector("[data-total]").textContent = argent(sousTotal + tps + tvq);

  // Au téléphone, le ticket est plus bas : un rappel du total reste visible
  const mini = document.querySelector("[data-caisse-mini]");
  mini.hidden = commande.length === 0;
  document.querySelector("[data-caisse-mini-total]").textContent = `${commande.length} article${commande.length > 1 ? "s" : ""}, ${argent(sousTotal + tps + tvq)}`;
}

function ajouter(ligne) {
  commande.push(ligne);
  ticketMessage.textContent = "";
  afficherTicket();
}

function brancherCaisse() {
  const ici = maintenantMontreal();
  document.querySelector("[data-ticket-date]").textContent = dateLisible(ici.iso).toUpperCase();

  document.querySelector("[data-menu]").addEventListener("click", function (e) {
    const bouton = e.target.closest("[data-article]");
    if (!bouton) return;
    const article = trouverArticle(bouton.dataset.article);
    ajouter({ nom: article.nom.replace("®", ""), prix: article.prix, estSpecial: article.id.startsWith("special") });
  });

  document.querySelector("[data-ticket-lignes]").addEventListener("click", function (e) {
    const refus = e.target.closest("[data-refus]");
    if (refus) {
      refuser(refus.dataset.refus);
      return;
    }
    const retirer = e.target.closest("[data-retirer]");
    if (retirer) {
      commande.splice(Number(retirer.dataset.retirer), 1);
      ticketMessage.textContent = "";
      afficherTicket();
    }
  });

  document.querySelector("[data-vider]").addEventListener("click", function () {
    commande.length = 0;
    ticketMessage.textContent = "";
    afficherTicket();
  });
}

// ---------- La fontaine : une ou deux essences ----------

function brancherFontaine() {
  const zone = document.querySelector("[data-essences]");
  const diete = document.querySelector("[data-diete]");
  let choisies = [];

  function afficherEssences() {
    const liste = diete.checked ? W.essencesDiete : W.essences;
    choisies = choisies.filter(function (nom) { return liste.includes(nom); });
    zone.innerHTML = liste.map(function (nom) {
      return `<button class="essence" type="button" data-essence="${nom}" aria-pressed="${choisies.includes(nom)}">${nom}</button>`;
    }).join("");
  }

  zone.addEventListener("click", function (e) {
    const bouton = e.target.closest("[data-essence]");
    if (!bouton) return;
    const nom = bouton.dataset.essence;
    if (choisies.includes(nom)) {
      choisies = choisies.filter(function (n) { return n !== nom; });
    } else {
      // Deux essences au plus : la plus ancienne laisse sa place
      choisies.push(nom);
      if (choisies.length > 2) choisies.shift();
    }
    afficherEssences();
  });
  diete.addEventListener("change", afficherEssences);

  document.querySelectorAll("[data-soda]").forEach(function (bouton) {
    bouton.addEventListener("click", function () {
      if (choisies.length === 0) {
        ticketMessage.textContent = "Choisissez d'abord une essence à la fontaine.";
        return;
      }
      const taille = bouton.dataset.soda === "grand" ? "grand" : "régulier";
      const prix = taille === "grand" ? W.sodaGrand : W.sodaRegulier;
      const nom = `Soda ${choisies.join(" et ").toLowerCase()}${diete.checked ? " diète" : ""}, ${taille}`;
      ajouter({ nom: nom, prix: prix, estSpecial: false });
    });
  });

  afficherEssences();
}

// Le rappel du total se cache quand le ticket lui-même est à l'écran.
function cacherMiniQuandTicketVisible() {
  const mini = document.querySelector("[data-caisse-mini]");
  new IntersectionObserver(function (entrees) {
    mini.style.visibility = entrees[0].isIntersecting ? "hidden" : "visible";
  }).observe(document.querySelector(".ticket"));
}

afficherStatut();
afficherMenu();
cacherMiniQuandTicketVisible();
brancherCaisse();
brancherFontaine();
afficherTicket();
