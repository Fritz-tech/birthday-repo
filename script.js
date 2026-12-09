// =========================================================================
// 1. CONFIGURABLE BIRTHDAY DATA
// =========================================================================
const birthdayData = {
  name: "Mom",
  password: "9 December",
  senderBadge: "With Love From Your Children & Family 🤍",
  celebrationBadge: "December 9th • Birthday Celebration",
  greeting: "HAPPY BIRTHDAY",
  subtitle:
    "May your life always be filled with happiness, laughter, good health, peace, and endless smiles.",

  dashboardCards: [
    {
      id: "memories",
      stage: "memories",
      badge: "01 • Family Album",
      title: "Beautiful Memories",
      previewText:
        "Cherished photos with your son, Precious, Kate, Hazel, and the whole family captured in love.",
      actionLabel: "Open Memories →",
      icon: "📸",
    },
    {
      id: "letter",
      stage: "letter",
      badge: "02 • Handwritten",
      title: "Personal Birthday Letter",
      previewText:
        "A sealed heartfelt tribute written just for you, celebrating your strength, warmth, and love.",
      actionLabel: "Read Letter →",
      icon: "💌",
    },
    {
      id: "voucher",
      stage: "voucher",
      badge: "03 • Hidden Reward",
      title: "Secret Birthday Surprise",
      previewText:
        "Scratch off the magic pink seal to uncover a special birthday treat waiting just for you.",
      actionLabel: "Reveal Surprise →",
      icon: "✨",
    },
  ],

  memories: [
    {
      id: 1,
      image: "images/memory-1.jpg",
      caption: "With Her Son",
      date: "Memory 01 • Proud & Cherished",
      note: "Standing side by side with pride, warmth, and unbreakable family love.",
    },
    {
      id: 2,
      image: "images/memory-2.jpg",
      caption: "With Precious",
      date: "Memory 02 • Sweet Smiles",
      note: "Bright smiles and warm hugs with Precious — pure joy in every moment.",
    },
    {
      id: 3,
      image: "images/memory-3.jpg",
      caption: "With Kate",
      date: "Memory 03 • Precious Moments",
      note: "Held close with tenderness, care, and a mother's endless love for Kate.",
    },
    {
      id: 4,
      image: "images/memory-4.jpg",
      caption: "With Hazel",
      date: "Memory 04 • Little Princess",
      note: "Hazel shining in her golden dress — smiles that brighten the whole room.",
    },
    {
      id: 5,
      image: "images/memory-5.jpg",
      caption: "Joyful Moments Together",
      date: "Memory 05 • Warm Hugs",
      note: "Laughter, playfulness, and cozy moments that mean the world to us.",
    },
    {
      id: 6,
      image: "images/memory-6.jpg",
      caption: "Radiant & Graceful",
      date: "Memory 06 • Shining Bright",
      note: "Your beauty, grace, and loving spirit inspire everyone around you.",
    },
    {
      id: 7,
      image: "images/memory-7.jpg",
      caption: "Heart Full of Gratitude",
      date: "Memory 07 • Blessed & Loved",
      note: "Thankful for every prayer, blessing, and joyful day we share with you.",
    },
    {
      id: 8,
      image: "images/memory-8.jpg",
      caption: "Our Beautiful Family",
      date: "Memory 08 • Forever Together",
      note: "Surrounded by all the children — our greatest treasure is having you.",
    },
  ],

  voucherBadge: "⚠️ OFFICIAL NOTICE",
  voucher: "YOU WON A SPECIAL BIRTHDAY TREAT!",
  voucherSubtext:
    "Redeemable anytime for a special family feast, relaxation, and a day of being spoiled with love.",

  letter: `Dearest Mom,

Happy Birthday on December 9th!

Today is a special day to celebrate the most loving, strong, and wonderful mother anyone could ever ask for.

Thank you for every sacrifice, every warm hug, every prayer, and every joyful moment you share with your son, Precious, Kate, Hazel, and the entire family.

May God bless you with long life, radiant health, endless peace, and abundant joy in every new chapter ahead.

With all our love,
Your Children & Family`,

  giftHeading: "🎁 ONE MORE SURPRISE FROM YOUR FAMILY! 🎁",
  giftTitle: "A Special Birthday Keepsake",
  giftQuote:
    "May every second of your life be filled with sparkle, joy, good health, and blessings.",
  giftSignOff: "BIRTHDAY GIFT FROM YOUR FAMILY 🎉",

  finalMessage:
    "May all your dreams and prayers come true. You deserve every beautiful thing life has to offer.",
};

// =========================================================================
// 2. CONFETTI ENGINE
// =========================================================================
const CONFETTI_COLORS = [
  "#FF5C91",
  "#FF80AA",
  "#D6336C",
  "#FFB3CC",
  "#FFD166",
  "#FFF0F5",
  "#FFFFFF",
];

function launchConfetti({
  particleCount = 95,
  spread = 80,
  originY = 0.55,
  duration = 3200,
} = {}) {
  const canvas = document.createElement("canvas");
  canvas.style.position = "fixed";
  canvas.style.inset = "0";
  canvas.style.width = "100vw";
  canvas.style.height = "100vh";
  canvas.style.pointerEvents = "none";
  canvas.style.zIndex = "999";
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const shapes = ["rect", "circle", "heart"];
  const particles = Array.from({ length: particleCount }, (_, idx) => {
    const fromLeft = idx % 2 === 0;
    const baseAngle = fromLeft ? -Math.PI / 3 : (-2 * Math.PI) / 3;
    const angleJitter = ((Math.random() - 0.5) * spread * Math.PI) / 180;
    const angle = baseAngle + angleJitter;
    const speed = 6 + Math.random() * 11;

    return {
      x: w * (0.28 + Math.random() * 0.44),
      y: h * originY,
      vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 4,
      vy: Math.sin(angle) * speed - Math.random() * 4,
      size: 6 + Math.random() * 6,
      color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
      shape: shapes[idx % shapes.length],
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.22,
      gravity: 0.24 + Math.random() * 0.1,
      drag: 0.985,
    };
  });

  function drawHeart(c, size) {
    const s = size * 0.55;
    c.beginPath();
    c.moveTo(0, s * 0.4);
    c.bezierCurveTo(-s, -s * 0.5, -s * 1.6, s * 0.6, 0, s * 1.4);
    c.bezierCurveTo(s * 1.6, s * 0.6, s, -s * 0.5, 0, s * 0.4);
    c.fill();
  }

  const start = performance.now();
  let frameId = 0;

  function tick(now) {
    const elapsed = now - start;
    ctx.clearRect(0, 0, w, h);

    const fadeStart = duration * 0.65;
    const globalFade =
      elapsed > fadeStart
        ? Math.max(0, 1 - (elapsed - fadeStart) / (duration - fadeStart))
        : 1;

    for (const p of particles) {
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vr;

      ctx.save();
      ctx.globalAlpha = globalFade;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;

      if (p.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === "heart") {
        drawHeart(ctx, p.size);
      } else {
        ctx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.6);
      }
      ctx.restore();
    }

    if (elapsed < duration) {
      frameId = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(frameId);
      canvas.remove();
    }
  }

  frameId = requestAnimationFrame(tick);
}

// =========================================================================
// 3. POLYPHONIC BIRTHDAY SONGS PLAYER
// =========================================================================
const SONGS = [
  {
    title: "Happy Birthday to You",
    tempoMs: 410,
    notes: [
      [261.63, 174.61, 0.75],
      [261.63, 174.61, 0.25],
      [293.66, 174.61, 1.0],
      [261.63, 174.61, 1.0],
      [349.23, 220.0, 1.0],
      [329.63, 196.0, 2.0],
      [261.63, 196.0, 0.75],
      [261.63, 196.0, 0.25],
      [293.66, 196.0, 1.0],
      [261.63, 196.0, 1.0],
      [392.0, 233.08, 1.0],
      [349.23, 220.0, 2.0],
      [261.63, 174.61, 0.75],
      [261.63, 174.61, 0.25],
      [523.25, 261.63, 1.0],
      [440.0, 220.0, 1.0],
      [349.23, 174.61, 1.0],
      [329.63, 196.0, 1.0],
      [293.66, 174.61, 1.5],
      [466.16, 233.08, 0.75],
      [466.16, 233.08, 0.25],
      [440.0, 220.0, 1.0],
      [349.23, 174.61, 1.0],
      [392.0, 196.0, 1.0],
      [349.23, 174.61, 2.4],
    ],
  },
  {
    title: "Celebration Waltz",
    tempoMs: 360,
    notes: [
      [392.0, 261.63, 1.0],
      [440.0, 261.63, 1.0],
      [493.88, 246.94, 1.0],
      [523.25, 261.63, 2.0],
      [392.0, 261.63, 1.0],
      [440.0, 220.0, 1.0],
      [493.88, 246.94, 1.0],
      [523.25, 261.63, 1.0],
      [587.33, 293.66, 2.0],
      [523.25, 261.63, 1.0],
      [659.25, 329.63, 1.5],
      [587.33, 293.66, 0.5],
      [523.25, 261.63, 1.0],
      [493.88, 246.94, 1.0],
      [440.0, 220.0, 1.0],
      [392.0, 196.0, 1.0],
      [440.0, 220.0, 1.0],
      [493.88, 246.94, 1.0],
      [523.25, 261.63, 3.0],
    ],
  },
  {
    title: "Warm Birthday Serenade",
    tempoMs: 440,
    notes: [
      [329.63, 220.0, 1.0],
      [392.0, 246.94, 1.0],
      [440.0, 261.63, 1.5],
      [392.0, 246.94, 0.5],
      [329.63, 220.0, 1.5],
      [293.66, 196.0, 0.5],
      [261.63, 174.61, 1.0],
      [293.66, 196.0, 1.0],
      [329.63, 220.0, 2.0],
      [392.0, 246.94, 1.0],
      [440.0, 261.63, 1.0],
      [523.25, 329.63, 1.5],
      [493.88, 293.66, 0.5],
      [440.0, 261.63, 1.0],
      [392.0, 246.94, 1.0],
      [329.63, 220.0, 1.0],
      [293.66, 196.0, 1.0],
      [261.63, 174.61, 2.5],
    ],
  },
];

const musicPlayer = {
  ctx: null,
  isPlaying: false,
  timer: null,
  step: 0,
  trackIndex: 0,

  playTone(melodyFreq, harmonyFreq, durationSec) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const leadGain = this.ctx.createGain();
    const overtoneGain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(melodyFreq, now);
    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(melodyFreq * 2, now);
    overtoneGain.gain.setValueAtTime(0.06, now);

    leadGain.gain.setValueAtTime(0.0001, now);
    leadGain.gain.exponentialRampToValueAtTime(0.095, now + 0.035);
    leadGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 0.96);

    osc.connect(leadGain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(leadGain);
    leadGain.connect(this.ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + durationSec);
    overtone.stop(now + durationSec);

    if (harmonyFreq) {
      const harm = this.ctx.createOscillator();
      const harmGain = this.ctx.createGain();
      harm.type = "sine";
      harm.frequency.setValueAtTime(harmonyFreq, now);
      harmGain.gain.setValueAtTime(0.0001, now);
      harmGain.gain.exponentialRampToValueAtTime(0.035, now + 0.05);
      harmGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 0.92);
      harm.connect(harmGain);
      harmGain.connect(this.ctx.destination);
      harm.start(now);
      harm.stop(now + durationSec);
    }
  },

  scheduleNext() {
    if (!this.isPlaying) return;
    const song = SONGS[this.trackIndex];
    const [melodyFreq, harmonyFreq, beats] = song.notes[this.step];
    const durationMs = beats * song.tempoMs;
    this.playTone(melodyFreq, harmonyFreq, Math.max(0.35, durationMs / 1000));

    this.step += 1;
    if (this.step >= song.notes.length) {
      this.step = 0;
      this.trackIndex = (this.trackIndex + 1) % SONGS.length;
      updateMusicUI();
    }

    this.timer = window.setTimeout(() => this.scheduleNext(), durationMs);
  },

  start() {
    if (this.isPlaying) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!this.ctx) this.ctx = new AudioCtx();
    if (this.ctx.state === "suspended") this.ctx.resume();
    this.isPlaying = true;
    updateMusicUI();
    this.scheduleNext();
  },

  stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    updateMusicUI();
  },

  toggle() {
    if (this.isPlaying) this.stop();
    else this.start();
  },

  nextTrack() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    this.step = 0;
    this.trackIndex = (this.trackIndex + 1) % SONGS.length;
    if (this.isPlaying) {
      updateMusicUI();
      this.scheduleNext();
    } else {
      this.start();
    }
  },
};

function updateMusicUI() {
  const bar = document.getElementById("music-player-bar");
  const toggleBtn = document.getElementById("music-toggle-btn");
  const mutedIcon = document.getElementById("music-icon-muted");
  const bars = document.getElementById("music-bars");
  const label = document.getElementById("music-track-label");

  if (musicPlayer.isPlaying) {
    bar.classList.add("playing");
    toggleBtn.setAttribute("aria-pressed", "true");
    toggleBtn.setAttribute("aria-label", "Pause birthday songs");
    mutedIcon.classList.add("hidden");
    bars.classList.remove("hidden");
    label.textContent = SONGS[musicPlayer.trackIndex].title;
  } else {
    bar.classList.remove("playing");
    toggleBtn.setAttribute("aria-pressed", "false");
    toggleBtn.setAttribute("aria-label", "Play birthday songs");
    mutedIcon.classList.remove("hidden");
    bars.classList.add("hidden");
    label.textContent = "Play Birthday Songs";
  }
}

// =========================================================================
// 4. STAGE ROUTER & AMBIENT DECORATIONS
// =========================================================================
let currentStage = "lock";

function showStage(stageName) {
  currentStage = stageName;
  document.querySelectorAll(".stage").forEach((el) => {
    el.classList.toggle("active", el.id === `stage-${stageName}`);
  });

  if (stageName === "memories") {
    startSlideshow();
  } else {
    stopSlideshow();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function initFloatingDecorations() {
  const container = document.getElementById("floating-decorations");
  const symbols = ["💖", "✨", "🌸", "⭐", "🤍", "🎀", "🌷"];

  for (let i = 0; i < 22; i++) {
    const dot = document.createElement("span");
    dot.className = "twinkle-dot";
    const size = 4 + (i % 3) * 3;
    dot.style.left = `${(i * 4.5 + 3) % 97}%`;
    dot.style.top = `${(i * 7.3 + 5) % 94}%`;
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.animationDuration = `${2.6 + (i % 4) * 0.8}s`;
    dot.style.animationDelay = `${(i % 5) * 0.45}s`;
    container.appendChild(dot);
  }

  for (let i = 0; i < 18; i++) {
    const item = document.createElement("span");
    item.className = "floating-item";
    item.textContent = symbols[i % symbols.length];
    item.style.left = `${(i * 5.7 + (i % 3) * 2.1) % 96}%`;
    item.style.fontSize = `${13 + (i % 4) * 4}px`;
    item.style.animationDuration = `${13 + (i % 6) * 2.5}s`;
    item.style.animationDelay = `${-(i * 1.4)}s`;
    item.style.setProperty("--drift", `${(i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 10)}px`);
    item.style.setProperty("--spin", `${(i % 2 === 0 ? 1 : -1) * (15 + (i % 3) * 12)}deg`);
    item.style.setProperty("--item-opacity", String(0.28 + (i % 3) * 0.12));
    container.appendChild(item);
  }
}

// =========================================================================
// 5. STAGE 1: LOCK SCREEN ("9 December")
// =========================================================================
let unlockedSuccess = false;

function isCorrectBirthdayInput(rawValue) {
  const cleaned = rawValue
    .trim()
    .toLowerCase()
    .replace(/[,.-]/g, " ")
    .replace(/\s+/g, " ");

  const targetCleaned = birthdayData.password
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");

  if (cleaned === targetCleaned) return true;

  const accepted = new Set([
    "9 december",
    "09 december",
    "9th december",
    "december 9",
    "december 09",
    "december 9th",
    "9 dec",
    "09 dec",
    "dec 9",
  ]);
  return accepted.has(cleaned);
}

function initLockStage() {
  document.getElementById("lock-sender-badge").textContent = birthdayData.senderBadge;

  const form = document.getElementById("dob-form");
  const input = document.getElementById("dob-input");
  const wrap = document.getElementById("dob-input-wrap");
  const clearBtn = document.getElementById("dob-clear-btn");
  const statusMsg = document.getElementById("lock-status-msg");
  const submitBtn = document.getElementById("dob-submit-btn");
  const hintBtn = document.getElementById("lock-hint-btn");
  const iconWrap = document.getElementById("lock-icon-wrap");

  let hintVisible = false;
  hintBtn.addEventListener("click", () => {
    hintVisible = !hintVisible;
    hintBtn.textContent = hintVisible
      ? `Hint: ${birthdayData.password}`
      : "Need a hint? ✨";
  });

  function triggerUnlock() {
    if (unlockedSuccess) return;
    unlockedSuccess = true;
    wrap.classList.remove("error");
    wrap.classList.add("success");
    statusMsg.classList.add("success");
    statusMsg.textContent = "✨ Birthday matched! Opening your surprise...";
    iconWrap.textContent = "✅";
    submitBtn.textContent = "Unlocking... ✨";
    submitBtn.disabled = true;
    input.disabled = true;
    clearBtn.classList.add("hidden");

    launchConfetti({ particleCount: 95, originY: 0.5 });
    musicPlayer.start();

    window.setTimeout(() => {
      showStage("dashboard");
    }, 650);
  }

  input.addEventListener("input", () => {
    const val = input.value;
    clearBtn.classList.toggle("hidden", !val);
    wrap.classList.remove("error");
    statusMsg.textContent = "";

    if (isCorrectBirthdayInput(val)) {
      triggerUnlock();
    }
  });

  clearBtn.addEventListener("click", () => {
    input.value = "";
    clearBtn.classList.add("hidden");
    wrap.classList.remove("error");
    statusMsg.textContent = "";
    input.focus();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (isCorrectBirthdayInput(input.value)) {
      triggerUnlock();
      return;
    }

    wrap.classList.remove("error");
    void wrap.offsetWidth; // restart shake animation
    wrap.classList.add("error");
    statusMsg.classList.remove("success");
    statusMsg.textContent = "That doesn't match her birthday yet — try e.g. 9 December!";
  });
}

function resetExperience() {
  unlockedSuccess = false;
  const input = document.getElementById("dob-input");
  const wrap = document.getElementById("dob-input-wrap");
  const clearBtn = document.getElementById("dob-clear-btn");
  const statusMsg = document.getElementById("lock-status-msg");
  const submitBtn = document.getElementById("dob-submit-btn");
  const iconWrap = document.getElementById("lock-icon-wrap");

  input.value = "";
  input.disabled = false;
  wrap.classList.remove("error", "success");
  clearBtn.classList.add("hidden");
  statusMsg.classList.remove("success");
  statusMsg.textContent = "";
  submitBtn.disabled = false;
  submitBtn.innerHTML = "🔓 Unlock Celebration ✨";
  iconWrap.textContent = "🎂";

  resetScratchCanvas();
  resetLetterState();
  resetGiftState();
  resetCakeState();
  showStage("lock");
}

// =========================================================================
// 6. STAGE 2: DASHBOARD
// =========================================================================
function initDashboardStage() {
  document.getElementById("dashboard-badge").textContent = `✨ ${birthdayData.celebrationBadge}`;
  document.getElementById("dashboard-greeting").textContent = birthdayData.greeting;
  document.getElementById("dashboard-name").textContent = `${birthdayData.name.toUpperCase()}! 💫`;
  document.getElementById("dashboard-quote").textContent = `“${birthdayData.subtitle}”`;

  const grid = document.getElementById("dashboard-cards-grid");
  grid.innerHTML = "";

  birthdayData.dashboardCards.forEach((card) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dash-flip-card";
    btn.setAttribute("aria-label", `${card.title} - ${card.actionLabel}`);
    btn.innerHTML = `
      <div class="dash-flip-inner">
        <div class="dash-face dash-face-front">
          <div class="dash-icon-circle">${card.icon}</div>
          <span class="dash-card-badge">${card.badge}</span>
          <h3>${card.title}</h3>
          <span class="dash-hover-hint">(Hover or Tap to Open)</span>
        </div>
        <div class="dash-face dash-face-back">
          <span class="dash-card-badge">${card.title}</span>
          <p>${card.previewText}</p>
          <span class="dash-action-pill">${card.actionLabel}</span>
        </div>
      </div>
    `;
    btn.addEventListener("click", () => showStage(card.stage));
    grid.appendChild(btn);
  });

  document.getElementById("dashboard-explore-btn").addEventListener("click", () => {
    showStage("memories");
  });
}

// =========================================================================
// 7. STAGE 3: FAMILY MEMORIES CAROUSEL + LIGHTBOX
// =========================================================================
let memoryIndex = 0;
let isAutoPlaying = true;
let slideshowTimer = null;
let lightboxOpen = false;

function renderCarouselSlide(animate = true) {
  const memories = birthdayData.memories;
  const item = memories[memoryIndex];
  const slideEl = document.getElementById("memory-slide");
  const imgEl = document.getElementById("memory-img");
  const captionEl = document.getElementById("memory-caption");
  const dateEl = document.getElementById("memory-date");
  const noteEl = document.getElementById("memory-note");
  const counterEl = document.getElementById("image-counter");

  const applyContent = () => {
    imgEl.src = item.image;
    imgEl.alt = item.caption;
    captionEl.textContent = item.caption;
    dateEl.textContent = item.date || "";
    noteEl.textContent = item.note || "";
    counterEl.textContent = `${memoryIndex + 1} / ${memories.length}`;

    if (lightboxOpen) {
      document.getElementById("lightbox-img").src = item.image;
      document.getElementById("lightbox-img").alt = item.caption;
      document.getElementById("lightbox-title").textContent = item.caption;
      document.getElementById("lightbox-date").textContent = item.date || "";
    }

    document.querySelectorAll("#carousel-pagination .dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === memoryIndex);
      dot.setAttribute("aria-selected", String(i === memoryIndex));
    });

    document.querySelectorAll("#carousel-thumbnails .thumb-btn").forEach((thumb, i) => {
      thumb.classList.toggle("active", i === memoryIndex);
    });
  };

  if (animate) {
    slideEl.classList.add("is-transitioning");
    window.setTimeout(() => {
      applyContent();
      slideEl.classList.remove("is-transitioning");
    }, 150);
  } else {
    applyContent();
  }
}

function nextMemory() {
  memoryIndex = (memoryIndex + 1) % birthdayData.memories.length;
  renderCarouselSlide(true);
}

function prevMemory() {
  memoryIndex = (memoryIndex - 1 + birthdayData.memories.length) % birthdayData.memories.length;
  renderCarouselSlide(true);
}

function startSlideshow() {
  stopSlideshow();
  if (!isAutoPlaying || lightboxOpen || currentStage !== "memories") return;
  slideshowTimer = window.setInterval(nextMemory, 4500);
}

function stopSlideshow() {
  if (slideshowTimer) {
    clearInterval(slideshowTimer);
    slideshowTimer = null;
  }
}

function openLightbox() {
  lightboxOpen = true;
  stopSlideshow();
  const item = birthdayData.memories[memoryIndex];
  document.getElementById("lightbox-img").src = item.image;
  document.getElementById("lightbox-img").alt = item.caption;
  document.getElementById("lightbox-title").textContent = item.caption;
  document.getElementById("lightbox-date").textContent = item.date || "";
  document.getElementById("lightbox").classList.remove("hidden");
}

function closeLightbox() {
  lightboxOpen = false;
  document.getElementById("lightbox").classList.add("hidden");
  startSlideshow();
}

function initMemoriesStage() {
  const dotsWrap = document.getElementById("carousel-pagination");
  const thumbsWrap = document.getElementById("carousel-thumbnails");
  dotsWrap.innerHTML = "";
  thumbsWrap.innerHTML = "";

  birthdayData.memories.forEach((item, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = i === 0 ? "dot active" : "dot";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `Go to ${item.caption}`);
    dot.addEventListener("click", () => {
      memoryIndex = i;
      renderCarouselSlide(true);
    });
    dotsWrap.appendChild(dot);

    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.className = i === 0 ? "thumb-btn active" : "thumb-btn";
    thumb.setAttribute("aria-label", `Select ${item.caption}`);
    thumb.innerHTML = `<img src="${item.image}" alt="${item.caption}" />`;
    thumb.addEventListener("click", () => {
      memoryIndex = i;
      renderCarouselSlide(true);
    });
    thumbsWrap.appendChild(thumb);
  });

  renderCarouselSlide(false);

  document.getElementById("carousel-prev-btn").addEventListener("click", prevMemory);
  document.getElementById("carousel-next-btn").addEventListener("click", nextMemory);
  document.getElementById("next-memory-btn").addEventListener("click", nextMemory);
  document.getElementById("memories-back-btn").addEventListener("click", () => showStage("dashboard"));
  document.getElementById("memories-continue-btn").addEventListener("click", () => showStage("voucher"));

  const slideToggleBtn = document.getElementById("slideshow-toggle-btn");
  slideToggleBtn.addEventListener("click", () => {
    isAutoPlaying = !isAutoPlaying;
    slideToggleBtn.setAttribute("aria-pressed", String(isAutoPlaying));
    slideToggleBtn.textContent = isAutoPlaying ? "⏸ Pause Slideshow" : "▶ Play Slideshow";
    if (isAutoPlaying) startSlideshow();
    else stopSlideshow();
  });

  const imgWrap = document.getElementById("memory-image-wrap");
  imgWrap.addEventListener("click", openLightbox);
  imgWrap.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLightbox();
    }
  });

  document.getElementById("lightbox").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-close-btn").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-content").addEventListener("click", (e) => e.stopPropagation());
  document.getElementById("lightbox-caption").addEventListener("click", (e) => e.stopPropagation());
  document.getElementById("lightbox-prev-btn").addEventListener("click", prevMemory);
  document.getElementById("lightbox-next-btn").addEventListener("click", nextMemory);

  // Touch swipe support
  let touchStartX = null;
  const carouselEl = document.getElementById("carousel");
  carouselEl.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].clientX;
  });
  carouselEl.addEventListener("touchend", (e) => {
    if (touchStartX === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 45) {
      if (delta < 0) nextMemory();
      else prevMemory();
    }
    touchStartX = null;
  });

  // Keyboard navigation
  window.addEventListener("keydown", (e) => {
    if (currentStage !== "memories") return;
    if (e.key === "ArrowLeft") prevMemory();
    else if (e.key === "ArrowRight") nextMemory();
    else if (e.key === "Escape" && lightboxOpen) closeLightbox();
  });
}

// =========================================================================
// 8. STAGE 4: SECRET SCRATCH VOUCHER
// =========================================================================
let scratchRevealed = false;
let isDrawingScratch = false;
let lastScratchPoint = null;

function resetScratchCanvas() {
  const canvas = document.getElementById("scratch-canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const w = canvas.width;
  const h = canvas.height;

  ctx.globalCompositeOperation = "source-over";
  ctx.clearRect(0, 0, w, h);

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, "#FF85B3");
  grad.addColorStop(0.5, "#FF5C91");
  grad.addColorStop(1, "#E03E78");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
  for (let i = 0; i < 36; i++) {
    const sx = ((i * 53) % (w - 20)) + 10;
    const sy = ((i * 37) % (h - 20)) + 10;
    const sr = (i % 3) + 1.5;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 17px 'DM Sans', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("★ SCRATCH FOR YOUR REWARD ★", w / 2, h / 2);

  scratchRevealed = false;
  canvas.classList.remove("revealed");
  document.getElementById("scratch-progress-label").textContent =
    "Scratched: 0% (45% to unlock)";
  document.getElementById("prohibited-btn").classList.remove("hidden");
  document.getElementById("voucher-continue-btn").textContent = "Continue to Letter →";
}

function initVoucherStage() {
  document.getElementById("voucher-badge").textContent = birthdayData.voucherBadge;
  document.getElementById("voucher-reward-title").textContent = birthdayData.voucher;
  document.getElementById("voucher-reward-subtext").textContent = birthdayData.voucherSubtext;

  const canvas = document.getElementById("scratch-canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  resetScratchCanvas();

  function getCoords(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  function scratchAt(clientX, clientY) {
    if (scratchRevealed) return;
    const pt = getCoords(clientX, clientY);
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 34;

    ctx.beginPath();
    if (lastScratchPoint) {
      ctx.moveTo(lastScratchPoint.x, lastScratchPoint.y);
    } else {
      ctx.moveTo(pt.x, pt.y);
    }
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    lastScratchPoint = pt;
  }

  function checkScratchProgress() {
    if (scratchRevealed) return;
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let cleared = 0;
    let sampled = 0;
    for (let i = 3; i < data.length; i += 16) {
      sampled++;
      if (data[i] < 128) cleared++;
    }
    const ratio = sampled > 0 ? cleared / sampled : 0;
    const pct = Math.min(100, Math.round(ratio * 100));

    if (ratio >= 0.45) {
      scratchRevealed = true;
      canvas.classList.add("revealed");
      document.getElementById("scratch-progress-label").textContent = "✨ Voucher Revealed!";
      document.getElementById("prohibited-btn").classList.add("hidden");
      document.getElementById("voucher-continue-btn").textContent =
        "Accept Fate & Continue ✨ →";
      launchConfetti({ particleCount: 95, originY: 0.5 });
    } else {
      document.getElementById("scratch-progress-label").textContent =
        `Scratched: ${pct}% (45% to unlock)`;
    }
  }

  canvas.addEventListener("mousedown", (e) => {
    isDrawingScratch = true;
    lastScratchPoint = null;
    scratchAt(e.clientX, e.clientY);
  });
  canvas.addEventListener("mousemove", (e) => {
    if (isDrawingScratch) scratchAt(e.clientX, e.clientY);
  });
  const endScratch = () => {
    if (!isDrawingScratch) return;
    isDrawingScratch = false;
    lastScratchPoint = null;
    checkScratchProgress();
  };
  canvas.addEventListener("mouseup", endScratch);
  canvas.addEventListener("mouseleave", endScratch);

  canvas.addEventListener("touchstart", (e) => {
    const t = e.touches[0];
    if (!t) return;
    isDrawingScratch = true;
    lastScratchPoint = null;
    scratchAt(t.clientX, t.clientY);
  });
  canvas.addEventListener("touchmove", (e) => {
    if (!isDrawingScratch) return;
    const t = e.touches[0];
    if (t) scratchAt(t.clientX, t.clientY);
  });
  canvas.addEventListener("touchend", endScratch);

  document.getElementById("scratch-reset-btn").addEventListener("click", resetScratchCanvas);
  document.getElementById("voucher-continue-btn").addEventListener("click", () => {
    showStage("letter");
  });

  const modalBackdrop = document.getElementById("prohibited-modal-backdrop");
  document.getElementById("prohibited-btn").addEventListener("click", () => {
    modalBackdrop.classList.remove("hidden");
  });
  document.getElementById("prohibited-close-btn").addEventListener("click", () => {
    modalBackdrop.classList.add("hidden");
  });
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) modalBackdrop.classList.add("hidden");
  });
}

// =========================================================================
// 9. STAGE 5: LETTER WRITTEN IN TIME
// =========================================================================
let letterTimer = null;
let letterCharCount = 0;

function stopLetterTyping() {
  if (letterTimer) {
    clearTimeout(letterTimer);
    letterTimer = null;
  }
}

function renderLetterText() {
  const full = birthdayData.letter;
  const textEl = document.getElementById("letter-typed-text");
  const utilBtn = document.getElementById("letter-utility-btn");
  const finished = letterCharCount >= full.length;

  textEl.textContent = full.slice(0, letterCharCount);
  if (!finished) {
    const cursor = document.createElement("span");
    cursor.className = "typing-cursor";
    textEl.appendChild(cursor);
    utilBtn.textContent = "Show Full Letter";
  } else {
    utilBtn.textContent = "↺ Replay Typing";
  }
}

function startLetterTyping() {
  stopLetterTyping();
  renderLetterText();
  if (letterCharCount < birthdayData.letter.length) {
    letterTimer = window.setTimeout(() => {
      letterCharCount += 1;
      startLetterTyping();
    }, 22);
  }
}

function resetLetterState() {
  stopLetterTyping();
  letterCharCount = 0;
  document.getElementById("envelope-box").classList.remove("hidden");
  document.getElementById("letter-open-wrap").classList.add("hidden");
}

function initLetterStage() {
  document.getElementById("open-letter-btn").addEventListener("click", () => {
    document.getElementById("envelope-box").classList.add("hidden");
    document.getElementById("letter-open-wrap").classList.remove("hidden");
    letterCharCount = 0;
    startLetterTyping();
  });

  document.getElementById("letter-utility-btn").addEventListener("click", () => {
    if (letterCharCount < birthdayData.letter.length) {
      stopLetterTyping();
      letterCharCount = birthdayData.letter.length;
      renderLetterText();
    } else {
      letterCharCount = 0;
      startLetterTyping();
    }
  });

  document.getElementById("letter-continue-btn").addEventListener("click", () => {
    stopLetterTyping();
    showStage("gift");
  });
}

// =========================================================================
// 10. STAGE 6: ONE MORE SURPRISE (GIFT BOX)
// =========================================================================
function resetGiftState() {
  document.getElementById("gift-wrapped-view").classList.remove("hidden");
  document.getElementById("gift-unwrapped-view").classList.add("hidden");
}

function initGiftStage() {
  document.getElementById("gift-heading").textContent = birthdayData.giftHeading;
  document.getElementById("gift-title").textContent = birthdayData.giftTitle;
  document.getElementById("gift-quote").textContent = `“${birthdayData.giftQuote}”`;
  document.getElementById("gift-signoff").textContent = birthdayData.giftSignOff;

  document.getElementById("gift-box-btn").addEventListener("click", () => {
    document.getElementById("gift-wrapped-view").classList.add("hidden");
    document.getElementById("gift-unwrapped-view").classList.remove("hidden");
    launchConfetti({ particleCount: 115, spread: 95, originY: 0.5 });
  });

  document.getElementById("gift-continue-btn").addEventListener("click", () => {
    showStage("cake");
  });
}

// =========================================================================
// 11. STAGE 7: BIRTHDAY CAKE & BALLOONS
// =========================================================================
let litCandles = [true, true, true];
let wishGranted = false;

function launchBalloons() {
  const layer = document.getElementById("balloons-layer");
  layer.innerHTML = "";
  const colors = ["#FF5C91", "#FF80AA", "#FFD166", "#A0C4FF", "#FF99C8", "#F48FB1"];

  for (let i = 0; i < 14; i++) {
    const b = document.createElement("div");
    b.className = "floating-balloon";
    b.style.left = `${4 + ((i * 7.1) % 90)}%`;
    b.style.animationDuration = `${5.2 + (i % 4) * 0.9}s`;
    b.style.animationDelay = `${(i % 5) * 0.25}s`;
    b.style.setProperty("--balloon-sway", `${(i % 2 === 0 ? 1 : -1) * 18}px`);
    b.innerHTML = `
      <div class="balloon-body" style="background-color:${colors[i % colors.length]}"></div>
      <div class="balloon-string"></div>
    `;
    layer.appendChild(b);
  }
}

function renderCandles() {
  const row = document.getElementById("candles-row");
  row.innerHTML = "";

  litCandles.forEach((isLit, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "candle-btn";
    btn.setAttribute(
      "aria-label",
      isLit ? `Blow out candle ${idx + 1}` : `Candle ${idx + 1} blown out`
    );

    const flameOrSmoke = isLit
      ? `<div class="flame" style="animation-duration:${0.9 + idx * 0.15}s"></div>`
      : `<div class="smoke-puff"></div>`;

    btn.innerHTML = `
      ${flameOrSmoke}
      <div class="wick"></div>
      <div class="candle-stick"></div>
    `;

    btn.addEventListener("click", () => {
      if (!litCandles[idx]) return;
      litCandles[idx] = false;
      if (litCandles.every((l) => !l)) {
        celebrateWish();
      } else {
        renderCandles();
      }
    });

    row.appendChild(btn);
  });

  const anyLit = litCandles.some(Boolean);
  document.getElementById("cake-subtitle").textContent = anyLit
    ? "Close your eyes, make a wish, and tap a candle (or the button below) to blow them out... ✨"
    : "All candles blown out — your birthday wish is on its way! 💖";

  const actionBtn = document.getElementById("cake-action-btn");
  const restartBtn = document.getElementById("cake-restart-btn");
  if (anyLit) {
    actionBtn.textContent = "✨ Blow Out Candles 🕯️";
    actionBtn.className = "primary-button";
    restartBtn.className = "secondary-button";
  } else {
    actionBtn.textContent = "🔥 Relight Candles";
    actionBtn.className = "secondary-button";
    restartBtn.className = "primary-button";
  }
}

function celebrateWish() {
  wishGranted = true;
  renderCandles();
  document.getElementById("cake-wish-banner").classList.remove("hidden");
  launchConfetti({ particleCount: 130, spread: 105, originY: 0.45 });
  launchBalloons();
}

function resetCakeState() {
  litCandles = [true, true, true];
  wishGranted = false;
  document.getElementById("cake-wish-banner").classList.add("hidden");
  document.getElementById("balloons-layer").innerHTML = "";
  renderCandles();
}

function initCakeStage() {
  document.getElementById("cake-title").textContent =
    `${birthdayData.greeting} ${birthdayData.name.toUpperCase()}! 🎂`;
  document.getElementById("cake-final-message").textContent = birthdayData.finalMessage;

  renderCandles();

  document.getElementById("cake-action-btn").addEventListener("click", () => {
    if (litCandles.some(Boolean)) {
      litCandles = [false, false, false];
      celebrateWish();
    } else {
      resetCakeState();
    }
  });

  document.getElementById("cake-restart-btn").addEventListener("click", resetExperience);
}

// =========================================================================
// 12. BOOTSTRAP APP
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
  initFloatingDecorations();
  initLockStage();
  initDashboardStage();
  initMemoriesStage();
  initVoucherStage();
  initLetterStage();
  initGiftStage();
  initCakeStage();

  document.getElementById("music-toggle-btn").addEventListener("click", () => {
    musicPlayer.toggle();
  });
  document.getElementById("music-next-btn").addEventListener("click", () => {
    musicPlayer.nextTrack();
  });
});
