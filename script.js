// Cyberia : langue FR/EN et onglets. Sans JavaScript, tout reste lisible.
{
  const root = document.documentElement, btn = document.querySelector(".langue");
  // Même clé "lang" que Born2beroot et la Piscine Python : la langue suit d'un site à l'autre.
  const texte = () => {
    const fr = root.lang === "fr";
    btn.textContent = fr ? "EN" : "FR";
    btn.setAttribute("aria-label", fr ? "Switch to English" : "Passer en français");
  };
  texte();
  btn.addEventListener("click", () => {
    root.lang = root.lang === "fr" ? "en" : "fr";
    try { localStorage.setItem("lang", root.lang); } catch (e) {}
    texte();
  });

  // Onglets : un lien #id n'affiche que sa section ; #tout les affiche toutes.
  const barre = document.querySelector("[data-onglets]");
  if (barre) {
    const liens = [...barre.querySelectorAll("a")], ids = liens.map(a => a.hash.slice(1));
    const montrer = () => {
      const id = ids.includes(location.hash.slice(1)) ? location.hash.slice(1) : ids[0];
      liens.forEach(a => a.hash === "#" + id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
      ids.forEach(i => { const s = document.getElementById(i); if (s) s.hidden = id !== "tout" && i !== id; });
    };
    liens.forEach(a => a.addEventListener("click", e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault(); history.replaceState(null, "", a.hash); montrer();
    }));
    addEventListener("hashchange", montrer);
    montrer();
  }
}
