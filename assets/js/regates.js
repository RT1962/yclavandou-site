/* ============================================================
   CALENDRIER DES RÉGATES — c'est ici qu'on met à jour les manches.

   Pour chaque manche :
   - date        : date de la manche, au format AAAA-MM-JJ
   - limite      : date limite d'inscription, au format AAAA-MM-JJ
   - resultats   : laisser "" tant qu'il n'y a pas de résultats.
                   Pour publier les résultats : déposer le PDF dans
                   assets/docs/ puis écrire son chemin, par exemple
                   "assets/docs/resultats-manche-1.pdf".

   Les manches passées s'affichent automatiquement en grisé,
   et la prochaine manche est mise en avant (aussi sur l'accueil).
   ============================================================ */

var CHALLENGE = {
  titre: "Challenge de la Baie 2026-2027",
  inscription: "https://nvi-ins.fr/INS_REGATE?Club=YCL",
};

var LIEUX = {
  lavandou: { nom: "YC Lavandou / EVM Lavandou", adresse: "Quai Gabriel Péri, 83980 Le Lavandou" },
  bormes:   { nom: "CV Bormes", adresse: "Bd du Port, 83230 Bormes-les-Mimosas" },
  finale:   { nom: "YC Lavandou / EVM Lavandou – CV Bormes", adresse: "Quai Gabriel Péri, 83980 Le Lavandou" },
};

var MANCHES = [
  { nom: "Manche 1", date: "2026-10-11", limite: "2026-10-08", lieu: LIEUX.lavandou },
  { nom: "Manche 2", date: "2026-11-08", limite: "2026-11-05", lieu: LIEUX.lavandou },
  { nom: "Manche 3", date: "2026-12-13", limite: "2026-12-10", lieu: LIEUX.bormes },
  { nom: "Manche 4", date: "2027-01-17", limite: "2027-01-14", lieu: LIEUX.bormes },
  { nom: "Manche 5", date: "2027-02-14", limite: "2027-02-11", lieu: LIEUX.bormes },
  { nom: "Manche 6", date: "2027-03-14", limite: "2027-03-11", lieu: LIEUX.lavandou },
  { nom: "Finale",   date: "2027-04-10", limite: "2027-04-08", lieu: LIEUX.finale },
];

/* Valeurs communes à toutes les manches (modifiables manche par manche
   en ajoutant la même clé dans la ligne de la manche). */
var PAR_DEFAUT = {
  accueil: "Petit-déjeuner à 9h00",
  briefing: "10h00",
  depart: "11h00",
  limiteHeure: "12h00",
  instructions: "assets/docs/instructions-de-course.pdf",
  resultats: "",
};

/* ------------------------------------------------------------
   Rien à modifier en dessous de cette ligne.
   ------------------------------------------------------------ */

(function () {
  var MOIS = ["janv.", "févr.", "mars", "avril", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

  function versDate(texte) {
    var p = texte.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }
  function dateLongue(texte) {
    return versDate(texte).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  }
  function dateCourte(texte) {
    return versDate(texte).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "2-digit" });
  }
  function echapper(t) {
    return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }

  var aujourdhui = new Date();
  aujourdhui.setHours(0, 0, 0, 0);

  var manches = MANCHES.map(function (m) {
    var x = {};
    for (var k in PAR_DEFAUT) x[k] = PAR_DEFAUT[k];
    for (var j in m) x[j] = m[j];
    x.passee = versDate(x.date) < aujourdhui;
    x.inscriptionsCloses = versDate(x.limite) < aujourdhui;
    return x;
  });
  var prochaine = manches.filter(function (m) { return !m.passee; })[0] || null;

  function boutons(m) {
    var h = '<a class="bouton petit contour" href="' + echapper(m.instructions) + '" target="_blank" rel="noopener">Instructions de course</a>';
    if (!m.passee && !m.inscriptionsCloses) {
      h += '<a class="bouton petit rouge" href="' + echapper(CHALLENGE.inscription) + '" target="_blank" rel="noopener">S’inscrire</a>';
    }
    if (m.resultats) {
      h += '<a class="bouton petit" href="' + echapper(m.resultats) + '" target="_blank" rel="noopener">Résultats</a>';
    } else {
      h += '<span class="bouton petit" aria-disabled="true">Résultats à venir</span>';
    }
    return h;
  }

  function carteManche(m) {
    var d = versDate(m.date);
    var etiquette = "";
    if (m === prochaine) etiquette = '<span class="etiquette">Prochaine manche</span>';
    else if (m.passee) etiquette = '<span class="etiquette">Terminée</span>';
    var limite = m.inscriptionsCloses && !m.passee
      ? '<span class="etiquette rouge">Inscriptions closes</span>'
      : "le " + dateCourte(m.limite) + " à " + echapper(m.limiteHeure);

    return (
      '<li class="manche' + (m.passee ? " passee" : "") + (m === prochaine ? " prochaine" : "") + '">' +
        '<div class="manche-date" aria-hidden="true">' +
          '<span class="jour">' + d.getDate() + "</span>" +
          '<span class="mois">' + MOIS[d.getMonth()] + "</span>" +
          '<span class="annee">' + d.getFullYear() + "</span>" +
        "</div>" +
        "<div>" +
          "<h3>" + echapper(m.nom) + " " + etiquette + "</h3>" +
          '<p class="texte-doux" style="margin:0">' + dateLongue(m.date) + "</p>" +
          "<dl>" +
            "<dt>Lieu</dt><dd><strong>" + echapper(m.lieu.nom) + "</strong> — " + echapper(m.lieu.adresse) + "</dd>" +
            "<dt>Accueil</dt><dd>" + echapper(m.accueil) + "</dd>" +
            "<dt>Briefing</dt><dd>" + echapper(m.briefing) + "</dd>" +
            "<dt>Premier départ</dt><dd>" + echapper(m.depart) + "</dd>" +
            "<dt>Inscription</dt><dd>" + limite + "</dd>" +
          "</dl>" +
          '<div class="actions">' + boutons(m) + "</div>" +
        "</div>" +
      "</li>"
    );
  }

  /* Page Régates : liste complète */
  var liste = document.getElementById("liste-manches");
  if (liste) liste.innerHTML = manches.map(carteManche).join("");

  /* Accueil : carte de la prochaine manche */
  var carte = document.getElementById("prochaine-manche");
  if (carte) {
    if (!prochaine) { carte.remove(); return; }
    carte.innerHTML =
      '<img class="carte-media" src="assets/img/flotte.jpg" alt="" loading="lazy" width="2000" height="1129">' +
      '<div class="carte-corps">' +
        '<span class="surtitre">' + echapper(CHALLENGE.titre) + "</span>" +
        "<h3>" + echapper(prochaine.nom) + "</h3>" +
        '<p class="meta"><strong>' + dateLongue(prochaine.date) + "</strong>, premier départ à " + echapper(prochaine.depart) + "</p>" +
        '<p class="meta">' + echapper(prochaine.lieu.nom) + "</p>" +
        '<div class="actions">' +
          (prochaine.inscriptionsCloses ? "" : '<a class="bouton petit rouge" href="' + echapper(CHALLENGE.inscription) + '" target="_blank" rel="noopener">S’inscrire</a>') +
          '<a class="bouton petit contour" href="regates.html">Toutes les manches</a>' +
        "</div>" +
      "</div>";
  }
})();
