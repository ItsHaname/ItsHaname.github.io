// Accueil : les câbles entre la photo et les rubriques, et la démonstration de push_swap.
{
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- Câbles ---
  const svg = document.querySelector(".cables"), photo = document.querySelector(".intro img");
  const cartes = [...document.querySelectorAll(".portes a")], NS = "http://www.w3.org/2000/svg";
  const el = (nom, attrs) => { const e = document.createElementNS(NS, nom); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
  let cables = [];
  const tracer = () => {
    const o = svg.getBoundingClientRect();
    if (!o.width) return;
    const p = photo.getBoundingClientRect(), r = photo.offsetWidth / 2;
    const cx = p.left + p.width / 2 - o.left, cy = p.top + p.height / 2 - o.top;
    svg.replaceChildren(); cables = [];
    cartes.forEach((c, i) => {
      const b = c.getBoundingClientRect(), x = b.left + b.width / 2 - o.left, y = b.top - o.top;
      const angle = (128 - i * 26) * Math.PI / 180;            // départ réparti sous la photo
      const sx = cx + Math.cos(angle) * (r - 4), sy = cy + Math.sin(angle) * (r - 4);
      const creux = Math.max(40, y - sy);
      const d = `M${sx} ${sy}C${sx + (x - sx) * .12} ${sy + creux * 1.05} ${x} ${y - 84 + i * 8} ${x} ${y - 12}`;
      const path = el("path", { d, pathLength: 1 });
      svg.append(path, el("rect", { x: x - 9, y: y - 14, width: 18, height: 14, rx: 3 }));
      if (!calme) {
        const signal = el("circle", { r: 6 });
        signal.style.cssText = `offset-path:path("${d}");offset-rotate:0deg;opacity:0`;
        svg.append(signal);
        signal.animate([
          { offsetDistance: "0%", opacity: 0 }, { opacity: 1, offset: .04 }, { opacity: 1, offset: .38 },
          { offsetDistance: "100%", opacity: 0, offset: .42 }, { offsetDistance: "100%", opacity: 0 }
        ], { duration: 6000, delay: 1600 + i * 1100, iterations: Infinity });
      }
      cables.push(path);
    });
  };
  cartes.forEach((c, i) => {
    const allumer = v => () => cables[i] && cables[i].classList.toggle("actif", v);
    c.addEventListener("mouseenter", allumer(true)); c.addEventListener("mouseleave", allumer(false));
    c.addEventListener("focus", allumer(true)); c.addEventListener("blur", allumer(false));
  });
  // Mesure sans l'animation d'entrée de la photo, qui changerait sa taille.
  const mesurer = () => { photo.style.animation = "none"; tracer(); photo.style.animation = ""; };
  mesurer();
  document.fonts.ready.then(() => { photo.getAnimations().forEach(a => a.finish()); tracer(); });
  addEventListener("resize", tracer);
  document.querySelector(".langue").addEventListener("click", tracer);

  // --- push_swap : tri radix avec deux piles (pb, pa, ra) ---
  const toile = document.getElementById("tri"), ctx = toile.getContext("2d"), compteur = document.getElementById("ops");
  const N = 64;
  let a = [], b = [], ops = [], n = 0, boucle = 0;
  const melanger = () => { const t = [...Array(N).keys()]; for (let i = N - 1; i; i--) { const j = Math.random() * (i + 1) | 0; [t[i], t[j]] = [t[j], t[i]]; } return t; };
  const jouer = (op, x, y) => { if (op === "pb") y.unshift(x.shift()); else if (op === "pa") x.unshift(y.shift()); else x.push(x.shift()); };
  const planifier = t => {
    const x = [...t], y = [], liste = [], faire = op => { liste.push(op); jouer(op, x, y); };
    for (let bit = 0; 1 << bit < N; bit++) {
      for (let i = 0; i < N; i++) faire(x[0] >> bit & 1 ? "ra" : "pb");
      while (y.length) faire("pa");
    }
    return liste;
  };
  const dessiner = () => {
    const l = toile.clientWidth, h = toile.clientHeight, d = devicePixelRatio || 1;
    if (toile.width !== Math.round(l * d)) { toile.width = Math.round(l * d); toile.height = Math.round(h * d); }
    ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, l, h);
    const col = (l - 24) / 2, pas = h / N;
    [a, b].forEach((pile, k) => pile.forEach((v, i) => {
      const t = v / (N - 1);
      ctx.fillStyle = `rgb(${238 - 69 * t},${159 + 57 * t},${174 + 38 * t})`; // du rose au turquoise
      ctx.fillRect(k * (col + 24), i * pas, 8 + (col - 8) * t, Math.max(1, pas - 1.2));
    }));
    compteur.textContent = n;
  };
  const avancer = () => {
    if (n < ops.length) jouer(ops[n++], a, b);
    dessiner();
    boucle = n < ops.length ? requestAnimationFrame(avancer) : 0;
  };
  const lancer = () => {
    cancelAnimationFrame(boucle); a = melanger(); b = []; ops = planifier(a); n = 0;
    if (calme) { ops.forEach(op => jouer(op, a, b)); n = ops.length; dessiner(); } else avancer();
  };
  a = melanger(); dessiner();
  new IntersectionObserver((e, obs) => { if (e[0].isIntersecting) { obs.disconnect(); lancer(); } }, { threshold: .4 }).observe(toile);
  document.getElementById("rejouer").addEventListener("click", lancer);
  addEventListener("resize", dessiner);
}
