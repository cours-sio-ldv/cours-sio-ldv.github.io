/* Bouton « Télécharger en PDF » : ouvre la fenêtre d'impression du navigateur,
   où l'on choisit « Enregistrer au format PDF ». */
(function () {
  function addButton() {
    var inner = document.querySelector(".md-content__inner");
    if (!inner || inner.querySelector(".dc-pdf")) return;

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dc-pdf";
    btn.textContent = "Télécharger en PDF";
    btn.title = "Ouvre la fenêtre d'impression : choisir « Enregistrer au format PDF »";
    btn.addEventListener("click", function () { window.print(); });
    inner.insertBefore(btn, inner.firstChild);
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(addButton);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addButton);
  } else {
    addButton();
  }

  /* Les blocs repliables (corrections d'exercices...) sont dépliés dans le PDF,
     puis refermés après l'impression. */
  window.addEventListener("beforeprint", function () {
    document.querySelectorAll("details:not([open])").forEach(function (d) {
      d.setAttribute("open", "");
      d.setAttribute("data-dc-reopen", "");
    });
  });

  window.addEventListener("afterprint", function () {
    document.querySelectorAll("details[data-dc-reopen]").forEach(function (d) {
      d.removeAttribute("open");
      d.removeAttribute("data-dc-reopen");
    });
  });
})();
