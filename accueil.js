// Accueil : les signaux sur les fils électriques, et la démonstration de push_swap.
{
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- Signaux qui circulent sur les fils ---
  if (!calme) document.querySelectorAll(".fil .long").forEach((fil, i) => {
    if (i % 2) return;
    const s = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    s.setAttribute("r", 5); s.setAttribute("class", "signal");
    s.style.cssText = `offset-path:path("${fil.getAttribute("d")}");offset-rotate:0deg`;
    fil.parentNode.append(s);
    s.animate([{ offsetDistance: "0%" }, { offsetDistance: "100%" }], { duration: 11000 + i * 1700, delay: -4000 * i - 5000, iterations: Infinity });
  });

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
