/* ============================================================
   NEO Dashboard — Text to Image & Image to Video
   Mode demo: gambar dirender lokal (canvas generatif seeded),
   video dirender asli dari gambar upload (canvas → MediaRecorder).
   Untuk produksi, ganti isi runT2I()/runI2V() dengan panggilan API
   (fal.ai / Replicate / Higgsfield / dsb).
   ============================================================ */

/* ---------- KATALOG MODEL ---------- */

const T2I_MODELS = [
  { id: "flux-pro",   name: "FLUX.1 Pro",        vendor: "Black Forest Labs", tag: "Kualitas", speed: 3200, style: { hueShift: 0,   sat: 0.9, blobs: 9,  contrast: 1.15 } },
  { id: "flux-dev",   name: "FLUX.1 Dev",        vendor: "Black Forest Labs", tag: "Seimbang", speed: 2200, style: { hueShift: 20,  sat: 0.8, blobs: 8,  contrast: 1.05 } },
  { id: "sd35",       name: "SD 3.5 Large",      vendor: "Stability AI",      tag: "Kualitas", speed: 3000, style: { hueShift: 200, sat: 0.7, blobs: 7,  contrast: 1.1 } },
  { id: "sdxl",       name: "SDXL Turbo",        vendor: "Stability AI",      tag: "Cepat",    speed: 1100, style: { hueShift: 160, sat: 0.6, blobs: 6,  contrast: 0.95 } },
  { id: "mj7",        name: "Midjourney V7",     vendor: "Midjourney",        tag: "Artistik", speed: 3400, style: { hueShift: 300, sat: 1.0, blobs: 11, contrast: 1.25 } },
  { id: "dalle3",     name: "DALL·E 3",          vendor: "OpenAI",            tag: "Seimbang", speed: 2600, style: { hueShift: 40,  sat: 0.85, blobs: 8, contrast: 1.0 } },
  { id: "nano-banana",name: "Nano Banana",       vendor: "Google Gemini",     tag: "Populer",  speed: 1600, style: { hueShift: 55,  sat: 1.0, blobs: 9,  contrast: 1.22 } },
  { id: "imagen4",    name: "Imagen 4",          vendor: "Google",            tag: "Kualitas", speed: 2900, style: { hueShift: 120, sat: 0.75, blobs: 7, contrast: 1.08 } },
  { id: "ideogram3",  name: "Ideogram 3.0",      vendor: "Ideogram",          tag: "Tipografi",speed: 2400, style: { hueShift: 260, sat: 0.8, blobs: 6,  contrast: 1.2 } },
  { id: "recraft3",   name: "Recraft V3",        vendor: "Recraft",           tag: "Desain",   speed: 2300, style: { hueShift: 80,  sat: 0.95, blobs: 5, contrast: 1.18 } },
  { id: "phoenix",    name: "Leonardo Phoenix",  vendor: "Leonardo AI",       tag: "Artistik", speed: 2500, style: { hueShift: 330, sat: 0.9, blobs: 10, contrast: 1.12 } },
  { id: "playground", name: "Playground v3",     vendor: "Playground",        tag: "Cepat",    speed: 1400, style: { hueShift: 190, sat: 0.85, blobs: 8, contrast: 1.02 } },
  { id: "kandinsky",  name: "Kandinsky 3.1",     vendor: "Sber AI",           tag: "Abstrak",  speed: 1900, style: { hueShift: 220, sat: 1.0, blobs: 12, contrast: 1.3 } },
];

const I2V_MODELS = [
  { id: "kling21",   name: "Kling 2.1 Master",  vendor: "Kuaishou",   tag: "Kualitas", fps: 30 },
  { id: "gen4",      name: "Gen-4",             vendor: "Runway",     tag: "Sinematik",fps: 30 },
  { id: "veo3",      name: "Veo 3",             vendor: "Google",     tag: "Kualitas", fps: 30 },
  { id: "sora",      name: "Sora",              vendor: "OpenAI",     tag: "Kreatif",  fps: 30 },
  { id: "dream2",    name: "Dream Machine 2",   vendor: "Luma AI",    tag: "Seimbang", fps: 30 },
  { id: "pika22",    name: "Pika 2.2",          vendor: "Pika Labs",  tag: "Cepat",    fps: 24 },
  { id: "hailuo02",  name: "Hailuo 02",         vendor: "MiniMax",    tag: "Seimbang", fps: 25 },
  { id: "wan22",     name: "Wan 2.2",           vendor: "Alibaba",    tag: "Open",     fps: 24 },
  { id: "seedance",  name: "Seedance 1.0 Pro",  vendor: "ByteDance",  tag: "Kualitas", fps: 30 },
  { id: "ltx13b",    name: "LTX-Video 13B",     vendor: "Lightricks", tag: "Cepat",    fps: 25 },
  { id: "hunyuan",   name: "Hunyuan Video",     vendor: "Tencent",    tag: "Open",     fps: 24 },
  { id: "mochi",     name: "Mochi 1",           vendor: "Genmo",      tag: "Open",     fps: 24 },
];

/* ---------- UTIL ---------- */

const $ = (sel) => document.querySelector(sel);

function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------- KOMPONEN: MODEL PICKER & CHIPS ---------- */

const state = {
  tab: "t2i",
  t2iModel: T2I_MODELS[0],
  t2iRatio: "1:1",
  t2iCount: 4,
  i2vModel: I2V_MODELS[0],
  i2vMotion: "zoomin",
  i2vDur: 3,
  i2vImage: null,
};

function buildModelGrid(containerId, models, key) {
  const box = $(containerId);
  models.forEach((m, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "model" + (i === 0 ? " is-active" : "");
    btn.innerHTML = `
      <span class="model__name">${m.name}</span>
      <span class="model__vendor">${m.vendor}</span>
      <span class="model__tag">${m.tag}</span>`;
    btn.addEventListener("click", () => {
      state[key] = m;
      box.querySelectorAll(".model").forEach((el) => el.classList.remove("is-active"));
      btn.classList.add("is-active");
    });
    box.appendChild(btn);
  });
}

buildModelGrid("#t2iModels", T2I_MODELS, "t2iModel");
buildModelGrid("#i2vModels", I2V_MODELS, "i2vModel");

function bindChips(containerId, key, asNumber = false) {
  const box = $(containerId);
  box.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    box.querySelectorAll(".chip").forEach((c) => c.classList.remove("is-active"));
    btn.classList.add("is-active");
    state[key] = asNumber ? Number(btn.dataset.value) : btn.dataset.value;
  });
}

bindChips("#t2iRatio", "t2iRatio");
bindChips("#t2iCount", "t2iCount", true);
bindChips("#i2vMotion", "i2vMotion");
bindChips("#i2vDur", "i2vDur", true);

/* ---------- TAB SWITCH ---------- */

document.querySelectorAll(".side__item[data-tab]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.tab = btn.dataset.tab;
    document.querySelectorAll(".side__item[data-tab]").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    $("#tab-t2i").hidden = state.tab !== "t2i";
    $("#tab-i2v").hidden = state.tab !== "i2v";
    window.scrollTo({ top: 0 });
  });
});

/* ============================================================
   TEXT TO IMAGE (demo: canvas art generatif seeded)
   ============================================================ */

const RATIOS = { "1:1": [896, 896], "3:4": [768, 1024], "16:9": [1024, 576], "9:16": [576, 1024] };

function drawArt(canvas, seed, style) {
  const ctx = canvas.getContext("2d");
  const { width: w, height: h } = canvas;
  const rnd = mulberry32(seed);
  const baseHue = (rnd() * 360 + style.hueShift) % 360;
  const sat = Math.round(style.sat * 78);

  // latar gradient
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, `hsl(${baseHue}, ${sat}%, ${62 * style.contrast}%)`);
  bg.addColorStop(1, `hsl(${(baseHue + 60) % 360}, ${sat}%, ${30 / style.contrast}%)`);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // blob organik
  for (let i = 0; i < style.blobs; i++) {
    const cx = rnd() * w, cy = rnd() * h;
    const r = (0.12 + rnd() * 0.3) * Math.max(w, h);
    const hue = (baseHue + rnd() * 140 - 40 + 360) % 360;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, `hsla(${hue}, ${sat}%, ${45 + rnd() * 35}%, ${0.5 + rnd() * 0.4})`);
    g.addColorStop(1, `hsla(${hue}, ${sat}%, 50%, 0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(cx, cy, r, r * (0.5 + rnd() * 0.7), rnd() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // garis sweep chrome
  ctx.globalCompositeOperation = "overlay";
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = `hsla(${(baseHue + 180) % 360}, 20%, ${75 + rnd() * 20}%, ${0.25 + rnd() * 0.3})`;
    ctx.lineWidth = 2 + rnd() * 26;
    ctx.beginPath();
    ctx.moveTo(-50, rnd() * h);
    ctx.bezierCurveTo(w * 0.3, rnd() * h, w * 0.7, rnd() * h, w + 50, rnd() * h);
    ctx.stroke();
  }
  ctx.globalCompositeOperation = "source-over";

  // grain
  const grain = ctx.getImageData(0, 0, w, h);
  const d = grain.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rnd() - 0.5) * 22;
    d[i] += n; d[i + 1] += n; d[i + 2] += n;
  }
  ctx.putImageData(grain, 0, 0);

  // vignette
  const v = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.75);
  v.addColorStop(0, "rgba(0,0,0,0)");
  v.addColorStop(1, "rgba(0,0,0,0.32)");
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, w, h);
}

let t2iBusy = false;

$("#t2iGo").addEventListener("click", async () => {
  const prompt = $("#t2iPrompt").value.trim();
  if (!prompt) { $("#t2iPrompt").focus(); return; }
  if (t2iBusy) return;
  t2iBusy = true;

  const model = state.t2iModel;
  const [w, h] = RATIOS[state.t2iRatio];
  const n = state.t2iCount;
  const status = $("#t2iStatus");
  const results = $("#t2iResults");

  status.textContent = `Rendering · ${model.name}`;
  status.classList.add("is-busy");
  results.innerHTML = "";

  const slots = [];
  for (let i = 0; i < n; i++) {
    const slot = document.createElement("div");
    slot.className = "shot shot--loading";
    slot.style.aspectRatio = `${w} / ${h}`;
    results.appendChild(slot);
    slots.push(slot);
  }

  const negative = $("#t2iNegative").value.trim();
  const baseSeed = hashStr(prompt + "|" + negative + "|" + model.id + "|" + Date.now());

  await Promise.all(slots.map(async (slot, i) => {
    await sleep(model.speed * (0.6 + Math.random() * 0.35) + i * 420);
    const canvas = document.createElement("canvas");
    canvas.width = w; canvas.height = h;
    drawArt(canvas, baseSeed + i * 7919, model.style);

    slot.classList.remove("shot--loading");
    slot.style.removeProperty("aspect-ratio");
    slot.innerHTML = "";
    slot.appendChild(canvas);

    const badge = document.createElement("span");
    badge.className = "shot__model";
    badge.textContent = model.name;
    slot.appendChild(badge);

    const dl = document.createElement("a");
    dl.className = "shot__dl";
    dl.textContent = "Unduh";
    dl.download = `neo-${model.id}-${i + 1}.png`;
    dl.href = canvas.toDataURL("image/png");
    slot.appendChild(dl);
  }));

  status.textContent = `Selesai · ${n} gambar`;
  status.classList.remove("is-busy");
  t2iBusy = false;
});

/* ============================================================
   IMAGE TO VIDEO (render asli: canvas → MediaRecorder → webm)
   ============================================================ */

const drop = $("#i2vDrop");
const fileInput = $("#i2vFile");

drop.addEventListener("click", () => fileInput.click());
drop.addEventListener("dragover", (e) => { e.preventDefault(); drop.classList.add("is-over"); });
drop.addEventListener("dragleave", () => drop.classList.remove("is-over"));
drop.addEventListener("drop", (e) => {
  e.preventDefault();
  drop.classList.remove("is-over");
  if (e.dataTransfer.files[0]) loadImage(e.dataTransfer.files[0]);
});
fileInput.addEventListener("change", () => {
  if (fileInput.files[0]) loadImage(fileInput.files[0]);
});

function loadImage(file) {
  if (!file.type.startsWith("image/")) return;
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    state.i2vImage = img;
    $("#i2vDropInner").innerHTML = `<img class="drop__preview" src="${url}" alt="Pratinjau gambar sumber" />`;
    $("#i2vGo").disabled = false;
    $("#i2vStatus").textContent = "Siap render";
  };
  img.src = url;
}

const MOTIONS = {
  zoomin:   (t) => ({ scale: 1 + 0.28 * t, dx: 0, dy: 0 }),
  zoomout:  (t) => ({ scale: 1.28 - 0.28 * t, dx: 0, dy: 0 }),
  pan:      (t) => ({ scale: 1.18, dx: (t - 0.5) * 0.22, dy: 0 }),
  kenburns: (t) => ({ scale: 1 + 0.22 * t, dx: (t - 0.5) * 0.12, dy: (0.5 - t) * 0.08 }),
  handheld: (t) => ({
    scale: 1.12 + Math.sin(t * Math.PI * 4) * 0.012,
    dx: Math.sin(t * Math.PI * 6) * 0.012,
    dy: Math.cos(t * Math.PI * 5) * 0.01,
  }),
};

let i2vBusy = false;

$("#i2vGo").addEventListener("click", async () => {
  if (!state.i2vImage || i2vBusy) return;
  i2vBusy = true;

  const img = state.i2vImage;
  const model = state.i2vModel;
  const motion = MOTIONS[state.i2vMotion];
  const dur = state.i2vDur * 1000;

  const status = $("#i2vStatus");
  const box = $("#i2vBox");
  const progress = $("#i2vProgress");
  const fill = $("#i2vProgressFill");

  status.textContent = `Rendering · ${model.name}`;
  status.classList.add("is-busy");
  box.innerHTML = `<div class="results__empty">Merender frame…</div>`;
  progress.hidden = false;
  fill.style.width = "0%";

  // canvas ukuran 720p mengikuti orientasi gambar
  const landscape = img.width >= img.height;
  const canvas = document.createElement("canvas");
  canvas.width = landscape ? 1280 : 720;
  canvas.height = landscape ? 720 : 1280;
  const ctx = canvas.getContext("2d");

  const stream = canvas.captureStream(model.fps);
  const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
    ? "video/webm;codecs=vp9" : "video/webm";
  const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 8_000_000 });
  const chunks = [];
  rec.ondataavailable = (e) => chunks.push(e.data);

  const done = new Promise((resolve) => {
    rec.onstop = () => resolve(new Blob(chunks, { type: "video/webm" }));
  });

  // cover-fit dasar
  const cover = Math.max(canvas.width / img.width, canvas.height / img.height);

  rec.start();
  const t0 = performance.now();

  await new Promise((resolve) => {
    function frame(now) {
      const t = Math.min((now - t0) / dur, 1);
      const { scale, dx, dy } = motion(t);
      const s = cover * scale;
      const dw = img.width * s, dh = img.height * s;
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(
        img,
        (canvas.width - dw) / 2 + dx * canvas.width,
        (canvas.height - dh) / 2 + dy * canvas.height,
        dw, dh
      );
      fill.style.width = `${Math.round(t * 100)}%`;
      if (t < 1) requestAnimationFrame(frame);
      else resolve();
    }
    requestAnimationFrame(frame);
  });

  rec.stop();
  const blob = await done;
  const url = URL.createObjectURL(blob);

  box.innerHTML = "";
  const video = document.createElement("video");
  video.src = url;
  video.controls = true;
  video.loop = true;
  video.autoplay = true;
  video.muted = true;
  box.appendChild(video);

  const actions = document.createElement("div");
  actions.className = "video-actions";
  actions.innerHTML = `<a href="${url}" download="neo-${model.id}.webm">Unduh Video</a>`;
  box.appendChild(actions);

  progress.hidden = true;
  status.textContent = `Selesai · ${state.i2vDur} dtk · ${model.name}`;
  status.classList.remove("is-busy");
  i2vBusy = false;
});
