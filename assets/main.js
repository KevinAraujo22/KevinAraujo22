/* =========================================================
   KEVIN.EXE — main.js
   Todo o conteúdo editável fica no objeto DATA logo abaixo.
   ========================================================= */

const DATA = {
  github: "KevinAraujo22",

  // Links de contato — adicione/remova à vontade (ex.: LinkedIn, e-mail, Instagram)
  links: [
    { ic: "GH", label: "GitHub", sub: "github.com/KevinAraujo22", href: "https://github.com/KevinAraujo22" },
    { ic: "WWW", label: "Este site", sub: "kevinaraujo.dev.br", href: "https://www.kevinaraujo.dev.br/" },
    { ic: "IN", label: "LinkedIn", sub: "linkedin.com/in/kevin-d-araujo", href: "https://www.linkedin.com/in/kevin-d-araujo/" },
    // { ic: "@",  label: "E-mail",   sub: "voce@exemplo.com",            href: "mailto:voce@exemplo.com" },
  ],

  typed: [
    "full_stack_dev --level 23",
    "game_dev --engine godot,unity",
    "npm run rpg-system",
    "docker compose up -d party",
    "roll 1d20 + INT",
    "git commit -m \"mais um save\"",
  ],

  attrs: [
    { ab: "FOR", val: 16, skill: "Backend & APIs", note: "Node, Express, GraphQL" },
    { ab: "DES", val: 14, skill: "Frontend", note: "React, TS, CSS" },
    { ab: "CON", val: 13, skill: "DevOps", note: "Docker, Compose, Git" },
    { ab: "INT", val: 17, skill: "Ciência da Computação", note: "Algoritmos & arquitetura" },
    { ab: "SAB", val: 15, skill: "Redes", note: "Infra, protocolos, TCP/IP" },
    { ab: "CAR", val: 18, skill: "Mestre de RPG", note: "Game design & narrativa" },
  ],

  // rarity: legendary | epic | rare | common
  // icon: nome do devicon (https://devicon.dev) — ou omita para usar `mono`
  items: [
    { name: "JavaScript", icon: "javascript", rarity: "legendary", type: "Grimório arcano", stats: ["Front & back com uma linguagem", "Eventos assíncronos", "Ecossistema npm"], flavor: "O primeiro feitiço que todo mago web aprende — e o último que domina." },
    { name: "TypeScript", icon: "typescript", rarity: "legendary", type: "Armadura de tipos", stats: ["+10 defesa contra undefined", "Autocomplete clarividente", "Refatoração segura"], flavor: "Usado em quase todos os saves recentes." },
    { name: "Node.js", icon: "nodejs", rarity: "epic", type: "Motor de servidor", stats: ["APIs REST", "Event loop", "Express & Prisma"], flavor: "Foco atual de estudos na PosTech FIAP." },
    { name: "React", icon: "react", rarity: "epic", type: "Orbe de componentes", stats: ["SPA & hooks", "Componentização", "React Native"], flavor: "Gira, gira, re-renderiza." },
    { name: "PostgreSQL", icon: "postgresql", rarity: "epic", type: "Baú de dados", stats: ["Modelagem relacional", "SQL avançado", "Integração com Prisma"], flavor: "Um elefante que nunca esquece uma linha." },
    { name: "Docker", icon: "docker", rarity: "epic", type: "Bolsa dimensional", stats: ["Containers", "Docker Compose", "Ambientes reprodutíveis"], flavor: "Funciona na minha máquina. E na sua também." },
    { name: "GraphQL", icon: "graphql", file: "plain",rarity: "rare", type: "Pergaminho de consulta", stats: ["Schemas tipados", "Queries & mutations"], flavor: "Pede só o que precisa. Recebe só o que pediu." },
    { name: "Prisma", icon: "prisma", rarity: "rare", type: "Lente ORM", stats: ["Migrations", "Client tipado"], flavor: "Visto em Biblioteca-API.", invert: true },
    { name: "Express", icon: "express", rarity: "rare", type: "Botas de rota", stats: ["Middlewares", "Rotas REST"], flavor: "Minimalista e rápido como um ladino.", invert: true },
    { name: "Python", icon: "python", rarity: "rare", type: "Serpente utilitária", stats: ["Scripts & automação", "Análise de dados"], flavor: "Para quando precisa resolver algo ontem." },
    { name: "Java", icon: "java", rarity: "rare", type: "Martelo de guerra", stats: ["POO", "Sockets cliente/servidor"], flavor: "Forjou o Eco-Team e o Zap2." },
    { name: "C#", icon: "csharp", rarity: "rare", type: "Lâmina afiada", stats: ["Scripts Unity", "POO"], flavor: "A espada oficial do reino Unity." },
    { name: "Godot", icon: "godot", rarity: "epic", type: "Forja de jogos", stats: ["GDScript", "Jogos 2D", "Game jams"], flavor: "Sobreviveu à Ludum Dare 2020." },
    { name: "Unity", icon: "unity", rarity: "rare", type: "Portal 3D", stats: ["Engine de jogos", "C#"], flavor: "Para mundos com mais uma dimensão.", invert: true },
    { name: "Git", icon: "git", rarity: "epic", type: "Relíquia temporal", stats: ["Save states infinitos", "Branches paralelas"], flavor: "O único item que deixa voltar no tempo." },
    { name: "HTML5", icon: "html5", rarity: "common", type: "Pedra fundamental", stats: ["Semântica", "Acessibilidade"], flavor: "Onde toda aventura web começa." },
    { name: "CSS3", icon: "css3", rarity: "common", type: "Tinta encantada", stats: ["Layouts", "Animações"], flavor: "Este site inteiro foi pintado com ela." },
    { name: "OutSystems", mono: "OS", rarity: "common", type: "Runa low-code", stats: ["Server Actions", "Aggregates"], flavor: "Usado no Tech Challenge 1." },
    { name: "Redes", mono: "TCP", rarity: "rare", type: "Amuleto de conexão", stats: ["Protocolos", "Infraestrutura", "Diagnóstico"], flavor: "Herança do curso técnico em redes." },
  ],

  quests: [
    { status: "active", icon: "🎓", title: "Pós-graduação Full Stack Development", desc: "PosTech FIAP — APIs, bancos de dados, arquitetura, Docker e apps web/smobile.", progress: 80, reward: "Tech Challenges 4/5 entregues" },
    { status: "active", icon: "🎲", title: "Sistema de RPG online", desc: "Site com fichas e automações: UCOP Simulator, extensões para o Owlbear Rodeo e fichas digitais.", progress: 65, reward: "Recompensa: mestrar para os amigos" },
    { status: "active", icon: "⚡", title: "Dominar JavaScript & Node.js", desc: "Aprofundar no ecossistema JS, do event loop ao deploy.", progress: 70, reward: "Recompensa: +2 em FOR" },
    { status: "done", icon: "🧠", title: "Bacharel em Ciência da Computação", desc: "Fundamentos, algoritmos, engenharia de software e muitas noites viradas.", progress: 100, reward: "Conquista desbloqueada" },
    { status: "done", icon: "🌐", title: "Técnico em Redes de Computadores", desc: "Infraestrutura, cabeamento, protocolos e configuração de equipamentos.", progress: 100, reward: "Conquista desbloqueada" },
    { status: "done", icon: "🕹", title: "Sobreviver à Ludum Dare 2020", desc: "Um jogo completo em um fim de semana, com amigos, em Godot.", progress: 100, reward: "Conquista: Game Jammer" },
  ],

  // cat: rpg | web | api | game     color: cor da etiqueta do cartucho
  projects: [
    { repo: "UCOP-Simulator", title: "UCOP Simulator", cat: "rpg", color: "#7c3aed", featured: true, desc: "Simulador de tabuleiro de RPG para Ordem Paranormal: mapa, fichas e automações direto no navegador.", tags: ["TypeScript", "RPG", "Tabuleiro virtual"] },
    { repo: "owlbear-rpgpedia", title: "Owlbear × RPGpedia", cat: "rpg", color: "#db2777", desc: "Extensão que leva as rolagens das fichas do rpgpedia.com para o Owlbear Rodeo.", tags: ["JavaScript", "Extensão", "Owlbear"] },
    { repo: "Ordem2EXT", title: "Ordem2EXT", cat: "rpg", color: "#be185d", desc: "Extensão para o Owlbear Rodeo focada em mesas de Ordem Paranormal.", tags: ["JavaScript", "Owlbear"] },
    { repo: "DND-Ficha", title: "Ficha D&D", cat: "rpg", color: "#b91c1c", desc: "Ficha digital de Dungeons & Dragons com cálculos automáticos.", tags: ["JavaScript", "D&D 5e"] },
    { repo: "Tech-Challenge-4", title: "Tech Challenge 4", cat: "web", color: "#0891b2", desc: "App de gerenciamento de postagens de uma escola — fase 4 da PosTech FIAP.", tags: ["TypeScript", "Mobile", "FIAP"] },
    { repo: "Tech-Challenge-03", title: "Tech Challenge 3", cat: "web", color: "#0e7490", demo: "https://tech-challenge-3-eight.vercel.app/", desc: "Front-end do blog escolar consumindo a API da fase 2.", tags: ["TypeScript", "React", "Vercel"] },
    { repo: "Flashcards-Site", title: "Flashcards", cat: "web", color: "#0284c7", demo: "https://flashcards-site-ten.vercel.app", desc: "Site de flashcards para estudar com repetição.", tags: ["TypeScript", "Vercel"] },
    { repo: "Tech-Challenge-2", title: "Tech Challenge 2", cat: "api", color: "#15803d", desc: "API REST para escola com CRUD de aulas e posts dos professores.", tags: ["TypeScript", "REST", "FIAP"] },
    { repo: "Api-graphql", title: "API GraphQL", cat: "api", color: "#be123c", desc: "API de gerenciamento de investimentos com GraphQL.", tags: ["JavaScript", "GraphQL"] },
    { repo: "Biblioteca-api", title: "Biblioteca API", cat: "api", color: "#16a34a", desc: "CRUD de livros e editoras com Express, Prisma e PostgreSQL.", tags: ["TypeScript", "Prisma", "PostgreSQL"] },
    { repo: "Hexagonal", title: "Hexagonal Tasks", cat: "api", color: "#4d7c0f", desc: "Gerenciador de tarefas em arquitetura hexagonal (ports & adapters).", tags: ["TypeScript", "Clean Arch"] },
    { repo: "Docker-Compose-APP", title: "Docker Compose App", cat: "api", color: "#1d4ed8", desc: "API REST Node.js + PostgreSQL orquestrada com Docker Compose.", tags: ["Node.js", "Docker"] },
    { repo: "Car-system", title: "Car System", cat: "api", color: "#a16207", desc: "Modelagem e implementação de banco para plataforma de compra e venda de veículos.", tags: ["SQL", "Modelagem"] },
    { repo: "restaurant-system", title: "Restaurant System", cat: "api", color: "#c2410c", desc: "Sistema de reservas e avaliações de restaurantes com Node.js e banco de dados.", tags: ["Node.js", "SQL"] },
    { repo: "LudumDare2020", title: "Ludum Dare 2020", cat: "game", color: "#ea580c", desc: "Jogo criado em equipe durante a game jam Ludum Dare de 2020.", tags: ["GDScript", "Godot", "Game Jam"] },
    { repo: "PlataForm", title: "PlataForm", cat: "game", color: "#d97706", desc: "Plataforma 2D antigo, em transformação para mobile.", tags: ["GDScript", "Godot"] },
    { repo: "Eco-Team", title: "Eco-Team", cat: "game", color: "#65a30d", desc: "Jogo em Java desenvolvido para projeto da faculdade.", tags: ["Java", "Game"] },
    { repo: "Zap2", title: "Zap2", cat: "web", color: "#059669", desc: "Chat cliente/servidor com sockets, projeto da faculdade.", tags: ["Java", "Sockets"] },
  ],
};

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const mod = (v) => Math.floor((v - 10) / 2);
const fmtMod = (m) => (m >= 0 ? "+" : "") + m;

/* ---------- 8-bit SFX (WebAudio, desligado por padrão) ---------- */
const SFX = {
  on: false, ctx: null,
  play(type = "blip") {
    if (!this.on) return;
    this.ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    const seq = { blip: [880], start: [523, 659, 784, 1046], roll: [220, 330, 440], crit: [784, 988, 1318, 1568], fail: [330, 247, 165], coin: [988, 1318] }[type] || [660];
    o.type = "square"; o.connect(g); g.connect(c.destination);
    const t = c.currentTime;
    seq.forEach((f, i) => o.frequency.setValueAtTime(f, t + i * 0.07));
    g.gain.setValueAtTime(0.06, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + seq.length * 0.07 + 0.08);
    o.start(t); o.stop(t + seq.length * 0.07 + 0.1);
  },
};

function toast(msg, ms = 2600) {
  const t = $("#toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), ms);
}

/* ---------- boot ---------- */
async function boot() {
  const el = $("#boot"), log = $("#boot-log");
  if (reduced || sessionStorage.getItem("booted")) { el.classList.add("done"); return; }
  let skip = false;
  const end = () => { skip = true; el.classList.add("done"); sessionStorage.setItem("booted", 1); };
  el.addEventListener("click", end); addEventListener("keydown", end, { once: true });
  const lines = [
    "KEVIN-BIOS v23.0  (C) 2003-2026 Araujo Systems",
    "CPU: Cérebro Humano @ café GHz ........ <span class='ok'>OK</span>",
    "RAM: 640K (deveria bastar pra qualquer um) <span class='ok'>OK</span>",
    "Detectando periféricos... teclado mecânico, d20, controle ... <span class='ok'>OK</span>",
    "Montando /dev/fullstack ................ <span class='ok'>OK</span>",
    "Carregando gamedev.dll ................. <span class='warn'>BETA</span>",
    "Conectando à rede kevinaraujo.dev.br ... <span class='ok'>OK</span>",
    "",
    "<span class='big'>&gt; PRESS START</span>",
  ];
  for (const l of lines) {
    if (skip) return;
    log.innerHTML += l + "\n";
    await sleep(l ? 170 : 120);
  }
  await sleep(500);
  if (!skip) end();
}

/* ---------- canvas: grid synthwave + estrelas ---------- */
function background() {
  const cv = $("#bg"), ctx = cv.getContext("2d");
  let w, h, stars = [], t = 0;
  const resize = () => {
    w = cv.width = innerWidth * devicePixelRatio; h = cv.height = innerHeight * devicePixelRatio;
    stars = Array.from({ length: 120 }, () => ({ x: Math.random() * w, y: Math.random() * h * 0.6, s: Math.random() * 1.8 + 0.4, p: Math.random() * 6 }));
  };
  resize(); addEventListener("resize", resize);
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    // céu
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#07060d"); sky.addColorStop(0.55, "#120a24"); sky.addColorStop(1, "#1d0b2e");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
    // estrelas
    for (const s of stars) {
      ctx.globalAlpha = 0.35 + 0.35 * Math.sin(t * 0.02 + s.p);
      ctx.fillStyle = "#e9e4ff"; ctx.fillRect(s.x, s.y, s.s * devicePixelRatio, s.s * devicePixelRatio);
    }
    ctx.globalAlpha = 1;
    // sol
    const hz = h * 0.68, sr = Math.min(w, h) * 0.16;
    const sun = ctx.createLinearGradient(0, hz - sr, 0, hz);
    sun.addColorStop(0, "rgba(244,114,182,.55)"); sun.addColorStop(1, "rgba(168,85,247,.15)");
    ctx.fillStyle = sun; ctx.beginPath(); ctx.arc(w * 0.78, hz, sr, Math.PI, 0); ctx.fill();
    ctx.fillStyle = "#120a24";
    for (let i = 0; i < 6; i++) { const y = hz - sr * 0.12 - i * sr * 0.15; ctx.fillRect(w * 0.78 - sr, y, sr * 2, 2 + i * 0.6 * devicePixelRatio); }
    // grid
    ctx.strokeStyle = "rgba(168,85,247,.35)"; ctx.lineWidth = 1 * devicePixelRatio;
    const off = (t * 0.6) % 40;
    for (let i = 0; i < 26; i++) {
      const z = i * 40 + off; const y = hz + (h - hz) * Math.pow(z / 1040, 2.2);
      ctx.globalAlpha = Math.min(1, z / 400); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    for (let i = -20; i <= 20; i++) {
      ctx.beginPath(); ctx.moveTo(w / 2 + i * 12 * devicePixelRatio, hz); ctx.lineTo(w / 2 + i * w * 0.09, h); ctx.stroke();
    }
    // horizonte
    const glow = ctx.createLinearGradient(0, hz - 30, 0, hz + 30);
    glow.addColorStop(0, "transparent"); glow.addColorStop(0.5, "rgba(34,211,238,.25)"); glow.addColorStop(1, "transparent");
    ctx.fillStyle = glow; ctx.fillRect(0, hz - 30, w, 60);
    // escurece por cima para manter leitura
    ctx.fillStyle = "rgba(7,6,13,.45)"; ctx.fillRect(0, 0, w, h);
    t++;
    if (!reduced) requestAnimationFrame(draw);
  };
  draw();
}

/* ---------- hero typer ---------- */
async function typer() {
  const el = $("#typed");
  if (reduced) { el.textContent = DATA.typed[0]; return; }
  for (let i = 0; ; i = (i + 1) % DATA.typed.length) {
    const s = DATA.typed[i];
    for (let j = 1; j <= s.length; j++) { el.textContent = s.slice(0, j); await sleep(45 + Math.random() * 50); }
    await sleep(1800);
    for (let j = s.length; j >= 0; j--) { el.textContent = s.slice(0, j); await sleep(22); }
    await sleep(300);
  }
}

/* ---------- ficha ---------- */
function renderAttrs() {
  $("#attrs").innerHTML = DATA.attrs.map((a, i) => `
    <button class="attr" data-i="${i}" title="Rolar teste de ${esc(a.skill)}">
      <div class="ab">${a.ab}</div>
      <div class="val">${a.val}</div>
      <span class="mod">${fmtMod(mod(a.val))}</span>
      <span class="skill">${esc(a.skill)}<br><small>${esc(a.note)}</small></span>
    </button>`).join("");
  $("#attrs").addEventListener("click", (e) => {
    const b = e.target.closest(".attr"); if (b) rollAttr(DATA.attrs[b.dataset.i]);
  });
}

function rollAttr(a) {
  const die = $("#die"), msg = $("#dice-msg");
  const r = 1 + Math.floor(Math.random() * 20), m = mod(a.val), total = r + m;
  die.className = "die"; void die.offsetWidth; die.classList.add("rolling");
  SFX.play("roll");
  let n = 0; const spin = setInterval(() => { die.textContent = 1 + Math.floor(Math.random() * 20); if (++n > 8) clearInterval(spin); }, 55);
  setTimeout(() => {
    clearInterval(spin); die.textContent = r;
    let txt;
    if (r === 20) { die.classList.add("crit"); txt = `<b>CRÍTICO!</b> ${esc(a.skill)} executado com perfeição lendária. Deploy na sexta e nada quebrou.`; SFX.play("crit"); addXP(200); }
    else if (r === 1) { die.classList.add("fail"); txt = `<b>FALHA CRÍTICA.</b> Esqueceu um ponto e vírgula. O build caiu. Café +1.`; SFX.play("fail"); }
    else { txt = `Teste de <b>${esc(a.skill)}</b>: ${r} ${fmtMod(m)} = <b>${total}</b>. ${total >= 15 ? "Sucesso! A feature subiu sem bugs." : total >= 10 ? "Passou… com alguns warnings no console." : "Falhou. Hora de abrir o Stack Overflow."}`; addXP(25); }
    msg.innerHTML = txt;
  }, 520);
}

let xp = 0;
function addXP(n) {
  xp = Math.min(2400, xp + n);
  $("#xp-fill").style.width = (xp / 24) + "%";
  $("#xpbar").style.setProperty("--v", (xp / 24) + "%");
  $("#xp-text").textContent = `${xp} / 2400 XP`;
  if (xp >= 2400 && !addXP.lvl) { addXP.lvl = true; toast("★ LEVEL UP! Agora você conhece o Kevin de verdade."); SFX.play("crit"); }
}

/* ---------- inventário ---------- */
const RARITY = { legendary: "Lendário", epic: "Épico", rare: "Raro", common: "Comum" };
function renderInventory() {
  const inv = $("#inventory");
  inv.innerHTML = DATA.items.map((it, i) => `
    <button class="slot ${it.rarity}" data-i="${i}" role="listitem" aria-label="${esc(it.name)} — ${RARITY[it.rarity]}">
      ${it.icon
        ? `<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${it.icon}/${it.icon}-${it.file || "original"}.svg" alt="" loading="lazy" ${it.invert ? 'style="filter:invert(1) drop-shadow(0 2px 4px rgba(0,0,0,.6))"' : ""} onerror="this.outerHTML='<span class=mono>${esc(it.name.slice(0, 2).toUpperCase())}</span>'">`
        : `<span class="mono">${esc(it.mono)}</span>`}
      <span class="qty">${it.rarity === "legendary" ? "★" : ""}</span>
    </button>`).join("");
  const show = (i) => {
    const it = DATA.items[i];
    $$(".slot", inv).forEach((s) => s.classList.toggle("selected", s.dataset.i == i));
    $("#item-card").innerHTML = `
      <div class="panel-title">// ITEM</div>
      <h3 class="item-name" style="color:var(--${it.rarity})">${esc(it.name)}</h3>
      <div class="item-rarity r-${it.rarity}">◆ ${RARITY[it.rarity]}</div>
      <div class="item-type">${esc(it.type)}</div>
      <ul class="item-stats">${it.stats.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      <p class="item-flavor">"${esc(it.flavor)}"</p>`;
  };
  inv.addEventListener("mouseover", (e) => { const s = e.target.closest(".slot"); if (s) show(s.dataset.i); });
  inv.addEventListener("click", (e) => { const s = e.target.closest(".slot"); if (s) { show(s.dataset.i); SFX.play("coin"); } });
  inv.addEventListener("focusin", (e) => { const s = e.target.closest(".slot"); if (s) show(s.dataset.i); });
  show(0);
}

/* ---------- quests ---------- */
function renderQuests() {
  $("#quest-list").innerHTML = DATA.quests.map((q) => `
    <article class="quest ${q.status} reveal">
      <div class="q-icon">${q.icon}</div>
      <div>
        <div class="q-status">${q.status === "done" ? "✔ CONCLUÍDA" : "◉ EM ANDAMENTO"}</div>
        <h3>${esc(q.title)}</h3>
        <p>${esc(q.desc)}</p>
        <div class="q-bar"><i style="--p:${q.progress}%"></i></div>
        <div class="q-reward">${esc(q.reward)}</div>
      </div>
    </article>`).join("");
}

/* ---------- projetos (cartuchos) ---------- */
function renderProjects() {
  const gh = (r) => `https://github.com/${DATA.github}/${r}`;
  $("#carts").innerHTML = DATA.projects.map((p, i) => `
    <article class="cart reveal ${p.featured ? "featured" : ""}" data-cat="${p.cat}" data-repo="${esc(p.repo)}" style="--lc:${p.color}">
      <div class="cart-label">
        <div class="cart-top">
          <span class="cart-badge">SLOT ${String(i + 1).padStart(2, "0")}</span>
          <span class="cart-badge ${p.featured ? "star" : ""}">${p.featured ? "★ DESTAQUE" : p.cat.toUpperCase()}</span>
        </div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.desc)}</p>
        <div class="cart-tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      </div>
      <div class="cart-foot">
        <span class="cart-save" data-save>▮ save carregado</span>
        <div class="cart-actions">
          ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">▶ JOGAR</a>` : ""}
          <a href="${gh(p.repo)}" target="_blank" rel="noopener">&lt;/&gt; CÓDIGO</a>
        </div>
      </div>
    </article>`).join("");

  $$(".filters .chip").forEach((b) => b.addEventListener("click", () => {
    $$(".filters .chip").forEach((x) => { x.classList.toggle("active", x === b); x.setAttribute("aria-selected", x === b); });
    const f = b.dataset.filter;
    $$(".cart").forEach((c) => c.classList.toggle("hide", f !== "all" && c.dataset.cat !== f));
    SFX.play("blip");
  }));

  // dados ao vivo da API do GitHub (data do último push). Falha silenciosamente.
  fetch(`https://api.github.com/users/${DATA.github}/repos?per_page=100`)
    .then((r) => (r.ok ? r.json() : []))
    .then((repos) => {
      const map = Object.fromEntries(repos.map((r) => [r.name.toLowerCase(), r]));
      $$(".cart").forEach((c) => {
        const r = map[c.dataset.repo.toLowerCase()]; if (!r) return;
        const days = Math.round((Date.now() - new Date(r.pushed_at)) / 864e5);
        const when = days < 1 ? "hoje" : days < 30 ? `há ${days}d` : days < 365 ? `há ${Math.round(days / 30)} meses` : `há ${Math.round(days / 365)} anos`;
        $("[data-save]", c).textContent = `▮ último save ${when}${r.stargazers_count ? ` · ★${r.stargazers_count}` : ""}`;
      });
    })
    .catch(() => {});
}

/* ---------- terminal ---------- */
function terminal() {
  const out = $("#term-out"), input = $("#term-in"), body = $("#term-body");
  const hist = []; let hi = 0;
  const print = (html, cls = "") => { const d = document.createElement("div"); d.className = "line " + cls; d.innerHTML = html; out.appendChild(d); body.scrollTop = body.scrollHeight; };
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });

  const CMDS = {
    help: () => print(
`<span class="c-acc">Comandos disponíveis:</span>
  <span class="c-pink">whoami</span>      quem é o Kevin
  <span class="c-pink">skills</span>      lista o inventário
  <span class="c-pink">projects</span>    lista os save files  (<span class="c-pink">open &lt;n&gt;</span> abre um)
  <span class="c-pink">quests</span>      missões atuais
  <span class="c-pink">roll</span>        rola dados — ex: roll 2d6+3
  <span class="c-pink">contact</span>     como chamar pra party
  <span class="c-pink">goto</span>        navega — ex: goto quests
  <span class="c-pink">theme</span>       liga/desliga o CRT
  <span class="c-pink">clear</span>       limpa a tela
  <span class="c-muted">…e alguns comandos secretos.</span>`),
    whoami: () => print(`<span class="c-ok">Kevin Araujo</span>, 23 anos. Dev full stack, cientista da computação,
técnico em redes e game dev iniciante. Mestre de RPG nas horas vagas,
construindo ferramentas para que as mesas rolem sozinhas.`),
    skills: () => print(DATA.items.map((i) => `<span class="${{ legendary: "c-warn", epic: "c-pink", rare: "c-acc", common: "c-muted" }[i.rarity]}">[${RARITY[i.rarity].padEnd(8)}]</span> ${esc(i.name)}`).join("\n")),
    projects: () => print(DATA.projects.map((p, i) => `<span class="c-muted">${String(i + 1).padStart(2, "0")}</span> ${esc(p.title).padEnd(20)} <span class="c-acc">${p.cat}</span>`).join("\n") + `\n<span class="c-muted">use: open &lt;número&gt;</span>`),
    open: (n) => {
      const p = DATA.projects[parseInt(n, 10) - 1];
      if (!p) return print("uso: open &lt;número do projeto&gt;", "c-err");
      print(`Carregando <span class="c-ok">${esc(p.title)}</span>…`);
      window.open(p.demo || `https://github.com/${DATA.github}/${p.repo}`, "_blank", "noopener");
    },
    quests: () => print(DATA.quests.map((q) => `${q.status === "done" ? '<span class="c-ok">[✔]</span>' : '<span class="c-warn">[ ]</span>'} ${esc(q.title)}`).join("\n")),
    roll: (arg = "1d20") => {
      const m = /^(\d*)d(\d+)([+-]\d+)?$/i.exec(arg.replace(/\s/g, ""));
      if (!m) return print("uso: roll 1d20 | roll 3d6+2", "c-err");
      const n = Math.min(+m[1] || 1, 50), f = Math.min(+m[2], 1000), b = +(m[3] || 0);
      if (!f) return print("um dado de 0 lados? ousado.", "c-err");
      const rs = Array.from({ length: n }, () => 1 + Math.floor(Math.random() * f));
      const tot = rs.reduce((a, c) => a + c, 0) + b;
      print(`🎲 [${rs.join(", ")}]${b ? ` ${b > 0 ? "+" : ""}${b}` : ""} = <span class="c-ok">${tot}</span>${f === 20 && n === 1 && rs[0] === 20 ? ' <span class="c-warn">CRÍTICO!</span>' : ""}`);
      SFX.play("roll");
    },
    contact: () => print(DATA.links.map((l) => `${esc(l.label).padEnd(10)} <a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.sub)}</a>`).join("\n")),
    goto: (s = "") => {
      const map = { ficha: "ficha", sheet: "ficha", inventario: "inventario", skills: "inventario", quests: "quests", projetos: "saves", projects: "saves", contato: "coop", contact: "coop", start: "start", home: "start" };
      if (!map[s]) return print("destinos: home, ficha, inventario, quests, projetos, contato", "c-err");
      scrollTo(map[s]);
    },
    theme: () => $("#crt-toggle").click() || print("CRT alternado.", "c-ok"),
    clear: () => { out.innerHTML = ""; },
    ls: () => print("ficha.txt  inventario/  quests.log  saves/  segredos/"),
    "cat": (f = "") => print(f.includes("segredo") ? "Permissão negada. Tente o código Konami." : `cat: ${esc(f) || "?"}: arquivo não encontrado`, f.includes("segredo") ? "c-warn" : "c-err"),
    sudo: (...a) => print(a.join(" ").includes("rm") ? "Boa tentativa. 🛡️ Este incidente será reportado ao Mestre." : "visitante não está no arquivo sudoers. Role um teste de Carisma.", "c-err"),
    hack: async () => { for (let i = 0; i < 8; i++) { print(Array.from({ length: 48 }, () => "01アイウ#$%"[Math.floor(Math.random() * 10)]).join(""), "c-ok"); await sleep(70); } print("ACESSO CONCEDIDO… brincadeira. 😄", "c-warn"); },
    coffee: () => print("☕ +10 MP restaurado.", "c-warn"),
    exit: () => print("Não existe saída. Só mais um commit.", "c-muted"),
    konami: () => print("↑ ↑ ↓ ↓ ← → ← → B A … tente fora do terminal.", "c-pink"),
  };

  print(`<span class="c-acc">KEVIN-OS 23.0</span> <span class="c-muted">— digite</span> <span class="c-pink">help</span> <span class="c-muted">para começar</span>`);

  $("#term-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = input.value.trim(); input.value = "";
    print(`<span class="prompt">visitante@kevin:~$</span> <span class="c-cmd">${esc(raw)}</span>`);
    if (!raw) return;
    hist.push(raw); hi = hist.length;
    const [cmd, ...args] = raw.split(/\s+/);
    const fn = CMDS[cmd.toLowerCase()];
    if (fn) { fn(...args); addXP(10); } else print(`${esc(cmd)}: comando não encontrado. Digite <span class="c-pink">help</span>.`, "c-err");
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && hi > 0) { input.value = hist[--hi]; e.preventDefault(); }
    if (e.key === "ArrowDown") { hi = Math.min(hist.length, hi + 1); input.value = hist[hi] || ""; e.preventDefault(); }
    if (e.key === "Tab") { e.preventDefault(); const m = Object.keys(CMDS).filter((c) => c.startsWith(input.value)); if (m.length === 1) input.value = m[0] + " "; else if (m.length) print(m.join("  "), "c-muted"); }
    e.stopPropagation();
  });
  body.addEventListener("click", () => { if (!getSelection().toString()) input.focus({ preventScroll: true }); });
}

/* ---------- contato ---------- */
function renderLinks() {
  $("#coop-links").innerHTML = DATA.links.map((l) => `
    <a href="${esc(l.href)}" target="_blank" rel="noopener">
      <span class="ic">${esc(l.ic)}</span>
      <span>${esc(l.label)}<small>${esc(l.sub)}</small></span>
      <span class="arrow">→</span>
    </a>`).join("");
}

/* ---------- konami ---------- */
function konami() {
  const code = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let i = 0;
  addEventListener("keydown", (e) => {
    if (e.target.matches("input, textarea")) return;
    i = e.key.toLowerCase() === code[i].toLowerCase() ? i + 1 : (e.key === code[0] ? 1 : 0);
    if (i === code.length) {
      i = 0;
      document.body.classList.toggle("god");
      const on = document.body.classList.contains("god");
      toast(on ? "★ GOD MODE ATIVADO ★ +30 vidas" : "God mode desativado.");
      SFX.play("crit"); addXP(500);
      if (on && !reduced) for (let k = 0; k < 40; k++) {
        const s = document.createElement("span");
        s.className = "pixel-rain"; s.textContent = ["👾", "🎲", "🕹️", "⭐", "💾", "🗡️"][k % 6];
        s.style.left = Math.random() * 100 + "vw"; s.style.animationDuration = 2 + Math.random() * 3 + "s"; s.style.animationDelay = Math.random() * 1.5 + "s";
        document.body.appendChild(s); setTimeout(() => s.remove(), 6000);
      }
    }
  });
}

/* ---------- ui geral ---------- */
function ui() {
  $("#year").textContent = new Date().getFullYear();

  const crt = $("#crt-toggle");
  const setCrt = (on) => { document.body.classList.toggle("crt", on); crt.setAttribute("aria-pressed", on); crt.textContent = `CRT: ${on ? "ON" : "OFF"}`; localStorage.setItem("crt", on ? 1 : 0); };
  setCrt(localStorage.getItem("crt") !== "0");
  crt.addEventListener("click", () => { setCrt(!document.body.classList.contains("crt")); SFX.play("blip"); });

  const sfx = $("#sfx-toggle");
  sfx.addEventListener("click", () => { SFX.on = !SFX.on; sfx.setAttribute("aria-pressed", SFX.on); sfx.textContent = `SFX: ${SFX.on ? "ON" : "OFF"}`; SFX.play("coin"); });
  document.addEventListener("click", (e) => { const t = e.target.closest("[data-sfx]"); if (t) SFX.play(t.dataset.sfx); });

  // nav ativo + reveal
  const links = $$(".hud-menu a");
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach((s) => io.observe(s));

  const rv = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); rv.unobserve(en.target); } }), { threshold: 0.12 });
  $$(".reveal, .panel, .section-head").forEach((el) => { el.classList.add("reveal"); rv.observe(el); });

  // XP por rolar a página (cada seção visitada vale XP)
  const seen = new Set();
  const xpObs = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting && !seen.has(en.target.id)) { seen.add(en.target.id); addXP(120); } }), { threshold: 0.3 });
  $$("main section[id]").forEach((s) => xpObs.observe(s));
}

/* ---------- init ---------- */
boot();
background();
renderAttrs();
renderInventory();
renderQuests();
renderProjects();
renderLinks();
terminal();
konami();
ui();
typer();
console.log("%c👾 Ei, dev curioso! Tente o código Konami ou digite 'help' no terminal.", "color:#a855f7;font-size:14px;font-family:monospace");
