// ===== EDIT HERE =====
const MONTH = "11th";
const START_DATE = ""; // the day you became a couple, as "YYYY-MM-DD"
const SONG = ""; // optional: "song.mp3" in the same folder. Empty = built-in melody

const steps = [
  {
    title: `Happy ${MONTH} Monthsary, Baby!`,
    text: `Hiiiii baby happy ${MONTH} monthsary mygoddd hapit na gyod ta 1 year ang bilis lang nang panahon. I would like to thank you for another month with you and thank you for the time, efforts, and our ups and downs, Naa pa gyapon ang never ending love. It alone is enough na paka hatag og kusog sa pang everyday life, again thank you baby`,
    image:
      "https://static.klipy.com/ii/4493325008d34b7bf8cd6813cd5c1619/3e/58/olHHAhf9TDhFFaIY.gif",
  },
  {
    title: "Endless Love & Missing You",
    text: "I miss you so much, also i would to say sorry sa mga events, actions, and mga endeavors na wala nimo nagustoha",
    image:
      "hands.jpeg",
  },
  {
    title: "More Memories to Come",
    text: "I hope more memories, bondings, dates, and cuddles to come because god dili gyod enough miskan pa og unsaon, plus more blessings to come for us!",
    image: "pic.jpeg",
  },
  {
    title: "Always Got Your Back",
    text: "If ever need ko nimo, I will always support you especialy sa upcoming events sa imong life. Thank you talaga baby for being part of my life, you are one of the best things that ever happened to me, and I am super grateful and thankful.",
    image: "pictiktok.jpeg",
  },
  {
    title: "My Forever Love 💕",
    text: `I love you so much babyyy koooo! I know na words are not enough so ehardfck lang tika pag uli nko dha 😉. Once again happy ${MONTH} monthsary babyyy i love youuuuu 💗💞`,
    image: "https://media.tenor.com/j687jXLdgz0AAAAm/kiss-cute.webp",
  },
];
const gallery = [...steps.map((s) => s.image), "pic2.jpg", "pic3.jpeg"]; // add more file names here
// =====================

const $ = (id) => document.getElementById(id);
const FALLBACK = "https://placehold.co/600x400/d8b4fe/3b0764?text=Our+Memory";
let current = 0;

// ----- Title and days counter -----

document.title = `Happy ${MONTH} Monthsary Baby`;
$("mainTitle").textContent = `Happy ${MONTH} Monthsary Baby!`;

if (START_DATE) {
  const [y, m, d] = START_DATE.split("-").map(Number);
  const now = new Date();
  const days = Math.round(
    (Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(y, m - 1, d)) / 864e5,
  );
  if (days >= 0) {
    $("days").textContent = days;
    $("counter").hidden = false;
  }
}

// ----- Stars, falling hearts and confetti -----
for (let i = 0; i < 35; i++) {
  const s = document.createElement("div");
  s.className = "star";
  s.style.cssText = `left:${Math.random() * 100}vw;top:${Math.random() * 100}vh;animation-delay:${Math.random() * 4}s`;
  document.body.appendChild(s);
}

function drop(symbols) {
  const el = document.createElement("div");
  el.className = "fall";
  el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  el.style.cssText = `left:${Math.random() * 95}vw;font-size:${14 + Math.random() * 18}px;animation-duration:${4 + Math.random() * 4}s`;
  el.onanimationend = () => el.remove();
  document.body.appendChild(el);
}
setInterval(() => {
  if (!document.hidden) drop(["💜", "💗", "🌸"]);
}, 700);
function confetti() {
  for (let i = 0; i < 35; i++) setTimeout(() => drop(["🎉", "✨", "💜", "💖"]), i * 30);
}

// ----- 3D flower -----
function bloom(el) {
  const b = document.createElement("div");
  b.className = "bloom";
  // [count, width, height, tilt, lift, color, tip]
  [
    [9, 44, 76, 14, 0, "#6a1bb5", "#c77dff"],
    [8, 38, 60, 36, 4, "#d6338a", "#ff9ed2"],
    [6, 30, 44, 60, 8, "#e668c0", "#ffd6f0"],
  ].forEach(([n, w, h, tilt, z, c1, c2], layer) => {
    for (let i = 0; i < n; i++) {
      const p = document.createElement("div");
      p.className = "petal";
      p.style.cssText = `width:${w}px;height:${h}px;left:${-w / 2}px;background:linear-gradient(to top,${c1},${c2});transform:translateZ(${z}px) rotateZ(${(i * 360) / n + layer * 20}deg) rotateX(${-tilt}deg)`;
      b.appendChild(p);
    }
  });
  [14, 17, 20].forEach((z) => {
    const c = document.createElement("div");
    c.className = "core";
    c.style.transform = `translateZ(${z}px)`;
    b.appendChild(c);
  });
  el.appendChild(b);
}
document.querySelectorAll(".flower").forEach(bloom);

// Flower turns on its own; drag it to turn it yourself
let angle = 0,
  dragX = null;
document.addEventListener("pointerdown", (e) => {
  if (e.target.closest(".flower")) dragX = e.clientX;
});
document.addEventListener("pointermove", (e) => {
  if (dragX !== null) {
    angle += (e.clientX - dragX) * 1.2;
    dragX = e.clientX;
  }
});
["pointerup", "pointercancel"].forEach((n) => document.addEventListener(n, () => (dragX = null)));

// ----- Butterflies and animation loop -----
const flies = [
  ["#f0abfc", "#7e22ce"],
  ["#fbcfe8", "#db2777"],
  ["#ddd6fe", "#6d28d9"],
  ["#f5d0fe", "#c026d3"],
  ["#fce7f3", "#a855f7"],
].map(([c1, c2], i) => {
  const el = document.createElement("div");
  el.className = "fly";
  el.style.cssText = `--c1:${c1};--c2:${c2}`;
  el.innerHTML = '<i class="wing l"></i><i class="wing r"></i><i class="bug"></i>';
  document.body.appendChild(el);
  return { el, seed: i * 1.7 + 1, size: 0.7 + i * 0.1 };
});

let last = 0;
function animate(now) {
  const dt = Math.min(now - last, 50);
  last = now;
  if (dragX === null) angle += dt * 0.06; // turning speed
  document
    .querySelectorAll(".bloom")
    .forEach((b) => (b.style.transform = `rotateX(55deg) rotateZ(${angle}deg)`));
  const t = now / 1000;
  flies.forEach((f) => {
    const p = t * (0.12 + f.seed * 0.012) + f.seed * 2;
    const x = innerWidth * (0.5 + 0.44 * Math.sin(p * 1.3));
    const y =
      innerHeight * (0.5 + 0.42 * Math.sin(p * 0.9 + f.seed)) + 12 * Math.sin(t * 5 + f.seed);
    f.el.style.transform = `translate(${x}px,${y}px) rotate(${25 * Math.cos(p * 1.3)}deg) scale(${f.size})`;
  });
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);

// ----- Screens and story steps -----
function show(id) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.toggle("active", s.id === id));
}

function photo(src) {
  const img = new Image();
  img.alt = "Our memory";
  img.onerror = () => {
    img.onerror = null;
    img.src = FALLBACK;
  };
  img.src = src;
  return img;
}

function render() {
  const body = $("storyBody"),
    done = current === steps.length;
  $("stepLabel").textContent = done ? "Complete" : `Step ${current + 1} of ${steps.length}`;
  $("dots").innerHTML = steps
    .map((_, i) => `<div class="dot ${done || i === current ? "on" : ""}"></div>`)
    .join("");
  $("backBtn").hidden = current === 0;
  $("nextBtn").textContent = done
    ? "Start Over ↺"
    : current === steps.length - 1
      ? "Finish 💖"
      : "Next Step →";
  if (done) {
    body.innerHTML = `<div class="flower mini" style="margin-top:6vh"></div><div class="letter" style="margin-top:30px"><h2>Happy ${MONTH} Monthsary!</h2><p class="text">I love you so much baby koo! ✨</p></div>`;
    bloom(body.querySelector(".flower"));
    confetti();
  } else {
    const s = steps[current];
    body.innerHTML = `<div class="letter"><h2>${s.title}</h2><p class="text">${s.text}</p></div>`;
    const img = photo(s.image);
    img.className = "photo";
    body.prepend(img);
  }
  body.scrollTop = 0;
}

// ----- Gallery -----
gallery.forEach((src) => {
  const img = photo(src);
  img.onclick = () => {
    $("viewerImg").src = img.src;
    $("viewer").classList.add("open");
  };
  $("grid").appendChild(img);
});
$("viewer").onclick = () => $("viewer").classList.remove("open");

// ----- Music -----
let playing = false,
  audio,
  ctx,
  timer,
  note = 0;
const melody = [
  523.25, 659.25, 783.99, 659.25, 440, 523.25, 659.25, 523.25, 349.23, 440, 523.25, 440, 392,
  493.88, 587.33, 493.88,
];
function tone() {
  const o = ctx.createOscillator(),
    g = ctx.createGain(),
    t = ctx.currentTime;
  o.frequency.value = melody[note++ % melody.length];
  g.gain.setValueAtTime(0.001, t);
  g.gain.exponentialRampToValueAtTime(0.12, t + 0.03);
  g.gain.exponentialRampToValueAtTime(0.001, t + 1.1);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + 1.2);
}
function setMusic(on) {
  if (on === playing) return;
  playing = on;
  $("music").textContent = on ? "🎵" : "🔇";
  if (SONG) {
    if (!audio) {
      audio = new Audio(SONG);
      audio.loop = true;
    }
    on
      ? audio.play().catch(() => {
          playing = false;
          $("music").textContent = "🔇";
        })
      : audio.pause();
  } else {
    clearInterval(timer);
    if (on) {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      ctx.resume();
      tone();
      timer = setInterval(tone, 450);
    }
  }
}
$("music").onclick = () => setMusic(!playing);

// ----- Buttons -----
function goTo(step) {
  current = step;
  render();
}
$("openBtn").onclick = () => {
  goTo(0);
  show("story");
  setMusic(true);
  confetti();
};
$("galleryBtn").onclick = () => show("gallery");
$("nextBtn").onclick = () => goTo(current === steps.length ? 0 : current + 1);
$("backBtn").onclick = () => goTo(current - 1);
document.querySelectorAll(".close").forEach((b) => (b.onclick = () => show("start")));

// Swipe left or right on the card to change steps
let touch = null;
$("storyBody").addEventListener(
  "touchstart",
  (e) => {
    touch = e.target.closest(".flower")
      ? null
      : { x: e.touches[0].clientX, y: e.touches[0].clientY };
  },
  { passive: true },
);
$("storyBody").addEventListener("touchend", (e) => {
  if (!touch) return;
  const dx = e.changedTouches[0].clientX - touch.x,
    dy = e.changedTouches[0].clientY - touch.y;
  touch = null;
  if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy)) return;
  if (dx < 0 && current < steps.length) goTo(current + 1);
  else if (dx > 0 && current > 0) goTo(current - 1);
});
