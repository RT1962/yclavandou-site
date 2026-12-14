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

  var o = document.getElementById("apero-o");
  if (o) o.addEventListener("click", function () { window.location.href = "simulations.html"; });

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

  /* Boutons « S'inscrire » : le site NVI met quelques secondes à répondre.
     Au clic, le bouton affiche « Ouverture du site NVI » avec une roue,
     et un second clic pendant ce temps n'ouvre pas un deuxième onglet. */
  var enCours = [];
  function retablir(a) {
    if (!a.hasAttribute("data-texte")) return;
    a.textContent = a.getAttribute("data-texte");
    a.removeAttribute("data-texte");
    a.classList.remove("chargement");
    a.removeAttribute("aria-busy");
  }
  function retablirTout() { enCours.forEach(retablir); enCours = []; }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-nvi]");
    if (!a) return;
    if (a.classList.contains("chargement")) { e.preventDefault(); return; }
    a.setAttribute("data-texte", a.textContent);
    a.classList.add("chargement");
    a.setAttribute("aria-busy", "true");
    a.innerHTML = '<span class="roue" aria-hidden="true"></span>Ouverture du site NVI';
    enCours.push(a);
    setTimeout(function () { retablir(a); }, 8000);
  });
  /* Retour sur notre onglet (ou page restaurée par « Précédent ») : on remet le bouton. */
  document.addEventListener("visibilitychange", function () { if (!document.hidden) setTimeout(retablirTout, 600); });
  window.addEventListener("pageshow", retablirTout);

  /* Formulaire de contact
     Le message est transmis par FormSubmit (adresse dans data-endpoint).
     En cas de succès : le formulaire est remis à zéro et une fenêtre
     de remerciement s'affiche. */
  var form = document.getElementById("formulaire-contact");
  if (form) {
    var statut = form.querySelector(".formulaire-statut");
    var bouton = form.querySelector('button[type="submit"]');
    var merci = document.getElementById("merci");
    var destinataire = form.getAttribute("data-destinataire");

    function afficherMerci() {
      if (merci && typeof merci.showModal === "function") {
        merci.showModal();
      } else {
        statut.className = "formulaire-statut ok";
        statut.textContent = "Merci ! Votre message a bien été envoyé.";
      }
    }
    function afficherErreur() {
      statut.className = "formulaire-statut erreur";
      statut.textContent = "L'envoi a échoué. Réessayez dans un instant, ou écrivez-nous directement à " + destinataire + ".";
    }

    if (merci) {
      merci.addEventListener("click", function (e) { if (e.target === merci) merci.close(); });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.querySelector('[name="_honey"]').value) return; // robot : on ignore
      if (!form.checkValidity()) { form.reportValidity(); return; }

      var d = new FormData(form);
      d.set("_replyto", d.get("email"));
      statut.className = "formulaire-statut";
      statut.textContent = "Envoi en cours…";
      bouton.disabled = true;

      fetch(form.getAttribute("data-endpoint"), { method: "POST", body: d, headers: { Accept: "application/json" } })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          var succes = res.ok && (res.j.success === true || res.j.success === "true");
          if (!succes) throw new Error(res.j && res.j.message);
          form.reset();
          statut.textContent = "";
          afficherMerci();
        })
        .catch(afficherErreur)
        .then(function () { bouton.disabled = false; });
    });
  }
})();
