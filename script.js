/* =========================================================================
   LOVE — a small surprise website.
   Everything you want to change lives in CONFIG (below) and in the WORDS
   table right after it. You never need to touch the HTML or the CSS.
   ========================================================================= */

/* ---------------------------------------------------------------------
   1. SETTINGS  (music file, volume, which word set to use)
   --------------------------------------------------------------------- */
const CONFIG = {

  // "friend" = warm friendship wording, "love" = romantic wording.
  // Change this one line to switch the whole site between the two.
  variant: "love",

  // Which colour theme to start with. Any id from THEMES below works.
  theme: "rose",

  music: {
    src: "music/romanticMusic.wav",
    volume: 0.5
  },

  // Password for the hidden "secret message" section. Change it to
  // anything you like and share it with the person you love.
  secret: {
    password: "love"
  }

};

/* ---------------------------------------------------------------------
   1b. THEMES  (the colour palettes the visitor can switch between)
   --------------------------------------------------------------------- */
const THEMES = [
  { id: "rose",    label: "Rose",    from: "#e0a8a2", to: "#5c1626", meta: "#150a10" },
  { id: "crimson", label: "Crimson", from: "#f0928f", to: "#7a0f22", meta: "#170608" },
  { id: "emerald", label: "Green",   from: "#8fd8ae", to: "#145c3d", meta: "#04140d" },
  { id: "ocean",   label: "Blue",    from: "#8fc0e8", to: "#1b4f8a", meta: "#06101f" },
  { id: "amber",   label: "Yellow",  from: "#f0d488", to: "#8a6a12", meta: "#171304" },
  { id: "violet",  label: "Violet",  from: "#b79ceb", to: "#4b2a8c", meta: "#100a1f" },
  { id: "coral",   label: "Coral",   from: "#f0a883", to: "#8c3a1a", meta: "#190a06" },
  { id: "teal",    label: "Teal",    from: "#86d6d0", to: "#0f5f5f", meta: "#041414" }
];

const THEME_KEY = "love-theme";

/* Live colour used by the canvas particles; updated whenever the theme changes. */
const ThemeState = { rgb: "224,168,162" };

/* ---------------------------------------------------------------------
   2. WORDS  (all the text on the site, in plain English)
   --------------------------------------------------------------------- */
const WORDS = {

  love: {
    landing: {
      kicker: "for the one who has my heart",
      title: "Hey My Love ❤️",
      subtitle: "I made something special just for you...",
      button: "Open Your Surprise 💌"
    },
    message: {
      text: "To the most special person in my life ❤️\nI don't know if words can ever explain how much you mean to me.\nBut I wanted to create this little corner of the internet just for you.\nBecause you deserve something as beautiful and special as you are."
    },
    gallery: {
      title: "Our Little Memories 📸",
      photos: [
        { src: "images/image1.jpg", caption: "Our first beautiful memory ❤️" },
        { src: "images/image2.jpg", caption: "The smile I can never forget" },
        { src: "images/image3.jpg", caption: "One of my favorite moments" },
        { src: "images/image4.jpg", caption: "Just you being you ❤️" },
        { src: "images/image5.jpg", caption: "Every moment with you is special" },
        { src: "images/image6.jpg", caption: "More memories waiting to be made..." }
     ,
        { src: "images/image7.jpg", caption: "A little moment worth keeping ❤️" },
        { src: "images/image8.jpg", caption: "That day felt like a dream" },
        { src: "images/image9.jpg", caption: "Always finding reasons to smile" },
        { src: "images/image10.jpg", caption: "Simply happy together" },
        { src: "images/image11.jpg", caption: "Every little adventure with you" },
        { src: "images/image12.jpg", caption: "Good times never get old" }
      ]
    },
    timeline: {
      title: "Our Story ❤️",
      items: [
        "That first conversation",
        "The moment you became special",
        "All those little moments",
        "The memories we created",
        "And everything that's still waiting for us..."
      ]
    },
    reasons: {
      title: "Reasons I Love You",
      items: [
        "Your Smile 😊",
        "Your Kind Heart ❤️",
        "The Way You Understand Me",
        "Your Beautiful Personality",
        "The Little Things You Do",
        "Simply Because You're You ❤️"
      ]
    },
    question: {
      text: "Do you know how much I love you? ❤️",
      yesLabel: "Yes 😌",
      noLabel: "No 🥺",
      yesResponse: "Good... because I'm going to keep loving you even more ❤️",
      noResponse: "Then I guess I'll have to remind you every single day ❤️"
    },
    final: {
      intro: "And finally...",
      love: "I LOVE YOU ❤️",
      sub: "Today, tomorrow, and all the beautiful days waiting for us.",
      ask: "Will you keep making beautiful memories with me? 💕"
    }
  },

  friend: {
    landing: {
      kicker: "for my favourite human",
      title: "Hey My Best Friend ❤️",
      subtitle: "I made something small and special, just for you...",
      button: "Open Your Surprise 💌"
    },
    message: {
      text: "To the person who made ordinary days feel lighter ❤️\nSome people arrive in your life quietly and change everything.\nYou are one of those people — and I wanted to build a little corner of the internet for you.\nBecause a friend like you deserves something as warm and special as you are."
    },
    gallery: {
      title: "Our Little Memories 📸",
      photos: [
        { src: "images/image1.jpg", caption: "That very first memory ❤️" },
        { src: "images/image2.jpg", caption: "The laugh I can never forget" },
        { src: "images/image3.jpg", caption: "One of my favourite moments" },
        { src: "images/image4.jpg", caption: "Just you being you ❤️" },
        { src: "images/image5.jpg", caption: "Every moment with you is special" },
        { src: "images/image6.jpg", caption: "More memories waiting to be made..." }
     ,
        { src: "images/image7.jpg", caption: "A little moment worth keeping ❤️" },
        { src: "images/image8.jpg", caption: "That day felt like a dream" },
        { src: "images/image9.jpg", caption: "Always finding reasons to smile" },
        { src: "images/image10.jpg", caption: "Simply happy together" },
        { src: "images/image11.jpg", caption: "Every little adventure with you" },
        { src: "images/image12.jpg", caption: "Good times never get old" }
      ]
    },
    timeline: {
      title: "Our Story ❤️",
      items: [
        "That first conversation",
        "The day you became a close friend",
        "All those random little moments",
        "Every inside joke and shared memory",
        "And everything that's still waiting for us..."
      ]
    },
    reasons: {
      title: "Reasons I'm Grateful For You",
      items: [
        "Your Smile 😊",
        "Your Kind Heart ❤️",
        "The Way You Always Get Me",
        "Your Wonderful Personality",
        "The Little Things You Do",
        "Simply Because You're You ❤️"
      ]
    },
    question: {
      text: "Do you know how much our friendship means to me? ❤️",
      yesLabel: "Yes 😌",
      noLabel: "No 🥺",
      yesResponse: "Good... because I plan on sticking around for a lot more of them ❤️",
      noResponse: "Then I'll remind you every single day until you believe it ❤️"
    },
    final: {
      intro: "And finally...",
      love: "THANK YOU ❤️",
      sub: "For every conversation, every laugh, and every moment that made my year better.",
      ask: "Here's to many more beautiful memories together 💕"
    }
  }

};

const T = WORDS[CONFIG.variant] || WORDS.friend;

document.addEventListener("DOMContentLoaded", () => {

  /* -------------------------------------------------------------------
     Text
     ------------------------------------------------------------------- */
  document.getElementById("landing-kicker").textContent = T.landing.kicker;
  document.getElementById("landing-title").textContent = T.landing.title;
  document.getElementById("landing-subtitle").textContent = T.landing.subtitle;
  document.getElementById("open-btn-label").textContent = T.landing.button;
  document.getElementById("message-text").textContent = T.message.text;
  document.getElementById("gallery-title").textContent = T.gallery.title;
  document.getElementById("timeline-title").textContent = T.timeline.title;
  document.getElementById("reasons-title").textContent = T.reasons.title;
  document.getElementById("question-text").textContent = T.question.text;
  document.getElementById("btn-yes").textContent = T.question.yesLabel;
  document.getElementById("btn-no").textContent = T.question.noLabel;
  document.getElementById("final-intro").textContent = T.final.intro;
  document.getElementById("final-sub").textContent = T.final.sub;
  document.getElementById("final-ask").textContent = T.final.ask;

  /* -------------------------------------------------------------------
     Gallery
     ------------------------------------------------------------------- */
  const galleryGrid = document.getElementById("gallery-grid");
  T.gallery.photos.forEach((photo) => {
    const card = document.createElement("div");
    card.className = "photo-card";

    const placeholder = document.createElement("div");
    placeholder.className = "photo-placeholder";
    placeholder.textContent = "❤";

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.caption;
    img.loading = "lazy";
    img.addEventListener("error", () => { img.style.display = "none"; });

    const caption = document.createElement("div");
    caption.className = "photo-caption";
    caption.textContent = photo.caption;

    card.appendChild(placeholder);
    card.appendChild(img);
    card.appendChild(caption);
    galleryGrid.appendChild(card);
  });

  /* -------------------------------------------------------------------
     Timeline
     ------------------------------------------------------------------- */
  const timelineList = document.getElementById("timeline-list");
  T.timeline.items.forEach((item, i) => {
    const el = document.createElement("div");
    el.className = "timeline-item";

    const index = document.createElement("span");
    index.className = "timeline-index";
    index.textContent = "Chapter " + (i + 1);

    const text = document.createElement("span");
    text.className = "timeline-text";
    text.textContent = item;

    el.appendChild(index);
    el.appendChild(text);
    timelineList.appendChild(el);
  });

  /* -------------------------------------------------------------------
     Reasons
     ------------------------------------------------------------------- */
  const reasonsGrid = document.getElementById("reasons-grid");
  T.reasons.items.forEach((item, i) => {
    const el = document.createElement("div");
    el.className = "reason-card";
    el.style.transitionDelay = `${i * 0.1}s`;
    el.textContent = item;
    reasonsGrid.appendChild(el);
  });

  /* -------------------------------------------------------------------
     Reveal-on-scroll
     ------------------------------------------------------------------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll(".section-title, .photo-card, .timeline-item, .reason-card")
    .forEach(el => revealObserver.observe(el));

  const messageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.getElementById("message-text").classList.add("revealed");
      }
    });
  }, { threshold: 0.4 });
  messageObserver.observe(document.getElementById("screen-message"));

  /* -------------------------------------------------------------------
     Open button -> scroll + music
     ------------------------------------------------------------------- */
  const openBtn = document.getElementById("open-btn");
  openBtn.addEventListener("click", () => {
    document.getElementById("screen-message").scrollIntoView({ behavior: "smooth" });
    playMusic();
  });

  /* -------------------------------------------------------------------
     Yes / No question
     ------------------------------------------------------------------- */
  const btnYes = document.getElementById("btn-yes");
  const btnNo = document.getElementById("btn-no");
  const responseEl = document.getElementById("question-response");

  btnYes.addEventListener("click", () => {
    btnYes.classList.add("chosen");
    btnNo.classList.remove("chosen");
    responseEl.textContent = T.question.yesResponse;
    responseEl.classList.remove("show");
    void responseEl.offsetWidth;
    responseEl.classList.add("show");
    burstHearts(24);
  });

  btnNo.addEventListener("click", () => {
    btnNo.classList.add("chosen");
    btnYes.classList.remove("chosen");
    responseEl.textContent = T.question.noResponse;
    responseEl.classList.remove("show");
    void responseEl.offsetWidth;
    responseEl.classList.add("show");
  });

  /* -------------------------------------------------------------------
     Final sequence
     ------------------------------------------------------------------- */
  let finalPlayed = false;
  const finalObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !finalPlayed) {
        finalPlayed = true;
        runFinalSequence();
      }
    });
  }, { threshold: 0.5 });
  finalObserver.observe(document.getElementById("screen-final"));

  function runFinalSequence() {
    const intro = document.getElementById("final-intro");
    const love = document.getElementById("final-love");
    const sub = document.getElementById("final-sub");
    const ask = document.getElementById("final-ask");
    const heart = document.getElementById("final-heart");

    setTimeout(() => intro.classList.add("show"), 200);

    setTimeout(() => {
      love.classList.add("show");
      typewriter(love, T.final.love, 70);
    }, 1600);

    const subDelay = 1600 + T.final.love.length * 70 + 500;
    setTimeout(() => sub.classList.add("show"), subDelay);
    setTimeout(() => ask.classList.add("show"), subDelay + 900);
    setTimeout(() => {
      heart.classList.add("show");
      confettiHearts(36);
    }, subDelay + 1600);
  }

  function typewriter(el, text, speed) {
    el.textContent = "";
    let i = 0;
    const interval = setInterval(() => {
      el.textContent += text.charAt(i);
      i++;
      if (i >= text.length) clearInterval(interval);
    }, speed);
  }

  /* -------------------------------------------------------------------
     Scroll cue
     ------------------------------------------------------------------- */
  const scrollCue = document.getElementById("scroll-cue");
  const appEl = document.getElementById("app");
  appEl.addEventListener("scroll", () => {
    scrollCue.classList.toggle("hide", appEl.scrollTop > 40);
  }, { passive: true });

  /* -------------------------------------------------------------------
     Music
     ------------------------------------------------------------------- */
  const audio = document.getElementById("bg-audio");
  audio.src = CONFIG.music.src;
  audio.volume = CONFIG.music.volume;

  const musicToggle = document.getElementById("music-toggle");
  const iconPlay = document.getElementById("icon-play");
  const iconPause = document.getElementById("icon-pause");
  let isPlaying = false;
  let musicUnavailable = false;

  function showToast(message) {
    let toast = document.getElementById("music-toast");
    if (!toast) {
      toast = document.createElement("p");
      toast.id = "music-toast";
      toast.className = "music-toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 4000);
  }

  function playMusic() {
    if (musicUnavailable) {
      showToast("The music file could not be loaded.");
      return;
    }
    audio.play().then(() => {
      isPlaying = true;
      iconPlay.style.display = "none";
      iconPause.style.display = "block";
    }).catch(() => {
      isPlaying = false;
      showToast("Tap the screen once, then press play.");
    });
  }

  function pauseMusic() {
    audio.pause();
    isPlaying = false;
    iconPlay.style.display = "block";
    iconPause.style.display = "none";
  }

  audio.addEventListener("error", () => {
    musicUnavailable = true;
    isPlaying = false;
    iconPlay.style.display = "block";
    iconPause.style.display = "none";
    showToast("The music file could not be loaded.");
  });

  musicToggle.addEventListener("click", () => {
    if (isPlaying) pauseMusic();
    else playMusic();
  });

  const muteToggle = document.getElementById("mute-toggle");
  const iconUnmuted = document.getElementById("icon-unmuted");
  const iconMuted = document.getElementById("icon-muted");
  muteToggle.addEventListener("click", () => {
    audio.muted = !audio.muted;
    iconUnmuted.style.display = audio.muted ? "none" : "block";
    iconMuted.style.display = audio.muted ? "block" : "none";
  });

  initParticles();
  initFloatingHearts();

});

/* =====================================================================
   Visual effects
   ===================================================================== */

function burstHearts(count) {
  const layer = document.getElementById("floating-hearts");
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.textContent = "❤";
    const size = 12 + Math.random() * 18;
    heart.style.fontSize = size + "px";
    heart.style.left = (10 + Math.random() * 80) + "%";
    heart.style.bottom = "40%";
    heart.style.animation = `riseFade ${3 + Math.random() * 2}s ease-out forwards`;
    layer.appendChild(heart);
    setTimeout(() => heart.remove(), 5500);
  }
}

function confettiHearts(count) {
  const layer = document.getElementById("confetti-layer");
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("div");
    heart.className = "confetti-heart";
    heart.textContent = "❤";
    const size = 10 + Math.random() * 20;
    heart.style.fontSize = size + "px";
    heart.style.left = Math.random() * 100 + "%";
    const duration = 4 + Math.random() * 3;
    heart.style.animationDuration = duration + "s";
    heart.style.animationDelay = (Math.random() * 1.2) + "s";
    layer.appendChild(heart);
    setTimeout(() => heart.remove(), (duration + 1.5) * 1000);
  }
}

function initFloatingHearts() {
  const layer = document.getElementById("floating-hearts");
  const styleSheet = document.createElement("style");
  styleSheet.textContent = `
    @keyframes floatUp {
      0% { transform: translateY(0) translateX(0) rotate(0deg); opacity: 0; }
      10% { opacity: 0.7; }
      90% { opacity: 0.5; }
      100% { transform: translateY(-110vh) translateX(var(--drift)) rotate(20deg); opacity: 0; }
    }
    @keyframes riseFade {
      0% { transform: translateY(0) scale(0.8); opacity: 0; }
      15% { opacity: 1; }
      100% { transform: translateY(-60vh) scale(1.1); opacity: 0; }
    }
  `;
  document.head.appendChild(styleSheet);

  function spawnHeart() {
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.textContent = "❤";
    const size = 10 + Math.random() * 16;
    heart.style.fontSize = size + "px";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.setProperty("--drift", (Math.random() * 80 - 40) + "px");
    const duration = 10 + Math.random() * 8;
    heart.style.animation = `floatUp ${duration}s linear forwards`;
    layer.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000 + 200);
  }

  for (let i = 0; i < 6; i++) setTimeout(spawnHeart, i * 900);
  setInterval(spawnHeart, 1800);
}

function initParticles() {
  const canvas = document.getElementById("bg-canvas");
  const ctx = canvas.getContext("2d");
  let width, height, particles;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  const count = Math.min(70, Math.floor((window.innerWidth * window.innerHeight) / 18000));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: 0.6 + Math.random() * 1.8,
    baseAlpha: 0.15 + Math.random() * 0.35,
    speedY: 0.05 + Math.random() * 0.15,
    speedX: (Math.random() - 0.5) * 0.15,
    twinkleSpeed: 0.005 + Math.random() * 0.015,
    twinklePhase: Math.random() * Math.PI * 2
  }));

  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.twinklePhase += p.twinkleSpeed;
      const alpha = p.baseAlpha * (0.6 + 0.4 * Math.sin(p.twinklePhase));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${ThemeState.rgb},${alpha})`;
      ctx.fill();
      p.y -= p.speedY;
      p.x += p.speedX;
      if (p.y < -10) p.y = height + 10;
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
    }
    requestAnimationFrame(draw);
  }
  draw();
}

/* =====================================================================
   Theme switcher
   ===================================================================== */

function themeById(id) {
  return THEMES.find((t) => t.id === id) || THEMES[0];
}

function readAccentRGB() {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue("--rose-rgb")
    .trim();
  return value || ThemeState.rgb;
}

function applyTheme(id, persist = true) {
  const theme = themeById(id);
  document.documentElement.setAttribute("data-theme", theme.id);

  const meta = document.getElementById("meta-theme-color");
  if (meta) meta.setAttribute("content", theme.meta);

  ThemeState.rgb = readAccentRGB();

  if (persist) {
    try { localStorage.setItem(THEME_KEY, theme.id); } catch (e) {}
  }

  document.querySelectorAll(".theme-swatch").forEach((swatch) => {
    swatch.setAttribute("aria-pressed", String(swatch.dataset.theme === theme.id));
  });

  return theme;
}

function buildThemeGrid() {
  const grid = document.getElementById("theme-grid");
  if (!grid) return;

  THEMES.forEach((theme) => {
    const swatch = document.createElement("button");
    swatch.type = "button";
    swatch.className = "theme-swatch";
    swatch.dataset.theme = theme.id;
    swatch.setAttribute("role", "menuitemradio");
    swatch.setAttribute("aria-pressed", "false");
    swatch.setAttribute("aria-label", theme.label + " theme");
    swatch.title = theme.label;
    swatch.style.background = `linear-gradient(135deg, ${theme.from} 0%, ${theme.to} 100%)`;
    swatch.addEventListener("click", () => {
      applyTheme(theme.id);
      closeThemePanel();
    });
    grid.appendChild(swatch);
  });
}

function closeThemePanel() {
  const panel = document.getElementById("theme-panel");
  const toggle = document.getElementById("theme-toggle");
  if (panel) panel.classList.remove("open");
  if (toggle) toggle.setAttribute("aria-expanded", "false");
}

function initThemeSwitcher() {
  const toggle = document.getElementById("theme-toggle");
  const panel = document.getElementById("theme-panel");

  buildThemeGrid();

  let saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
  applyTheme(saved || CONFIG.theme, false);

  if (!toggle || !panel) return;

  function closePanel() {
    panel.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = panel.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  panel.addEventListener("click", (event) => {
    event.stopPropagation();
    if (event.target.classList.contains("theme-swatch")) closePanel();
  });

  document.addEventListener("click", closePanel);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closePanel();
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initThemeSwitcher);
} else {
  initThemeSwitcher();
}
