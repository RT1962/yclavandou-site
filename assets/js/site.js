/* Yacht Club du Lavandou — petits comportements du site */
(function () {
  /* Menu mobile */
  var bouton = document.querySelector(".nav-bouton");
  var nav = document.getElementById("navigation");
  if (bouton && nav) {
    bouton.addEventListener("click", function () {
      var ouvert = nav.classList.toggle("ouvert");
      bouton.setAttribute("aria-expanded", ouvert ? "true" : "false");
    });
  }

  /* Année du pied de page */
  document.querySelectorAll("[data-annee]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* Copier l'IBAN */
  document.querySelectorAll("[data-copier]").forEach(function (b) {
    b.addEventListener("click", function () {
      var texte = b.getAttribute("data-copier");
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(texte).then(function () {
        var avant = b.textContent;
        b.textContent = "Copié !";
        setTimeout(function () { b.textContent = avant; }, 1800);
      });
    });
  });

  /* Formulaire de contact
     - Si data-endpoint est rempli (ex. https://formspree.io/f/xxxxxx),
       le message est envoyé directement par ce service.
     - Sinon, la messagerie du visiteur s'ouvre avec le message pré-rempli. */
  var form = document.getElementById("formulaire-contact");
  if (form) {
    var statut = form.querySelector(".formulaire-statut");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.querySelector('[name="_gotcha"]').value) return; // anti-spam
      var d = new FormData(form);
      var endpoint = form.getAttribute("data-endpoint");

      if (!endpoint) {
        var sujet = "Message du site — " + d.get("prenom") + " " + d.get("nom");
        var corps = d.get("message") + "\n\n— " + d.get("prenom") + " " + d.get("nom") + " (" + d.get("email") + ")";
        window.location.href = "mailto:" + form.getAttribute("data-destinataire") +
          "?subject=" + encodeURIComponent(sujet) + "&body=" + encodeURIComponent(corps);
        return;
      }

      statut.className = "formulaire-statut";
      statut.textContent = "Envoi en cours…";
      fetch(endpoint, { method: "POST", body: d, headers: { Accept: "application/json" } })
        .then(function (r) {
          if (!r.ok) throw new Error();
          form.reset();
          statut.className = "formulaire-statut ok";
          statut.textContent = "Merci ! Votre message a bien été envoyé.";
        })
        .catch(function () {
          statut.className = "formulaire-statut erreur";
          statut.textContent = "L'envoi a échoué. Écrivez-nous directement à " + form.getAttribute("data-destinataire") + ".";
        });
    });
  }
})();
