// Cyberia : langue FR/EN et transition vers les sous-réseaux (sites de projets).
{
  // Même clé "lang" que le site Born2beroot : même domaine, donc la langue choisie suit d'un site à l'autre.
  const root = document.documentElement;
  const btn = document.querySelector(".lang");
  let lang = "fr";
  try { lang = localStorage.getItem("lang") || ((navigator.language || "").toLowerCase().startsWith("fr") ? "fr" : "en"); } catch (e) {}
  const apply = () => {
    root.lang = lang;
    btn.textContent = lang === "fr" ? "EN" : "FR";
    btn.setAttribute("aria-label", lang === "fr" ? "Switch to English" : "Passer en français");
  };
  apply();
  btn.addEventListener("click", () => {
    lang = lang === "fr" ? "en" : "fr";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    apply();
  });

  // Un lien data-jump affiche la petite console de connexion, puis ouvre le site.
  // Sans JavaScript, c'est un lien normal.
  const jump = document.querySelector(".jump");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("[data-jump]").forEach(a => a.addEventListener("click", e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // nouvel onglet : pas d'animation
    e.preventDefault();
    jump.hidden = false;
    jump.querySelector("a").focus();
    setTimeout(() => { try { location.href = a.href; } catch (err) {} }, calm ? 300 : 1600);
  }));
  jump.addEventListener("click", e => { if (e.target === jump) jump.hidden = true; });
  addEventListener("keydown", e => { if (e.key === "Escape") jump.hidden = true; });
}
