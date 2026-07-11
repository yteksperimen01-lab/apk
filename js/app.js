/* ============================================================
   NEO — UGC Maker AI Influencer
   ============================================================ */

/* ---------- SVG AVATAR (potret goggle-chrome ala referensi) ---------- */

let gradSeq = 0;

function makeAvatar(p) {
  const id = `g${gradSeq++}`;
  return `
  <svg viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Avatar AI influencer">
    <defs>
      <linearGradient id="${id}-lens" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${p.lensA}"/>
        <stop offset="0.55" stop-color="${p.lensB}"/>
        <stop offset="1" stop-color="${p.lensC}"/>
      </linearGradient>
      <linearGradient id="${id}-hair" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${p.hairA}"/>
        <stop offset="1" stop-color="${p.hairB}"/>
      </linearGradient>
      <linearGradient id="${id}-pod" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${p.podA}"/>
        <stop offset="0.5" stop-color="${p.podB}"/>
        <stop offset="1" stop-color="${p.podC}"/>
      </linearGradient>
      <linearGradient id="${id}-neck" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#e8e8ee"/>
        <stop offset="0.5" stop-color="#b9bcc9"/>
        <stop offset="1" stop-color="#eceef4"/>
      </linearGradient>
      <linearGradient id="${id}-skin" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${p.skinA}"/>
        <stop offset="1" stop-color="${p.skinB}"/>
      </linearGradient>
    </defs>

    <!-- leher chrome -->
    <path d="M78 168 h44 v34 c0 14 -10 24 -22 24 s-22 -10 -22 -24 z" fill="url(#${id}-neck)"/>
    <ellipse cx="100" cy="170" rx="24" ry="8" fill="#9aa0b0" opacity="0.6"/>

    <!-- headphone pods -->
    <ellipse cx="34" cy="112" rx="22" ry="30" fill="url(#${id}-pod)"/>
    <ellipse cx="166" cy="112" rx="22" ry="30" fill="url(#${id}-pod)"/>
    <ellipse cx="34" cy="112" rx="10" ry="16" fill="#ffffff" opacity="0.35"/>
    <ellipse cx="166" cy="112" rx="10" ry="16" fill="#ffffff" opacity="0.35"/>

    <!-- wajah -->
    <path d="M52 96 c0 -36 20 -58 48 -58 s48 22 48 58 c0 40 -20 74 -48 74 s-48 -34 -48 -74 z" fill="url(#${id}-skin)"/>

    <!-- rambut bob + poni -->
    <path d="M46 108 c-6 -58 18 -86 54 -86 s60 28 54 86 c-2 -10 -8 -16 -12 -18 l2 -18 c-28 10 -60 10 -88 0 l2 18 c-4 2 -10 8 -12 18 z" fill="url(#${id}-hair)"/>
    <path d="M60 44 c24 -14 56 -14 80 0 c-8 -16 -24 -24 -40 -24 s-32 8 -40 24 z" fill="${p.hairA}"/>

    <!-- headband -->
    <path d="M40 96 c4 -44 26 -66 60 -66 s56 22 60 66" fill="none" stroke="#f4f4f6" stroke-width="12" stroke-linecap="round"/>

    <!-- goggles -->
    <rect x="50" y="86" width="100" height="44" rx="22" fill="#f6f6f8" stroke="#d8d8de" stroke-width="2"/>
    <rect x="58" y="93" width="84" height="30" rx="15" fill="url(#${id}-lens)"/>
    <path d="M64 100 c14 -6 30 -6 36 0" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.75"/>

    <!-- hidung & bibir -->
    <path d="M97 138 c2 3 4 3 6 0" stroke="${p.skinShade}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M90 151 c4 -3 6.5 -3.5 10 -3.5 s6 0.5 10 3.5 c-3 4.5 -6.5 6.5 -10 6.5 s-7 -2 -10 -6.5 z" fill="${p.lip}"/>
    <path d="M92 150.5 c5.5 -2 10.5 -2 16 0" stroke="#ffffff" stroke-width="1.4" fill="none" opacity="0.45"/>
  </svg>`;
}

/* ---------- PERSONA AI INFLUENCER ---------- */

const PERSONAS = [
  {
    id: "kira",
    name: "Kira",
    niche: "Beauty & Skincare",
    vibe: "Lembut tapi persuasif — jago bikin penonton merasa 'ini aku banget'.",
    voice: "santai-hangat",
    palette: {
      hairA: "#f3e2b8", hairB: "#d8b06a",
      skinA: "#f5cfae", skinB: "#e5a97f", skinShade: "#c98a5e", lip: "#e07a5f",
      lensA: "#fff36b", lensB: "#ffd23f", lensC: "#ff9e2c",
      podA: "#8be0d8", podB: "#e8b8e0", podC: "#b8c4f0",
    },
  },
  {
    id: "raden",
    name: "Raden",
    niche: "Tech & Gadget",
    vibe: "To the point, penuh data, tapi tetap relatable buat orang awam.",
    voice: "tegas-informatif",
    palette: {
      hairA: "#2c2c34", hairB: "#101014",
      skinA: "#c98d5e", skinB: "#a9713f", skinShade: "#8a5730", lip: "#9c5a44",
      lensA: "#8bf0ff", lensB: "#5ab8ff", lensC: "#9b6bff",
      podA: "#d6d9e4", podB: "#9aa0b4", podC: "#eceef6",
    },
  },
  {
    id: "sela",
    name: "Sela",
    niche: "Food & Lifestyle",
    vibe: "Ekspresif dan heboh — hook-nya susah di-skip.",
    voice: "heboh-lucu",
    palette: {
      hairA: "#ff9cc7", hairB: "#e35a9d",
      skinA: "#f7d7bb", skinB: "#eab48c", skinShade: "#cf9364", lip: "#d94f6a",
      lensA: "#ffd1f0", lensB: "#ff8bd3", lensC: "#ffb56b",
      podA: "#fff0b8", podB: "#ffd23f", podC: "#ff9e2c",
    },
  },
  {
    id: "nara",
    name: "Nara",
    niche: "Fashion & Style",
    vibe: "Dingin, editorial, minim kata — estetika yang bicara.",
    voice: "kalem-classy",
    palette: {
      hairA: "#e8e6ef", hairB: "#b9b4cf",
      skinA: "#e9c4a4", skinB: "#d3a077", skinShade: "#b07f55", lip: "#b56576",
      lensA: "#d8fff2", lensB: "#8be0d8", lensC: "#c9a8f0",
      podA: "#f0e8ff", podB: "#c9a8f0", podC: "#8b9df0",
    },
  },
];

/* ---------- TEMPLATE GENERATOR KONTEN ---------- */

const HOOKS = {
  santai:   [
    "Jujur aku nggak nyangka {produk} sebagus ini…",
    "POV: kamu akhirnya nemu {produk} yang beneran works.",
    "Ini bukan endorse, ini pengakuan dosa: aku telat banget kenal {produk}.",
  ],
  dramatis: [
    "STOP scroll. Kamu perlu tahu soal {produk} sebelum kehabisan.",
    "Aku hampir nyerah… sampai {produk} datang dan mengubah semuanya.",
    "3 hari pakai {produk}. Hasilnya? Aku sampai speechless.",
  ],
  edukatif: [
    "Kenapa {benefit}? Ini penjelasan singkatnya.",
    "3 alasan kenapa {produk} beda dari yang lain — nomor 2 jarang dibahas.",
    "Sebelum beli {kategori}, wajib ngerti hal ini dulu.",
  ],
  lucu: [
    "Dompet: menangis. Aku: checkout {produk} lagi. 🤡",
    "Aku kira {produk} cuma gimmick… ternyata aku yang gimmick.",
    "Bestie aku nanya kenapa aku glowing. Aku jawab: rahasia negara. ({produk})",
  ],
};

const BODIES = {
  santai: [
    "Aku udah pakai sekitar dua minggu, dan yang paling kerasa: {benefit}. Nggak lebay, tapi konsisten.",
    "Yang bikin aku stay itu simpel — {benefit}. Nggak ribet, langsung kepake di rutinitas harian.",
  ],
  dramatis: [
    "Aku udah coba banyak {kategori} lain. Semuanya gagal. Tapi yang ini? {benefit}. Beneran kejadian.",
    "Hari pertama biasa aja. Hari ketiga mulai kelihatan. Sekarang? {benefit}. Aku nggak bohong.",
  ],
  edukatif: [
    "Kuncinya ada di formulanya: dirancang supaya {benefit}. Itu yang jarang dimiliki produk sejenis.",
    "Secara fungsi, dia fokus di satu hal dan melakukannya dengan benar: {benefit}. Nggak overclaim.",
  ],
  lucu: [
    "Efek sampingnya cuma satu: jadi sering dipuji. {benefit}, dan itu bukan halu.",
    "Aku nggak bilang ini ajaib. Tapi {benefit} — dan sekarang aku sombong dikit boleh ya.",
  ],
};

const CTAS = {
  TikTok: [
    "Cek keranjang kuning sebelum restock-nya habis lagi! 🛒",
    "Link-nya ada di keranjang kuning — jangan cuma di-save doang. 😉",
  ],
  "Instagram Reels": [
    "Tap link di bio buat detail lengkapnya. ✨",
    "Save dulu, terus cek link di bio ya!",
  ],
  "YouTube Shorts": [
    "Link pembelian ada di deskripsi & komen teratas!",
    "Subscribe dulu, link-nya nunggu di deskripsi. 👇",
  ],
};

const SCENE_DIRECTIONS = [
  "Close-up produk di tangan, cahaya natural",
  "Selfie-cam, ekspresi excited, teks besar di layar",
  "B-roll pemakaian produk, transisi cepat",
  "Before–after split screen",
  "Talking head santai, produk di frame",
  "Unboxing cepat dengan sound effect satisfying",
];

const CAPTION_OPENERS = [
  "nggak semua yang viral itu overrated —",
  "catet, ini bukan sponsor tapi cinta:",
  "kalau kamu lagi cari {kategori} yang beneran works,",
  "aku bilang apa adanya aja:",
];

const HASHTAG_BANK = {
  skincare:  ["#skincareroutine", "#glowup", "#skincarereview", "#racunskincare"],
  fashion:   ["#ootd", "#fashionhaul", "#stylinginspo", "#racunfashion"],
  fnb:       ["#kulineran", "#foodreview", "#jajananviral", "#reseppraktis"],
  tech:      ["#gadgetreview", "#techtok", "#unboxing", "#racungadget"],
  lifestyle: ["#lifehack", "#dailyvlog", "#selfimprovement", "#racunbelanja"],
};

const HASHTAG_COMMON = ["#ugccreator", "#fyp", "#racunbelanja", "#reviewjujur", "#viral"];

const KATEGORI_LABEL = {
  skincare: "skincare", fashion: "fashion item", fnb: "cemilan",
  tech: "gadget", lifestyle: "produk lifestyle",
};

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function fill(tpl, data) {
  return tpl
    .replaceAll("{produk}", data.produk)
    .replaceAll("{benefit}", data.benefit)
    .replaceAll("{kategori}", KATEGORI_LABEL[data.kategori]);
}

function generateContent(brief, persona) {
  const hook = fill(pick(HOOKS[brief.tone]), brief);
  const body = fill(pick(BODIES[brief.tone]), brief);
  const cta = pick(CTAS[brief.platform]);

  const scenes = [
    { label: "Hook (0–3 dtk)", text: hook, dir: pick(SCENE_DIRECTIONS) },
    { label: "Masalah (3–8 dtk)", text: fill(pick([
        "Aku sempat skeptis, soalnya udah sering kecewa sama {kategori} lain.",
        "Sebagai orang yang picky soal {kategori}, standar aku tinggi banget.",
      ]), brief), dir: pick(SCENE_DIRECTIONS) },
    { label: "Solusi (8–20 dtk)", text: body, dir: pick(SCENE_DIRECTIONS) },
    { label: "Bukti (20–28 dtk)", text: fill(pick([
        "Lihat sendiri hasilnya — {benefit}. Nggak perlu banyak drama.",
        "Ini bukan testimoni bayaran. {benefit}, titik.",
      ]), brief), dir: pick(SCENE_DIRECTIONS) },
    { label: "CTA (28–35 dtk)", text: cta, dir: "Close-up produk + teks CTA besar" },
  ];

  const caption = [
    fill(pick(CAPTION_OPENERS), brief),
    fill(pick([
      "{produk} ini beneran bikin {benefit}. udah dua minggu dan aku nggak nyesel sedikit pun.",
      "{produk} = jawaban dari doa-doa {kategori} aku selama ini. {benefit}!",
    ]), brief),
    `\n— ${persona.name}, AI creator kamu 🤍`,
  ].join(" ");

  const tags = [...new Set([
    ...HASHTAG_BANK[brief.kategori],
    ...HASHTAG_COMMON,
    "#" + brief.produk.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 20),
  ])].slice(0, 9);

  return { hook, scenes, caption, hashtags: tags.join(" ") };
}

/* ---------- STATE & DOM ---------- */

const $ = (sel) => document.querySelector(sel);

const state = {
  persona: PERSONAS[0],
  platform: "TikTok",
  tone: "santai",
  brief: null,
  output: null,
};

/* hero portrait */
$("#heroPortrait").innerHTML = makeAvatar(PERSONAS[0].palette);

/* persona grid */
const grid = $("#personaGrid");
PERSONAS.forEach((p, i) => {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "persona" + (i === 0 ? " is-selected" : "");
  card.innerHTML = `
    <div class="persona__avatar">${makeAvatar(p.palette)}</div>
    <p class="persona__name">${p.name}</p>
    <p class="persona__niche">${p.niche}</p>
    <p class="persona__vibe">${p.vibe}</p>`;
  card.addEventListener("click", () => {
    state.persona = p;
    grid.querySelectorAll(".persona").forEach((el) => el.classList.remove("is-selected"));
    card.classList.add("is-selected");
    $("#heroPortrait").innerHTML = makeAvatar(p.palette);
    if (state.brief) renderOutput();
  });
  grid.appendChild(card);
});

/* chips */
function bindChips(containerId, key) {
  const box = $(containerId);
  box.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    box.querySelectorAll(".chip").forEach((c) => c.classList.remove("is-active"));
    btn.classList.add("is-active");
    state[key] = btn.dataset.value;
  });
}
bindChips("#chipsPlatform", "platform");
bindChips("#chipsTone", "tone");

/* form submit */
$("#briefForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.brief = {
    produk: $("#inProduct").value.trim(),
    kategori: $("#inCategory").value,
    benefit: $("#inBenefit").value.trim(),
    platform: state.platform,
    tone: state.tone,
  };
  renderOutput();
  $("#hasil").hidden = false;
  $("#hasil").scrollIntoView({ behavior: "smooth" });
});

$("#btnRegen").addEventListener("click", () => {
  if (state.brief) renderOutput();
});

/* render hasil */
function renderOutput() {
  state.brief.platform = state.platform;
  state.brief.tone = state.tone;
  const out = generateContent(state.brief, state.persona);
  state.output = out;

  $("#phoneAvatar").innerHTML = makeAvatar(state.persona.palette);
  $("#phoneName").textContent = `@${state.persona.name.toLowerCase()}.ai · ${state.brief.platform}`;
  $("#phoneHook").textContent = out.hook;

  $("#outScript").innerHTML = out.scenes
    .map((s) => `<li><div><b>${s.label} · ${s.dir}</b>${s.text}</div></li>`)
    .join("");
  $("#outCaption").textContent = out.caption;
  $("#outHashtags").textContent = out.hashtags;
}

/* copy buttons */
const toast = $("#toast");
let toastTimer;

document.querySelectorAll(".copy").forEach((btn) => {
  btn.addEventListener("click", async () => {
    if (!state.output) return;
    const map = {
      script: state.output.scenes.map((s, i) => `${i + 1}. [${s.label}] (${s.dir})\n${s.text}`).join("\n\n"),
      caption: state.output.caption,
      hashtags: state.output.hashtags,
    };
    try {
      await navigator.clipboard.writeText(map[btn.dataset.copy]);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = map[btn.dataset.copy];
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    toast.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-show"), 1800);
  });
});
