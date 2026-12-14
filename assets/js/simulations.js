/* ============================================================
   SIMULATIONS — une ligne par tuile.

   - titre       : nom affiché sur la tuile
   - description : une phrase (facultatif)
   - lien        : page à ouvrir, par exemple "simulations/depart.html"
   - image       : vignette, par exemple "assets/img/depart.jpg" (facultatif)

   Exemple :
   { titre: "Départ de régate", description: "…", lien: "simulations/depart.html", image: "assets/img/depart.jpg" },
   ============================================================ */

var SIMULATIONS = [
  { titre: "Marque au vent", description: "Trois voiliers, une bouée : qui doit s'écarter ? Décide, puis passe devant le jury.", lien: "simulations/marque-au-vent.html", image: "assets/img/simu-marque-au-vent.jpg" },
  { titre: "Mayday, Pan-Pan, Sécurité", description: "Choisis le bon niveau d'urgence, sers-toi de la VHF et réponds au CROSS.", lien: "simulations/mayday-pan-pan-securite.html", image: "assets/img/simu-mayday.jpg" },
  { titre: "Check-list Mystère", description: "Huit anomalies se cachent à bord. Trouve-les avant de larguer les amarres.", lien: "simulations/check-list-mystere.html", image: "assets/img/simu-check-list.jpg" },
  { titre: "Quart de nuit", description: "De minuit à 4 heures, la veille, c'est toi : repère et identifie les feux des navires.", lien: "simulations/quart-de-nuit.html", image: "assets/img/simu-quart-de-nuit.jpg" },
  { titre: "Dépressions et anticyclones", description: "Déplace les centres d'action et regarde le vent tourner et forcir.", lien: "simulations/depressions-anticyclones.html", image: "assets/img/simu-depressions.jpg" },
];

/* Rien à modifier en dessous de cette ligne. */
(function () {
  var grille = document.getElementById("liste-simulations");
  if (!grille || !SIMULATIONS.length) return;

  function el(balise, classe, texte) {
    var n = document.createElement(balise);
    if (classe) n.className = classe;
    if (texte) n.textContent = texte;
    return n;
  }

  grille.textContent = "";
  SIMULATIONS.forEach(function (s) {
    var tuile = el("a", "carte tuile");
    tuile.href = s.lien;
    if (s.image) {
      var img = el("img", "carte-media");
      img.src = s.image;
      img.alt = "";
      img.loading = "lazy";
      tuile.appendChild(img);
    }
    var corps = el("div", "carte-corps");
    corps.appendChild(el("h2", "", s.titre));
    if (s.description) corps.appendChild(el("p", "meta", s.description));
    tuile.appendChild(corps);
    grille.appendChild(tuile);
  });
})();
