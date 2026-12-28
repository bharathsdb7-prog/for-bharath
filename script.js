/* ==========================================================================
   Dhanushya's Birthday & New Year 2027 Celebration Script
   ========================================================================== */

/**
 * Permanent Birthday Gallery Photos
 * Place image files inside celebration/photos/ and add their path to `src`.
 * Leave `src: ""` to show a cute pink placeholder frame (tapping lets her
 * preview a photo directly from her device in the browser).
 */
const GALLERY_PHOTOS = [
  { src: "photos/photo-01.jpg", caption: "Always In My Arms 🤗❤️", tilt: "-2.2deg", icon: "👑", pos: "center 25%" },
  { src: "photos/photo-02.jpg", caption: "Our Silly Little Moments 😂💗", tilt: "1.8deg", icon: "🌸", pos: "center 35%" },
  { src: "photos/photo-03.jpg", caption: "Sweetest Cafe Date 🍨✨", tilt: "-1.5deg", icon: "🎀", pos: "center 40%" },
  { src: "photos/photo-04.jpg", caption: "Prettiest Smile Ever 💖", tilt: "2.2deg", icon: "🦋", pos: "center 28%" },
  { src: "photos/photo-05.jpg", caption: "My Heart Forever 💕", tilt: "-2deg", icon: "🌷", pos: "center 25%" },
  { src: "photos/photo-06.jpg", caption: "Too Cute To Hide 🙈❤️", tilt: "1.6deg", icon: "💎", pos: "center 30%" },
  { src: "photos/photo-07.jpg", caption: "Long Rides With You 🛵💞", tilt: "-1.8deg", icon: "🌹", pos: "center 25%" },
  { src: "photos/photo-08.jpg", caption: "Where It All Began 🏫💗", tilt: "2deg", icon: "✨", pos: "center 20%" },
  { src: "photos/photo-09.jpg", caption: "Holding On Forever 💛", tilt: "-1.6deg", icon: "🫶", pos: "center 45%" },
  { src: "photos/photo-10.jpg", caption: "All Yours, Always ❤️", tilt: "1.4deg", icon: "🎂", pos: "center 30%" },
];

const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* --------------------------------------------------------------------------
   DOM References
   -------------------------------------------------------------------------- */
const body = document.body;
const magicCurtain = document.getElementById("magicCurtain");
const ambientLayer = document.getElementById("ambientLayer");
const floatingNav = document.getElementById("floatingNav");

const viewSorry = document.getElementById("viewSorry");
const viewMenu = document.getElementById("viewMenu");
const viewBirthday = document.getElementById("viewBirthday");
const viewNewYear = document.getElementById("viewNewYear");

const tabBirthday = document.getElementById("tabBirthday");
const tabNewYear = document.getElementById("tabNewYear");

const fxCanvas = document.getElementById("fxCanvas");
const ctx = fxCanvas.getContext("2d");

let currentMode = "menu";
let autoFireworksTimer = null;
let countdownTimer = null;
let finaleObserver = null;
let finaleCelebrated = false;

/* --------------------------------------------------------------------------
   Canvas Setup & High-Craft Particle Engine (Confetti + Heart Fireworks)
   -------------------------------------------------------------------------- */
let particles = [];
let animationFrameId = null;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  fxCanvas.width = Math.floor(window.innerWidth * dpr);
  fxCanvas.height = Math.floor(window.innerHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const PINK_GOLD_COLORS = [
  "#ff4f93",
  "#ff85b5",
  "#ffc6dc",
  "#ffe28a",
  "#f5c451",
  "#ffffff",
  "#ff6ca3",
];

const NYE_COLORS = [
  "#ffe8a3",
  "#f5c451",
  "#ff7eb6",
  "#a78bfa",
  "#7dd3fc",
  "#ffffff",
  "#ff9ec4",
];

function startLoop() {
  if (animationFrameId !== null) return;
  const tick = () => {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    const next = [];

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.life -= 1;
      if (p.life <= 0) continue;

      p.vx *= p.drag;
      p.vy *= p.drag;
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.spin;

      const alpha = Math.max(0, Math.min(1, p.life / p.maxLife));
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;

      if (p.shape === "confetti") {
        ctx.fillRect(-p.size, -p.size * 0.45, p.size * 2, p.size * 0.9);
      } else if (p.shape === "heart") {
        const s = p.size * 0.65;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.4);
        ctx.bezierCurveTo(-s, -s * 0.5, -s * 1.6, s * 0.7, 0, s * 1.8);
        ctx.bezierCurveTo(s * 1.6, s * 0.7, s, -s * 0.5, 0, s * 0.4);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      next.push(p);
    }

    particles = next;
    if (particles.length > 0) {
      animationFrameId = window.requestAnimationFrame(tick);
    } else {
      animationFrameId = null;
    }
  };
  animationFrameId = window.requestAnimationFrame(tick);
}

function launchConfetti(count = 110, palette = PINK_GOLD_COLORS, originYRatio = 0.25) {
  if (REDUCED_MOTION) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  for (let i = 0; i < count; i += 1) {
    const spreadFromCenter = Math.random() < 0.55;
    const x = spreadFromCenter ? w * 0.5 + (Math.random() - 0.5) * (w * 0.28) : Math.random() * w;
    const y = spreadFromCenter ? h * originYRatio : -18 - Math.random() * 80;
    const angle = spreadFromCenter ? -Math.PI / 2 + (Math.random() - 0.5) * 1.8 : Math.PI / 2;
    const speed = spreadFromCenter ? 4 + Math.random() * 9 : 1.5 + Math.random() * 3;
    const life = 95 + Math.floor(Math.random() * 75);
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (spreadFromCenter ? 2.2 : 0),
      gravity: 0.14 + Math.random() * 0.06,
      drag: 0.985,
      size: 4 + Math.random() * 4.5,
      color: palette[Math.floor(Math.random() * palette.length)],
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.22,
      shape: Math.random() < 0.22 ? "heart" : "confetti",
      life,
      maxLife: life,
    });
  }
  startLoop();
}

function launchHeartFirework(cx, cy, palette = PINK_GOLD_COLORS, scale = 1) {
  if (REDUCED_MOTION) return;
  const steps = 46;
  const color = palette[Math.floor(Math.random() * palette.length)];
  for (let i = 0; i < steps; i += 1) {
    const t = (Math.PI * 2 * i) / steps;
    const hx = 16 * Math.pow(Math.sin(t), 3);
    const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    const speed = (0.34 + Math.random() * 0.06) * scale;
    const life = 68 + Math.floor(Math.random() * 28);
    particles.push({
      x: cx,
      y: cy,
      vx: hx * speed,
      vy: hy * speed,
      gravity: 0.045,
      drag: 0.962,
      size: 2.8 + Math.random() * 1.8,
      color: i % 5 === 0 ? "#ffe79e" : color,
      rotation: 0,
      spin: 0,
      shape: i % 4 === 0 ? "heart" : "circle",
      life,
      maxLife: life,
    });
  }
  startLoop();
}

function launchClassicFirework(cx, cy, palette = NYE_COLORS) {
  if (REDUCED_MOTION) return;
  const count = 48;
  const baseColor = palette[Math.floor(Math.random() * palette.length)];
  const accentColor = palette[Math.floor(Math.random() * palette.length)];
  for (let i = 0; i < count; i += 1) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
    const speed = 2.2 + Math.random() * 4.8;
    const life = 62 + Math.floor(Math.random() * 34);
    particles.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      gravity: 0.065,
      drag: 0.962,
      size: 2.2 + Math.random() * 2.2,
      color: i % 3 === 0 ? accentColor : baseColor,
      rotation: 0,
      spin: 0,
      shape: "circle",
      life,
      maxLife: life,
    });
  }
  startLoop();
}

function launchFireworkShow(mode) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const bursts = mode === "heart" ? 5 : 6;
  for (let i = 0; i < bursts; i += 1) {
    window.setTimeout(() => {
      const x = w * (0.16 + Math.random() * 0.68);
      const y = h * (0.16 + Math.random() * 0.36);
      if (mode === "heart") {
        launchHeartFirework(x, y, PINK_GOLD_COLORS, 0.72 + Math.random() * 0.36);
      } else if (i % 3 === 0) {
        launchHeartFirework(x, y, NYE_COLORS, 0.65);
      } else {
        launchClassicFirework(x, y, NYE_COLORS);
      }
    }, i * 260);
  }
}

/* --------------------------------------------------------------------------
   Ambient Layer (Floating Hearts, Rose Petals, Sparkles, Balloons)
   -------------------------------------------------------------------------- */
function populateBalloons() {
  const container = document.getElementById("bdayBalloons");
  if (!container) return;
  container.innerHTML = "";
  const colors = [
    ["#ff75ad", "#d82d74"],
    ["#ff9ec7", "#e84a8b"],
    ["#ffd1e4", "#f26da2"],
    ["#ff5e9c", "#b81e60"],
    ["#ffe69e", "#e5a92a"],
  ];
  const count = window.innerWidth < 600 ? 7 : 12;
  for (let i = 0; i < count; i += 1) {
    const b = document.createElement("span");
    b.className = "balloon";
    const [c1, c2] = colors[i % colors.length];
    b.style.setProperty("--bc", c1);
    b.style.setProperty("--bd", c2);
    b.style.setProperty("--bw", `${44 + Math.random() * 24}px`);
    b.style.setProperty("--dur", `${12 + Math.random() * 8}s`);
    b.style.setProperty("--delay", `${-Math.random() * 14}s`);
    b.style.setProperty("--sway", `${(Math.random() > 0.5 ? 1 : -1) * (18 + Math.random() * 24)}px`);
    b.style.left = `${(i / count) * 94 + Math.random() * 5}%`;
    container.appendChild(b);
  }
}

function populateAmbient(mode) {
  ambientLayer.innerHTML = "";
  if (REDUCED_MOTION) return;

  if (mode === "birthday") {
    const hearts = ["💗", "💖", "💕", "❤️", "🩷"];
    const heartCount = window.innerWidth < 600 ? 8 : 13;
    for (let i = 0; i < heartCount; i += 1) {
      const el = document.createElement("span");
      el.className = "ambient-item ambient-heart";
      el.textContent = hearts[i % hearts.length];
      el.style.left = `${Math.random() * 96}%`;
      el.style.fontSize = `${14 + Math.random() * 16}px`;
      el.style.animationDuration = `${9 + Math.random() * 8}s`;
      el.style.animationDelay = `${-Math.random() * 14}s`;
      ambientLayer.appendChild(el);
    }

    const petalCount = window.innerWidth < 600 ? 10 : 18;
    for (let i = 0; i < petalCount; i += 1) {
      const p = document.createElement("span");
      p.className = "ambient-item ambient-petal";
      p.style.left = `${Math.random() * 100}%`;
      p.style.setProperty("--size", `${10 + Math.random() * 8}px`);
      p.style.setProperty("--drift", `${(Math.random() > 0.5 ? 1 : -1) * (28 + Math.random() * 44)}px`);
      p.style.animationDuration = `${8 + Math.random() * 7}s`;
      p.style.animationDelay = `${-Math.random() * 13}s`;
      ambientLayer.appendChild(p);
    }
  } else if (mode === "newyear") {
    const starCount = window.innerWidth < 600 ? 16 : 26;
    for (let i = 0; i < starCount; i += 1) {
      const s = document.createElement("span");
      s.className = "ambient-item ambient-sparkle";
      s.textContent = i % 3 === 0 ? "✦" : "·";
      s.style.left = `${Math.random() * 98}%`;
      s.style.top = `${Math.random() * 98}%`;
      s.style.fontSize = i % 3 === 0 ? `${10 + Math.random() * 12}px` : "22px";
      s.style.animationDuration = `${2.2 + Math.random() * 3.2}s`;
      s.style.animationDelay = `${-Math.random() * 4}s`;
      ambientLayer.appendChild(s);
    }
  } else {
    const glyphs = ["✨", "💗", "✦"];
    for (let i = 0; i < 14; i += 1) {
      const g = document.createElement("span");
      g.className = "ambient-item ambient-sparkle";
      g.textContent = glyphs[i % glyphs.length];
      g.style.left = `${Math.random() * 96}%`;
      g.style.top = `${Math.random() * 96}%`;
      g.style.fontSize = `${14 + Math.random() * 12}px`;
      g.style.animationDuration = `${2.8 + Math.random() * 3.2}s`;
      g.style.animationDelay = `${-Math.random() * 4}s`;
      ambientLayer.appendChild(g);
    }
  }
}

/* --------------------------------------------------------------------------
   Experience Switching (Menu / Birthday / New Year 2027)
   -------------------------------------------------------------------------- */
function stopAutoFireworks() {
  if (autoFireworksTimer) {
    window.clearInterval(autoFireworksTimer);
    autoFireworksTimer = null;
  }
}

function startNewYearAutoFireworks() {
  stopAutoFireworks();
  if (REDUCED_MOTION) return;
  autoFireworksTimer = window.setInterval(() => {
    if (currentMode !== "newyear") return;
    const x = window.innerWidth * (0.14 + Math.random() * 0.72);
    const y = window.innerHeight * (0.14 + Math.random() * 0.34);
    if (Math.random() < 0.25) {
      launchHeartFirework(x, y, NYE_COLORS, 0.65);
    } else {
      launchClassicFirework(x, y, NYE_COLORS);
    }
  }, 1900);
}

function activateMode(mode, withCurtain = true) {
  const apply = () => {
    currentMode = mode;
    particles = [];
    stopAutoFireworks();

    body.classList.remove("mode-sorry", "mode-menu", "mode-birthday", "mode-newyear");
    body.classList.add(`mode-${mode}`);

    if (viewSorry) viewSorry.hidden = mode !== "sorry";
    viewMenu.hidden = mode !== "menu";
    viewBirthday.hidden = mode !== "birthday";
    viewNewYear.hidden = mode !== "newyear";
    floatingNav.hidden = mode === "menu" || mode === "sorry";

    tabBirthday.setAttribute("aria-selected", String(mode === "birthday"));
    tabNewYear.setAttribute("aria-selected", String(mode === "newyear"));

    populateAmbient(mode);
    window.scrollTo(0, 0);

    if (mode === "birthday") {
      populateBalloons();
      observeReveals();
      window.setTimeout(() => launchConfetti(90, PINK_GOLD_COLORS, 0.3), 260);
      window.history.replaceState(null, "", "#birthday");
    } else if (mode === "newyear") {
      observeReveals();
      startCountdown();
      startNewYearAutoFireworks();
      window.setTimeout(() => launchFireworkShow("nye"), 260);
      window.history.replaceState(null, "", "#newyear-2027");
    } else if (mode === "sorry") {
      if (typeof resetSorryScreen === "function") resetSorryScreen();
      window.history.replaceState(null, "", "#sorry");
    } else {
      window.history.replaceState(null, "", "#menu");
    }
    if (musicPlaying) restartMusicLoop();
  };

  if (!withCurtain || REDUCED_MOTION) {
    apply();
    return;
  }

  magicCurtain.classList.add("active");
  window.setTimeout(() => {
    apply();
    window.setTimeout(() => {
      magicCurtain.classList.remove("active");
    }, 180);
  }, 360);
}

document.getElementById("openBirthdayBtn").addEventListener("click", () => activateMode("birthday"));
document.getElementById("openNewYearBtn").addEventListener("click", () => activateMode("newyear"));
document.getElementById("backToMenuBtn").addEventListener("click", () => activateMode("menu"));
document.getElementById("nyeMenuBtn").addEventListener("click", () => activateMode("menu"));
document.getElementById("oneMoreSurpriseBtn").addEventListener("click", () => activateMode("newyear"));

document.querySelectorAll("[data-switch]").forEach((btn) => {
  btn.addEventListener("click", () => activateMode(btn.getAttribute("data-switch")));
});

document.getElementById("confettiBurstBtn").addEventListener("click", () => {
  if (currentMode === "birthday") {
    launchConfetti(95, PINK_GOLD_COLORS, 0.3);
    launchHeartFirework(window.innerWidth * 0.5, window.innerHeight * 0.32, PINK_GOLD_COLORS, 0.85);
  } else {
    launchFireworkShow("nye");
  }
});

/* --------------------------------------------------------------------------
   Birthday Cake Surprise
   -------------------------------------------------------------------------- */
const cakeStage = document.getElementById("cakeStage");
const blowCandlesBtn = document.getElementById("blowCandlesBtn");
const relightCandlesBtn = document.getElementById("relightCandlesBtn");
const wishReveal = document.getElementById("wishReveal");
const cakePromptText = document.getElementById("cakePromptText");
const candles = Array.from(document.querySelectorAll("#cakeCandles .candle"));

document.getElementById("heroConfettiBtn").addEventListener("click", () => {
  launchConfetti(120, PINK_GOLD_COLORS, 0.38);
  launchHeartFirework(window.innerWidth * 0.5, window.innerHeight * 0.28, PINK_GOLD_COLORS, 0.9);
});

blowCandlesBtn.addEventListener("click", () => {
  blowCandlesBtn.disabled = true;

  candles.forEach((candle, idx) => {
    window.setTimeout(() => {
      candle.classList.add("out");
    }, idx * 140);
  });

  window.setTimeout(() => {
    cakeStage.classList.add("candles-out");
    cakePromptText.textContent = "All your candles are blown out — your wish is flying to the stars! ✨";
    blowCandlesBtn.hidden = true;
    blowCandlesBtn.disabled = false;
    relightCandlesBtn.hidden = false;
    wishReveal.hidden = false;

    launchConfetti(180, PINK_GOLD_COLORS, 0.36);
    launchFireworkShow("heart");
  }, candles.length * 140 + 280);
});

relightCandlesBtn.addEventListener("click", () => {
  candles.forEach((candle) => candle.classList.remove("out"));
  cakeStage.classList.remove("candles-out");
  cakePromptText.textContent = "Close your eyes, think of your happiest dream, and blow out the glowing candles.";
  wishReveal.hidden = true;
  relightCandlesBtn.hidden = true;
  blowCandlesBtn.hidden = false;
});

/* --------------------------------------------------------------------------
   Birthday Photo Gallery (Placeholders + Instant Local Preview + Lightbox)
   -------------------------------------------------------------------------- */
const pinkGalleryGrid = document.getElementById("pinkGalleryGrid");
const galleryFileInput = document.getElementById("galleryFileInput");
const photoLightbox = document.getElementById("photoLightbox");
const lbImg = document.getElementById("lbImg");
const lbCaption = document.getElementById("lbCaption");
const lbClose = document.getElementById("lbClose");

let activeUploadIndex = null;

function renderBirthdayGallery() {
  pinkGalleryGrid.innerHTML = "";
  GALLERY_PHOTOS.forEach((photo, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "pink-frame";
    card.style.setProperty("--tilt", photo.tilt || "0deg");
    card.setAttribute("aria-label", photo.src ? `View photo: ${photo.caption}` : `Add photo for ${photo.caption}`);

    const bow = document.createElement("span");
    bow.className = "frame-bow";
    bow.setAttribute("aria-hidden", "true");
    bow.textContent = "🎀";
    card.appendChild(bow);

    const win = document.createElement("div");
    win.className = "frame-window";

    if (photo.src) {
      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.caption;
      img.loading = "lazy";
      if (photo.pos) img.style.objectPosition = photo.pos;
      win.appendChild(img);
    } else {
      const icon = document.createElement("span");
      icon.className = "frame-placeholder-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = photo.icon || "💖";

      const hint = document.createElement("span");
      hint.className = "frame-placeholder-hint";
      hint.textContent = "+ Add Her Photo";

      win.appendChild(icon);
      win.appendChild(hint);
    }

    card.appendChild(win);

    const cap = document.createElement("span");
    cap.className = "frame-caption";
    cap.textContent = photo.caption;
    card.appendChild(cap);

    card.addEventListener("click", () => {
      if (photo.src) {
        lbImg.src = photo.src;
        lbImg.alt = photo.caption;
        lbCaption.textContent = photo.caption;
        photoLightbox.hidden = false;
      } else {
        activeUploadIndex = index;
        galleryFileInput.value = "";
        galleryFileInput.click();
      }
    });

    pinkGalleryGrid.appendChild(card);
  });
}

galleryFileInput.addEventListener("change", () => {
  const file = galleryFileInput.files && galleryFileInput.files[0];
  if (!file || activeUploadIndex === null) return;
  const objectUrl = URL.createObjectURL(file);
  GALLERY_PHOTOS[activeUploadIndex].src = objectUrl;
  renderBirthdayGallery();
  launchConfetti(60, PINK_GOLD_COLORS, 0.5);
});

lbClose.addEventListener("click", () => {
  photoLightbox.hidden = true;
});

photoLightbox.addEventListener("click", (event) => {
  if (event.target === photoLightbox) photoLightbox.hidden = true;
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !photoLightbox.hidden) {
    photoLightbox.hidden = true;
  }
});

renderBirthdayGallery();

/* Finale Fireworks Button */
document.getElementById("finaleFireworksBtn").addEventListener("click", () => {
  launchConfetti(140, PINK_GOLD_COLORS, 0.35);
  launchFireworkShow("heart");
});

/* --------------------------------------------------------------------------
   New Year 2027 Countdown, Interactive Sky Fireworks & Sky Lanterns
   -------------------------------------------------------------------------- */
const cdDays = document.getElementById("cdDays");
const cdHours = document.getElementById("cdHours");
const cdMinutes = document.getElementById("cdMinutes");
const cdSeconds = document.getElementById("cdSeconds");
const countdownGrid = document.getElementById("countdownGrid");
const countdownLabel = document.getElementById("countdownLabel");
const countdownArrived = document.getElementById("countdownArrived");

function pad2(n) {
  return String(Math.max(0, n)).padStart(2, "0");
}

function updateCountdown() {
  const target = new Date(2027, 0, 1, 0, 0, 0).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    countdownGrid.hidden = true;
    countdownLabel.textContent = "HAPPY NEW YEAR!";
    countdownArrived.hidden = false;
    return;
  }
  countdownGrid.hidden = false;
  countdownArrived.hidden = true;
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);

  cdDays.textContent = pad2(days);
  cdHours.textContent = pad2(hours);
  cdMinutes.textContent = pad2(mins);
  cdSeconds.textContent = pad2(secs);
}

function startCountdown() {
  updateCountdown();
  if (countdownTimer) window.clearInterval(countdownTimer);
  countdownTimer = window.setInterval(updateCountdown, 1000);
}

document.getElementById("grandFireworksBtn").addEventListener("click", () => {
  launchFireworkShow("nye");
  launchConfetti(90, NYE_COLORS, 0.3);
});

/* Tap anywhere on the New Year hero sky to launch fireworks */
document.getElementById("nyeTop").addEventListener("click", (event) => {
  if (event.target.closest("button, a, input")) return;
  if (Math.random() < 0.3) {
    launchHeartFirework(event.clientX, event.clientY, NYE_COLORS, 0.72);
  } else {
    launchClassicFirework(event.clientX, event.clientY, NYE_COLORS);
  }
});

/* Interactive 2027 Wish Cards */
document.querySelectorAll(".wish-card").forEach((card) => {
  card.addEventListener("click", () => {
    const isNowLit = card.classList.toggle("lit");
    if (isNowLit) {
      const rect = card.getBoundingClientRect();
      launchClassicFirework(rect.left + rect.width / 2, rect.top + rect.height / 2, NYE_COLORS);
    }
  });
});

/* Release a 2027 Wish Sky Lantern */
const lanternForm = document.getElementById("lanternForm");
const lanternInput = document.getElementById("lanternInput");
const lanternLayer = document.getElementById("nyeLanternLayer");
const lanternFeedback = document.getElementById("lanternFeedback");

lanternForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const wish = lanternInput.value.trim() || "Happiness & Love in 2027 ✨";
  const lantern = document.createElement("div");
  lantern.className = "sky-lantern";
  lantern.textContent = wish;
  lantern.style.left = `${14 + Math.random() * 68}%`;
  lanternLayer.appendChild(lantern);

  lanternFeedback.textContent = `Your wish "${wish}" is floating into the 2027 sky! 🏮✨`;
  lanternFeedback.hidden = false;
  lanternInput.value = "";
  launchHeartFirework(window.innerWidth * 0.5, window.innerHeight * 0.35, NYE_COLORS, 0.75);

  window.setTimeout(() => lantern.remove(), 9800);
});

/* --------------------------------------------------------------------------
   Gentle Music Box Melody (Web Audio API — zero external audio files)
   -------------------------------------------------------------------------- */
const musicToggleBtn = document.getElementById("musicToggleBtn");
let audioCtx = null;
let musicPlaying = false;
let musicTimer = null;
let noteStep = 0;

// Frequency helpers (Hz)
const BIRTHDAY_MELODY = [
  [261.63, 0.45], [261.63, 0.25], [293.66, 0.7], [261.63, 0.7], [349.23, 0.7], [329.63, 1.3],
  [261.63, 0.45], [261.63, 0.25], [293.66, 0.7], [261.63, 0.7], [392.0, 0.7], [349.23, 1.3],
  [261.63, 0.45], [261.63, 0.25], [523.25, 0.7], [440.0, 0.7], [349.23, 0.7], [329.63, 0.7], [293.66, 1.1],
  [466.16, 0.45], [466.16, 0.25], [440.0, 0.7], [349.23, 0.7], [392.0, 0.7], [349.23, 1.6],
];

const STARLIGHT_MELODY = [
  [392.0, 0.65], [493.88, 0.65], [587.33, 0.65], [783.99, 1.15],
  [329.63, 0.65], [493.88, 0.65], [659.25, 0.65], [783.99, 1.15],
  [349.23, 0.65], [440.0, 0.65], [523.25, 0.65], [659.25, 1.15],
  [392.0, 0.65], [440.0, 0.65], [587.33, 0.65], [739.99, 1.4],
];

function playMusicBoxNote(freq, dur) {
  if (!audioCtx || audioCtx.state !== "running") return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const overtone = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);

  overtone.type = "triangle";
  overtone.frequency.setValueAtTime(freq * 2, now);

  const overtoneGain = audioCtx.createGain();
  overtoneGain.gain.setValueAtTime(0.14, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.08, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.55, dur * 1.45));

  osc.connect(gain);
  overtone.connect(overtoneGain);
  overtoneGain.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(now);
  overtone.start(now);
  osc.stop(now + Math.max(0.6, dur * 1.5));
  overtone.stop(now + Math.max(0.6, dur * 1.5));
}

function stopMusicLoop() {
  if (musicTimer) {
    window.clearTimeout(musicTimer);
    musicTimer = null;
  }
}

function scheduleNextNote() {
  if (!musicPlaying) return;
  const track = currentMode === "newyear" ? STARLIGHT_MELODY : BIRTHDAY_MELODY;
  const [freq, dur] = track[noteStep % track.length];
  playMusicBoxNote(freq, dur);
  noteStep = (noteStep + 1) % track.length;
  musicTimer = window.setTimeout(scheduleNextNote, dur * 780);
}

function restartMusicLoop() {
  stopMusicLoop();
  noteStep = 0;
  scheduleNextNote();
}

if (musicToggleBtn) {
  musicToggleBtn.addEventListener("click", async () => {
    if (!musicPlaying) {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;
      if (!audioCtx) audioCtx = new AudioContextCtor();
      if (audioCtx.state === "suspended") await audioCtx.resume();
      musicPlaying = true;
      musicToggleBtn.classList.add("playing");
      musicToggleBtn.textContent = "🎶";
      musicToggleBtn.setAttribute("aria-pressed", "true");
      musicToggleBtn.title = "Pause melody";
      restartMusicLoop();
    } else {
      musicPlaying = false;
      stopMusicLoop();
      musicToggleBtn.classList.remove("playing");
      musicToggleBtn.textContent = "🎵";
      musicToggleBtn.setAttribute("aria-pressed", "false");
      musicToggleBtn.title = "Play melody";
    }
  });
}

/* --------------------------------------------------------------------------
   8 Reasons I Love You — Interactive 3D Flip Cards
   -------------------------------------------------------------------------- */
const LOVE_REASONS = [
  { emoji: "😊", title: "Your Smile", text: "One smile from you instantly turns my whole day into sunshine." },
  { emoji: "💗", title: "Your Kind Heart", text: "You care so deeply and gently about everyone around you." },
  { emoji: "😂", title: "Your Silly Laugh", text: "The cutest sound in the universe — I never get tired of hearing it." },
  { emoji: "✨", title: "Your Eyes", text: "Every time I look at you, I feel like I'm right where I belong." },
  { emoji: "🤗", title: "Your Warm Hugs", text: "Holding you close makes every single worry disappear." },
  { emoji: "🛵", title: "Our Rides", text: "Even an ordinary road feels like magic when you're with me." },
  { emoji: "👑", title: "Your Strength", text: "You shine so brightly and handle life with grace and courage." },
  { emoji: "❤️", title: "Just Being You", text: "You don't have to try — you're already my favorite person ever." },
];

const reasonsGrid = document.getElementById("reasonsGrid");
const reasonsCounter = document.getElementById("reasonsCounter");
const revealedReasons = new Set();

if (reasonsGrid && reasonsCounter) {
  LOVE_REASONS.forEach((reason, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "reason-card";
    card.setAttribute("aria-label", `Reason ${index + 1}: tap to reveal`);
    card.setAttribute("aria-pressed", "false");

    card.innerHTML = `
      <span class="reason-card-inner">
        <span class="reason-face reason-front">
          <span class="reason-num">0${index + 1}</span>
          <span class="reason-emoji" aria-hidden="true">${reason.emoji}</span>
          <span class="reason-tap-hint">Tap to reveal</span>
        </span>
        <span class="reason-face reason-back">
          <h3>${reason.title}</h3>
          <p>${reason.text}</p>
        </span>
      </span>
    `;

    card.addEventListener("click", () => {
      const isFlipped = card.classList.toggle("flipped");
      card.setAttribute("aria-pressed", String(isFlipped));
      if (isFlipped && !revealedReasons.has(index)) {
        revealedReasons.add(index);
        const rect = card.getBoundingClientRect();
        launchConfetti(22, PINK_GOLD_COLORS, rect.top / window.innerHeight);
        if (revealedReasons.size === LOVE_REASONS.length) {
          reasonsCounter.textContent = "All 8 revealed — you're loved endlessly! 💖";
          reasonsCounter.classList.add("complete");
          launchFireworkShow("heart");
        } else {
          reasonsCounter.textContent = `${revealedReasons.size} / ${LOVE_REASONS.length} revealed`;
        }
      }
    });

    reasonsGrid.appendChild(card);
  });
}

/* --------------------------------------------------------------------------
   Our Favorite Chapters — Love Story Timeline
   -------------------------------------------------------------------------- */
const STORY_CHAPTERS = [
  {
    chapter: "Chapter 01",
    title: "Where It All Began",
    text: "Classroom glances, shy smiles, and a feeling neither of us ever forgot.",
    photo: "photos/photo-08.jpg",
    pos: "center 20%",
  },
  {
    chapter: "Chapter 02",
    title: "Sweetest Cafe Dates",
    text: "Sitting close, sharing desserts, and wishing time would slow down.",
    photo: "photos/photo-03.jpg",
    pos: "center 38%",
  },
  {
    chapter: "Chapter 03",
    title: "Silly Road Laughs",
    text: "All the playful teasing and uncontrollable laughter that make us, us.",
    photo: "photos/photo-02.jpg",
    pos: "center 32%",
  },
  {
    chapter: "Chapter 04",
    title: "Long Rides Together",
    text: "Golden sky, cool breeze, and my favorite person right behind me.",
    photo: "photos/photo-07.jpg",
    pos: "center 25%",
  },
  {
    chapter: "Chapter 05",
    title: "Holding On Forever",
    text: "The tiny, quiet gestures that say more than a thousand words.",
    photo: "photos/photo-09.jpg",
    pos: "center 45%",
  },
  {
    chapter: "Chapter 06",
    title: "Always In My Arms",
    text: "My safest place and happiest home — today, on your birthday, and always.",
    photo: "photos/photo-01.jpg",
    pos: "center 25%",
  },
];

const storyTimeline = document.getElementById("storyTimeline");
if (storyTimeline) {
  STORY_CHAPTERS.forEach((item) => {
    const row = document.createElement("article");
    row.className = "story-item reveal";

    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.className = "story-thumb";
    thumb.setAttribute("aria-label", `View photo: ${item.title}`);

    const img = document.createElement("img");
    img.src = item.photo;
    img.alt = item.title;
    img.loading = "lazy";
    img.style.objectPosition = item.pos;
    thumb.appendChild(img);

    thumb.addEventListener("click", () => {
      lbImg.src = item.photo;
      lbImg.alt = item.title;
      lbCaption.textContent = `${item.chapter} — ${item.title}`;
      photoLightbox.hidden = false;
    });

    const copy = document.createElement("div");
    copy.className = "story-copy";
    copy.innerHTML = `
      <span class="story-chapter">${item.chapter}</span>
      <h3>${item.title}</h3>
      <p>${item.text}</p>
    `;

    row.appendChild(thumb);
    row.appendChild(copy);
    storyTimeline.appendChild(row);
  });
}

/* --------------------------------------------------------------------------
   Cute Interactive Love Quiz
   -------------------------------------------------------------------------- */
const QUIZ_QUESTIONS = [
  {
    q: "What is my absolute favorite thing in the world?",
    options: ["Your smile, Dhanu! 😊", "Sleep 😴", "Fast food 🍟", "Traffic jams 🚦"],
    best: 0,
    sweetMsg: "100% right! Your smile is truly my favorite thing ever. 💗",
    altMsg: "Haha nice try — the real answer is always your smile, Dhanu! 😊",
  },
  {
    q: "Who is the prettiest birthday girl today?",
    options: ["A celebrity", "Dhanushya, obviously! 👑", "A movie star", "A princess from a book"],
    best: 1,
    sweetMsg: "No competition at all — Dhanushya wins every single time! 👑✨",
    altMsg: "Sweet guess, but nope — nobody beats our Birthday Queen Dhanushya! 👑",
  },
  {
    q: "What is my biggest wish for you this year?",
    options: ["Only rain", "Endless happiness & love 💖", "Homework", "Zero desserts"],
    best: 1,
    sweetMsg: "Always! Happiness, love, success, and the brightest smiles for you. 💖",
    altMsg: "Never! My biggest wish is endless happiness and love for you! 💖",
  },
  {
    q: "How much do I love you?",
    options: ["A little bit", "A lot", "To the moon", "More than all the stars ✨"],
    best: 3,
    sweetMsg: "And even beyond the stars, My Princess! Always yours. ❤️",
    altMsg: "Even more than that — more than all the stars in the sky! ✨",
  },
];

const quizProgress = document.getElementById("quizProgress");
const quizBody = document.getElementById("quizBody");
const quizFeedback = document.getElementById("quizFeedback");
const quizResult = document.getElementById("quizResult");

let quizIdx = 0;
let quizScore = 0;

function renderQuiz() {
  if (!quizProgress || !quizBody || !quizFeedback || !quizResult) return;
  quizProgress.innerHTML = "";
  QUIZ_QUESTIONS.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.className = "quiz-dot";
    if (i < quizIdx) dot.classList.add("done");
    if (i === quizIdx) dot.classList.add("active");
    quizProgress.appendChild(dot);
  });

  if (quizIdx >= QUIZ_QUESTIONS.length) {
    quizBody.innerHTML = "";
    quizFeedback.hidden = true;
    quizResult.hidden = false;
    quizResult.innerHTML = `
      <div class="quiz-result-emoji" aria-hidden="true">👑💗🎉</div>
      <h3>${quizScore} / ${QUIZ_QUESTIONS.length} — Forever My Princess!</h3>
      <p>No matter the score, you already hold 100% of my heart, Dhanushya. Happy Birthday! 🎂❤️</p>
      <button type="button" class="btn-magic btn-pink btn-sm" id="quizReplayBtn">Play Again 🔄</button>
    `;
    document.getElementById("quizReplayBtn").addEventListener("click", () => {
      quizIdx = 0;
      quizScore = 0;
      quizResult.hidden = true;
      renderQuiz();
    });
    launchFireworkShow("heart");
    launchConfetti(100, PINK_GOLD_COLORS, 0.35);
    return;
  }

  const item = QUIZ_QUESTIONS[quizIdx];
  quizResult.hidden = true;
  quizFeedback.hidden = true;
  quizBody.innerHTML = `<h3 class="quiz-question">${item.q}</h3>`;

  const optsWrap = document.createElement("div");
  optsWrap.className = "quiz-options";

  item.options.forEach((optText, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option";
    btn.textContent = optText;
    btn.addEventListener("click", () => {
      optsWrap.querySelectorAll("button").forEach((b) => (b.disabled = true));
      if (i === item.best) {
        quizScore += 1;
        btn.classList.add("selected-sweet");
        quizFeedback.textContent = item.sweetMsg;
        launchConfetti(55, PINK_GOLD_COLORS, 0.45);
      } else {
        btn.classList.add("selected-alt");
        optsWrap.children[item.best].classList.add("selected-sweet");
        quizFeedback.textContent = item.altMsg;
        launchConfetti(28, PINK_GOLD_COLORS, 0.45);
      }
      quizFeedback.hidden = false;

      const nextWrap = document.createElement("div");
      nextWrap.className = "quiz-next-wrap";
      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "btn-magic btn-pink btn-sm";
      nextBtn.textContent = quizIdx === QUIZ_QUESTIONS.length - 1 ? "See My Score 💖" : "Next Question →";
      nextBtn.addEventListener("click", () => {
        quizIdx += 1;
        renderQuiz();
      });
      nextWrap.appendChild(nextBtn);
      quizBody.appendChild(nextWrap);
    });
    optsWrap.appendChild(btn);
  });

  quizBody.appendChild(optsWrap);
}

renderQuiz();

/* --------------------------------------------------------------------------
   Birthday Love Vouchers / Coupons
   -------------------------------------------------------------------------- */
const LOVE_COUPONS = [
  { icon: "🤗", title: "One Unlimited Hug", desc: "Redeem anytime you need a tight, warm, never-ending hug." },
  { icon: "🍨", title: "Surprise Ice Cream Date", desc: "Your favorite flavor, my treat — plus extra smiles." },
  { icon: "🛵", title: "Long Evening Ride", desc: "Cool breeze, favorite songs, and nowhere to rush." },
  { icon: "🍿", title: "Movie Night — Your Pick", desc: "You choose the movie, the snacks, and I bring the laughs." },
];

const couponsGrid = document.getElementById("couponsGrid");
const resetCouponsBtn = document.getElementById("resetCouponsBtn");
const redeemedCoupons = new Set();

function renderCoupons() {
  if (!couponsGrid) return;
  couponsGrid.innerHTML = "";
  LOVE_COUPONS.forEach((coupon, index) => {
    const isRedeemed = redeemedCoupons.has(index);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `coupon-card${isRedeemed ? " redeemed" : ""}`;
    btn.innerHTML = `
      <span class="coupon-icon" aria-hidden="true">${coupon.icon}</span>
      <span class="coupon-info">
        <h3>${coupon.title}</h3>
        <p>${coupon.desc}</p>
        <span class="coupon-status">${isRedeemed ? "Claimed with love! ✨" : "Tap to claim"}</span>
      </span>
      <span class="coupon-stamp" aria-hidden="true">REDEEMED ❤️</span>
    `;

    btn.addEventListener("click", () => {
      if (redeemedCoupons.has(index)) return;
      redeemedCoupons.add(index);
      renderCoupons();
      launchConfetti(60, PINK_GOLD_COLORS, 0.45);
      if (resetCouponsBtn) resetCouponsBtn.hidden = false;
    });

    couponsGrid.appendChild(btn);
  });
}

if (resetCouponsBtn) {
  resetCouponsBtn.addEventListener("click", () => {
    redeemedCoupons.clear();
    resetCouponsBtn.hidden = true;
    renderCoupons();
  });
}

renderCoupons();

/* --------------------------------------------------------------------------
   Scroll Reveal & Initial Hash Routing
   -------------------------------------------------------------------------- */
function observeReveals() {
  const nodes = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    nodes.forEach((n) => n.classList.add("in-view"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  nodes.forEach((n) => io.observe(n));

  const finaleEl = document.getElementById("bdayFinale");
  if (finaleEl && !finaleObserver) {
    finaleObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && currentMode === "birthday" && !finaleCelebrated) {
            finaleCelebrated = true;
            launchFireworkShow("heart");
            launchConfetti(100, PINK_GOLD_COLORS, 0.3);
          }
        });
      },
      { threshold: 0.35 }
    );
    finaleObserver.observe(finaleEl);
  }
}

/* --------------------------------------------------------------------------
   Opening Sorry Screen Interactions
   -------------------------------------------------------------------------- */
const forgiveBtn = document.getElementById("forgiveBtn");
const stillMadBtn = document.getElementById("stillMadBtn");
const sorryPlea = document.getElementById("sorryPlea");
const sorryActions = document.getElementById("sorryActions");
const sorryAccepted = document.getElementById("sorryAccepted");
const reopenSorryBtn = document.getElementById("reopenSorryBtn");

const SORRY_PLEAS = [
  "Please? One extra-tight sorry hug coming right up! 🥺🤗",
  "Pretty please with your favorite ice cream on top? 🍨💗",
  "I promise to make you smile twice as big today! ✨",
  "My heart really misses your cute smile right now... 😢❤️",
  "Okay okay, I owe you unlimited snacks AND hugs! 🍫🤗",
  "Please forgive your silly guy... I love you so much! 💖",
];

let madCount = 0;

function resetSorryScreen() {
  madCount = 0;
  if (sorryPlea) {
    sorryPlea.hidden = true;
    sorryPlea.textContent = "";
  }
  if (sorryActions) sorryActions.hidden = false;
  if (sorryAccepted) sorryAccepted.hidden = true;
  if (forgiveBtn) forgiveBtn.style.transform = "";
}

if (stillMadBtn && sorryPlea && forgiveBtn) {
  stillMadBtn.addEventListener("click", () => {
    const msg = SORRY_PLEAS[madCount % SORRY_PLEAS.length];
    madCount += 1;
    sorryPlea.textContent = msg;
    sorryPlea.hidden = false;
    const scale = Math.min(1 + madCount * 0.06, 1.24);
    forgiveBtn.style.transform = `scale(${scale})`;
    launchConfetti(14, PINK_GOLD_COLORS, 0.55);
  });
}

if (forgiveBtn && sorryActions && sorryAccepted) {
  forgiveBtn.addEventListener("click", () => {
    sorryActions.hidden = true;
    if (sorryPlea) sorryPlea.hidden = true;
    sorryAccepted.hidden = false;
    launchFireworkShow("heart");
    launchConfetti(130, PINK_GOLD_COLORS, 0.4);
    window.setTimeout(() => activateMode("menu", true), 1350);
  });
}

if (reopenSorryBtn) {
  reopenSorryBtn.addEventListener("click", () => activateMode("sorry", true));
}

/* Initial load */
const initialHash = window.location.hash.toLowerCase();
if (initialHash === "#birthday") {
  activateMode("birthday", false);
} else if (initialHash === "#newyear-2027" || initialHash === "#newyear") {
  activateMode("newyear", false);
} else if (initialHash === "#menu") {
  activateMode("menu", false);
} else {
  activateMode("sorry", false);
}
