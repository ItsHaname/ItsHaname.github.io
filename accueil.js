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

  // --- Oiseaux posés sur le fil du haut ; ils s'envolent quand le pointeur approche ---
  const fil = document.querySelector(".fil .long"), ciel = document.querySelector(".ciel");
  const poser = x => { // point du fil à l'abscisse x
    let a = 0, b = fil.getTotalLength(), p;
    for (let i = 0; i < 24; i++) { p = fil.getPointAtLength((a + b) / 2); p.x < x ? a = (a + b) / 2 : b = (a + b) / 2; }
    return p;
  };
  const oiseaux = [-262, -236, -214, -120, 96, 121, 262].map((x, i) => {
    const p = poser(x), g = document.createElementNS("http://www.w3.org/2000/svg", "g"), sens = i % 3 ? 1 : -1;
    g.setAttribute("class", "oiseau"); g.setAttribute("transform", `translate(${p.x} ${p.y})`);
    g.innerHTML = `<g><g transform="scale(${sens * 1.15} 1.15)"><path class="corps" d="M-13 1L-5 -6C-3 -11 1 -14 4 -14C5 -17 10 -17 11 -13L14.500 -12L11 -10.500C11 -5 6 0 0 0C-3 0 -5 -1 -7 -2Z"/><path class="ailes" d="M-13 -13Q-6 -20 0 -10Q6 -20 13 -13"/></g></g>`;
    fil.parentNode.append(g);
    return { g, corps: g.firstChild, parti: false };
  });
  const envoler = (o, dx) => {
    o.parti = true; o.g.classList.add("vol");
    const x = (dx > 0 ? -1 : 1) * (240 + Math.random() * 260), y = -230 - Math.random() * 120;
    const vol = o.corps.animate([
      { transform: "translate(0,0)", opacity: 1 },
      { transform: `translate(${x * .4}px,${y * .55}px)`, opacity: 1, offset: .5 },
      { transform: `translate(${x}px,${y}px) scale(.6)`, opacity: 0 }
    ], { duration: 1700, easing: "cubic-bezier(.3,.1,.5,1)", fill: "forwards" });
    const ailes = o.g.querySelector(".ailes").animate([{ transform: "scaleY(1)" }, { transform: "scaleY(-.5)" }, { transform: "scaleY(1)" }], { duration: 260, iterations: 7 });
    vol.finished.then(() => setTimeout(() => { // retour discret
      ailes.cancel(); vol.cancel(); o.g.classList.remove("vol");
      o.corps.animate([{ opacity: 0, transform: "translateY(-14px)" }, { opacity: 1, transform: "none" }], 600);
      o.parti = false;
    }, 5000 + Math.random() * 3000));
  };
  if (!calme) for (const type of ["pointermove", "pointerdown"]) ciel.addEventListener(type, e => {
    oiseaux.forEach((o, i) => {
      if (o.parti) return;
      const r = o.g.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      if (dx * dx + dy * dy < 95 * 95) { o.parti = true; setTimeout(envoler, i % 3 * 70, o, dx); }
    });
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
