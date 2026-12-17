/* =========================================================================
   LOVE — EXTRA FEATURES
   Shared by every variant of the site. Everything degrades gracefully:
   if a target element is missing, the feature simply does nothing.

   Features
     1. Scratch-to-reveal gift envelope
     2. "Moments in time" draggable timeline scrubber
     3. Password protected secret message
     4. Guest photo wall (localStorage, canvas-downscaled)
     5. Distance counter + live stats + share button
   ========================================================================= */
(function () {
  "use strict";

  /* -------------------------------------------------------------------
     Shared context (both script.js variants expose CONFIG / T / WORDS)
     ------------------------------------------------------------------- */
  var CFG = (typeof CONFIG !== "undefined" && CONFIG) || {};
  var VARIANT = CFG.variant === "love" ? "love" : "friend";

  var COPY = {
    love: {
      giftTitle: "A letter sealed with love 💌",
      giftKicker: "Tap the envelope to open it",
      giftHint: "Scratch the foil to reveal 💌",
      giftReveal: "Or just tap here to reveal",
      giftSecret:
        "Every letter I have ever written to you was really a love letter " +
        "that I was too afraid to call a love letter. This one has your name on it.",
      momentsTitle: "Moments in time ⏳",
      momentsHint: "Drag the heart along the line",
      secretTitle: "One more thing 🔐",
      secretTeaser: "Some words are only for the right person. Say the word and I'll let you in.",
      secretLabel: "Enter the secret word",
      secretButton: "Unlock",
      secretWrong: "Not quite… try again 💔",
      secretRight: "You knew it all along ❤️",
      secretMessage:
        "I never had a speech ready. So instead I made you a whole place on the " +
        "internet where it is always quiet, always glowing, and always about you.",
      wallTitle: "Leave a memory 📌",
      wallHint: "Add a photo — it stays on this device until you clear it.",
      wallEmpty: "No photos yet. Be the first to pin one 📸",
      wallCaption: "Write a caption…",
      wallRemove: "Remove",
      wallUpload: "+ Add a photo",
      statsTitle: "Live stats 📊",
      statsTime: "Time on this page",
      statsVisits: "Your visits",
      statsPhotos: "Memories pinned",
      statsDistance: "Distance between us",
      statsPick: "Pick two places",
      share: "Share this 💌",
      shared: "Link copied to your clipboard! 💕"
    },
    friend: {
      giftTitle: "A letter sealed with friendship 💌",
      giftKicker: "Tap the envelope to open it",
      giftHint: "Scratch the foil to reveal 💌",
      giftReveal: "Or just tap here to reveal",
      giftSecret:
        "Some friendships are quiet on the outside and enormous on the inside. " +
        "This page is the enormous part, made just for you.",
      momentsTitle: "Moments in time ⏳",
      momentsHint: "Drag the heart along the line",
      secretTitle: "One more thing 🔐",
      secretTeaser: "Some words are only for the right person. Say the word and I'll let you in.",
      secretLabel: "Enter the secret word",
      secretButton: "Unlock",
      secretWrong: "Not quite… try again 💔",
      secretRight: "You knew it all along ❤️",
      secretMessage:
        "I never said it out loud, so I made you a whole place on the internet " +
        "where it is always quiet, always glowing, and always about our friendship.",
      wallTitle: "Leave a memory 📌",
      wallHint: "Add a photo — it stays on this device until you clear it.",
      wallEmpty: "No photos yet. Be the first to pin one 📸",
      wallCaption: "Write a caption…",
      wallRemove: "Remove",
      wallUpload: "+ Add a photo",
      statsTitle: "Live stats 📊",
      statsTime: "Time on this page",
      statsVisits: "Your visits",
      statsPhotos: "Memories pinned",
      statsDistance: "Distance between us",
      statsPick: "Pick two places",
      share: "Share this 💌",
      shared: "Link copied to your clipboard! 💕"
    }
  };

  var C = COPY[VARIANT] || COPY.friend;

  var STORE_PREFIX = "love-" + VARIANT + "-";

  /* -------------------------------------------------------------------
     Small helpers
     ------------------------------------------------------------------- */
  function $(id) { return document.getElementById(id); }
  function make(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined && text !== null) el.textContent = text;
    return el;
  }
  function cssVar(name, fallback) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name);
    v = (v || "").trim();
    return v || fallback;
  }
  function store(key, value) {
    try {
      if (value === undefined) {
        var raw = localStorage.getItem(STORE_PREFIX + key);
        return raw === null ? null : JSON.parse(raw);
      }
      localStorage.setItem(STORE_PREFIX + key, JSON.stringify(value));
    } catch (e) { /* private mode */ }
    return null;
  }
  function toast(msg) {
    var el = $("feature-toast");
    if (!el) {
      el = make("div", "ft-toast");
      el.id = "feature-toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }
  function celebrate() {
    try {
      if (typeof confettiHearts === "function") confettiHearts(90);
      else if (typeof burstHearts === "function") burstHearts();
    } catch (e) { /* noop */ }
  }
  function isLove() { return VARIANT === "love"; }

  /* Copy text to the clipboard, with a fallback for browsers that block
     the async Clipboard API (insecure contexts, denied permission, etc). */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        return legacyCopy(text);
      });
    }
    return legacyCopy(text);
  }
  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-1000px";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, text.length);
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        ok ? resolve() : reject(new Error("copy-unavailable"));
      } catch (e) { reject(e); }
    });
  }

  /* -------------------------------------------------------------------
     1. Scratch-to-reveal gift envelope
     ------------------------------------------------------------------- */
  function initGift() {
    var stage = $("gift-stage");
    if (!stage) return;

    var secret = $("gift-secret-text");
    var hint = $("gift-hint");
    var gTitle = $("gift-title");
    var gKicker = $("gift-kicker");
    if (secret) secret.textContent = C.giftSecret;
    if (hint) hint.textContent = C.giftHint;
    if (gTitle) gTitle.textContent = C.giftTitle;
    if (gKicker) gKicker.textContent = C.giftKicker;

    var envelope = $("gift-envelope");
    var card = $("gift-card");
    var canvas = $("gift-canvas");
    if (!envelope || !card || !canvas) return;

    var ctx = canvas.getContext("2d");
    var drawing = false;
    var revealed = false;
    var paintRatio = 0;

    function sizeCanvas() {
      // The canvas is absolutely positioned over the card's padding box, so it
      // must be measured with the card's client box (not the border box).
      var w = card.clientWidth;
      var h = card.clientHeight;
      if (!w || !h) return;
      var dpr = window.devicePixelRatio || 1;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paintFoil(w, h);
    }

    function paintFoil(w, h) {
      var g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, cssVar("--rose", "#e0a8a2"));
      g.addColorStop(0.5, cssVar("--wine", "#5c1626"));
      g.addColorStop(1, cssVar("--gold", "#c9a876"));
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      ctx.globalAlpha = 0.28;
      ctx.strokeStyle = cssVar("--cream", "#f7ece1");
      ctx.lineWidth = 1;
      for (var i = -h; i < w; i += 14) {
        ctx.beginPath();
        ctx.moveTo(i, h);
        ctx.lineTo(i + h, 0);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Decorative heart in the middle of the foil
      ctx.fillStyle = cssVar("--cream", "#f7ece1");
      ctx.font = Math.round(h * 0.34) + "px serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(isLove() ? "❤" : "🤝", w / 2, h / 2);
    }

    var lastX = null, lastY = null;

    function scratchAt(x, y) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = 48;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "rgba(0,0,0,1)";
      ctx.beginPath();
      if (lastX === null) {
        ctx.moveTo(x, y);
        ctx.lineTo(x + 0.01, y);
      } else {
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(x, y);
      }
      ctx.stroke();
      lastX = x;
      lastY = y;
      ctx.globalCompositeOperation = "source-over";
      checkReveal();
    }

    var lastCheck = 0;
    function checkReveal() {
      if (revealed) return;
      var now = Date.now();
      if (now - lastCheck < 110) return;
      lastCheck = now;
      var step = 8;
      var cleared = 0, total = 0;
      var cw = canvas.width;
      var ch = canvas.height;
      var data;
      try {
        data = ctx.getImageData(0, 0, cw, ch).data;
      } catch (e) { return; }
      for (var y = 0; y < ch; y += step) {
        for (var x = 0; x < cw; x += step) {
          total++;
          if (data[(y * cw + x) * 4 + 3] === 0) cleared++;
        }
      }
      paintRatio = total ? cleared / total : 0;
      if (paintRatio > 0.22) reveal();
    }

    function reveal() {
      if (revealed) return;
      revealed = true;
      canvas.classList.add("revealed");
      card.classList.add("revealed");
      var fb = $("gift-reveal-now");
      if (fb) fb.classList.remove("show");
      celebrate();
      toast(isLove() ? "Your message is revealed ❤️" : "Your message is revealed 🤝");
    }

    function localPoint(evt) {
      var rect = canvas.getBoundingClientRect();
      return { x: evt.clientX - rect.left, y: evt.clientY - rect.top };
    }

    canvas.addEventListener("pointerdown", function (e) {
      drawing = true;
      lastX = null;
      lastY = null;
      canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
      var p = localPoint(e);
      scratchAt(p.x, p.y);
      e.preventDefault();
    });
    canvas.addEventListener("pointermove", function (e) {
      if (!drawing) return;
      var p = localPoint(e);
      scratchAt(p.x, p.y);
      e.preventDefault();
    });
    ["pointerup", "pointercancel"].forEach(function (ev) {
      canvas.addEventListener(ev, function () { drawing = false; });
    });

    function openEnvelope() {
      envelope.classList.add("opened");
      stage.classList.add("open");
      // Give the envelope animation a moment, then mount the scratch card
      setTimeout(function () {
        sizeCanvas();
      }, 700);
      // Safety net: if scratching is not obvious enough, offer a one-tap reveal
      setTimeout(function () {
        var fb = $("gift-reveal-now");
        if (fb && !revealed) fb.classList.add("show");
      }, 9000);
      try {
        var m = $("music-toggle");
        if (m && m.getAttribute("aria-pressed") !== "true" && CFG.music) m.click();
      } catch (e) { /* noop */ }
    }

    var fallbackBtn = $("gift-reveal-now");
    if (fallbackBtn) {
      fallbackBtn.textContent = C.giftReveal;
      fallbackBtn.addEventListener("click", function (e) {
        e.preventDefault();
        reveal();
      });
    }

    envelope.addEventListener("click", openEnvelope);
    envelope.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openEnvelope(); }
    });
    window.addEventListener("resize", function () {
      if (!revealed && stage.classList.contains("open")) sizeCanvas();
    });
  }

  /* -------------------------------------------------------------------
     2. "Moments in time" draggable scrubber
     ------------------------------------------------------------------- */
  function initMoments() {
    var rail = $("moments-rail");
    var card = $("moments-card");
    if (!rail || !card) return;

    var photos = [];
    try {
      photos = (typeof T !== "undefined" && T.gallery && T.gallery.photos) ? T.gallery.photos.slice() : [];
    } catch (e) { photos = []; }
    if (!photos.length) return;

    var title = $("moments-title");
    if (title) title.textContent = C.momentsTitle;
    var hint = $("moments-hint");
    if (hint) hint.textContent = C.momentsHint;

    var img = $("moments-img");
    var cap = $("moments-caption");
    var stops = $("moments-stops");
    var handle = $("moments-handle");
    var progress = $("moments-progress");
    var current = -1;

    photos.forEach(function (p, i) {
      var dot = make("span", "moment-stop");
      dot.style.left = (photos.length > 1 ? (i / (photos.length - 1)) * 100 : 50) + "%";
      dot.setAttribute("data-index", String(i));
      dot.setAttribute("role", "button");
      dot.setAttribute("tabindex", "0");
      dot.setAttribute("aria-label", "Go to moment " + (i + 1));
      dot.addEventListener("click", function () { render(i); });
      dot.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); render(i); }
      });
      if (stops) stops.appendChild(dot);
    });

    function render(index) {
      if (index === current) return;
      current = index;
      var p = photos[index];
      if (img) {
        img.src = p.src;
        img.alt = p.caption || "";
      }
      if (cap) cap.textContent = p.caption || "";
      var date = $("moment-date");
      if (date) date.textContent = "Moment " + String(index + 1).padStart(2, "0");
      var pct = photos.length > 1 ? (index / (photos.length - 1)) * 100 : 50;
      if (handle) handle.style.left = pct + "%";
      if (progress) progress.style.width = pct + "%";
      if (stops) {
        Array.prototype.forEach.call(stops.children, function (dot, i) {
          dot.classList.toggle("active", i === index);
        });
      }
    }

    function indexFromEvent(evt) {
      var rect = rail.getBoundingClientRect();
      var ratio = (evt.clientX - rect.left) / Math.max(1, rect.width);
      ratio = Math.min(1, Math.max(0, ratio));
      return Math.round(ratio * (photos.length - 1));
    }

    var dragging = false;
    function onDown(e) {
      dragging = true;
      try { rail.setPointerCapture && rail.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
      render(indexFromEvent(e));
      e.preventDefault();
    }
    function onMove(e) {
      if (!dragging) return;
      render(indexFromEvent(e));
      e.preventDefault();
    }
    function onUp() { dragging = false; }

    rail.addEventListener("pointerdown", onDown);
    rail.addEventListener("pointermove", onMove);
    ["pointerup", "pointercancel"].forEach(function (ev) {
      rail.addEventListener(ev, onUp);
    });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    rail.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        render(Math.min(photos.length - 1, current + 1));
        e.preventDefault();
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        render(Math.max(0, current - 1));
        e.preventDefault();
      }
      if (e.key === "Home") { render(0); e.preventDefault(); }
      if (e.key === "End") { render(photos.length - 1); e.preventDefault(); }
    });

    render(0);
  }

  /* -------------------------------------------------------------------
     3. Password protected secret message
     ------------------------------------------------------------------- */
  function initSecret() {
    var card = $("secret-card");
    if (!card) return;

    var title = $("secret-title");
    if (title) title.textContent = C.secretTitle;
    var teaser = $("secret-teaser");
    if (teaser) teaser.textContent = C.secretTeaser;
    var label = $("secret-label");
    if (label) label.textContent = C.secretLabel;
    var btn = $("secret-button");
    if (btn) btn.textContent = C.secretButton;
    var msg = $("secret-message");

    var password = (CFG.secret && CFG.secret.password) || (isLove() ? "love" : "friend");
    var input = $("secret-input");
    var status = $("secret-status");

    function attempt(e) {
      if (e) e.preventDefault();
      var value = (input && input.value || "").trim().toLowerCase();
      if (!value) return;
      if (value === String(password).toLowerCase()) {
        card.classList.remove("locked");
        card.classList.add("unlocked");
        // The message is only injected once the lock is actually opened.
        if (msg) msg.textContent = C.secretMessage;
        if (status) status.textContent = C.secretRight;
        celebrate();
        toast(isLove() ? "Unlocked ❤️" : "Unlocked 🤝");
        if (input) input.disabled = true;
      } else {
        card.classList.remove("shake");
        void card.offsetWidth;
        card.classList.add("shake");
        if (status) status.textContent = C.secretWrong;
      }
    }

    var form = $("secret-form");
    if (form) form.addEventListener("submit", attempt);
    if (input) {
      input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") attempt(e);
      });
    }
  }

  /* -------------------------------------------------------------------
     4. Guest photo wall (localStorage + canvas downscale)
     ------------------------------------------------------------------- */
  function initWall() {
    var grid = $("wall-grid");
    var file = $("wall-file");
    if (!grid || !file) return;

    var title = $("wall-title");
    if (title) title.textContent = C.wallTitle;
    var hint = $("wall-hint");
    if (hint) hint.textContent = C.wallHint;
    var empty = $("wall-empty");
    var count = $("wall-count");
    var uploadBtn = $("wall-upload-btn");

    var items = store("wall") || [];
    if (empty) empty.textContent = C.wallEmpty;

    /* The upload control is a real button that drives the hidden file input,
       so it works with mouse, touch and keyboard alike. */
    if (uploadBtn && file) {
      uploadBtn.textContent = C.wallUpload;
      uploadBtn.addEventListener("click", function () {
        file.click();
      });
    }

    function render() {
      grid.innerHTML = "";
      if (empty) empty.style.display = items.length ? "none" : "block";
      if (count) count.textContent = items.length + (items.length === 1 ? " memory" : " memories");

      items.forEach(function (item, i) {
        var card = make("div", "wall-card");
        card.style.setProperty("--tilt", (i % 2 === 0 ? -1 : 1) * (1 + (i % 3)) + "deg");

        var img = make("img");
        img.src = item.data;
        img.alt = item.caption || "";
        img.loading = "lazy";
        card.appendChild(img);

        var cap = make("input");
        cap.type = "text";
        cap.value = item.caption || "";
        cap.placeholder = C.wallCaption;
        cap.addEventListener("change", function () {
          items[i].caption = cap.value;
          store("wall", items);
        });
        card.appendChild(cap);

        var remove = make("button", "wall-remove", C.wallRemove);
        remove.type = "button";
        remove.addEventListener("click", function () {
          items.splice(i, 1);
          store("wall", items);
          render();
        });
        card.appendChild(remove);

        grid.appendChild(card);
      });
    }

    file.addEventListener("change", function () {
      var f = file.files && file.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        var im = new Image();
        im.onload = function () {
          var max = 640;
          var scale = Math.min(1, max / Math.max(im.width, im.height));
          var w = Math.max(1, Math.round(im.width * scale));
          var h = Math.max(1, Math.round(im.height * scale));
          var cv = document.createElement("canvas");
          cv.width = w; cv.height = h;
          cv.getContext("2d").drawImage(im, 0, 0, w, h);
          items.push({ data: cv.toDataURL("image/jpeg", 0.72), caption: "" });
          store("wall", items);
          render();
          window.dispatchEvent(new Event("love:wall-updated"));
          file.value = "";
        };
        im.onerror = function () { file.value = ""; };
        im.src = reader.result;
      };
      reader.readAsDataURL(f);
    });

    render();
  }

  /* -------------------------------------------------------------------
     5. Distance counter + live stats + share
     ------------------------------------------------------------------- */
  var PLACES = [
    { name: "Delhi, India", lat: 28.6139, lon: 77.209 },
    { name: "Mumbai, India", lat: 19.076, lon: 72.8777 },
    { name: "Bengaluru, India", lat: 12.9716, lon: 77.5946 },
    { name: "Chennai, India", lat: 13.0827, lon: 80.2707 },
    { name: "Kolkata, India", lat: 22.5726, lon: 88.3639 },
    { name: "Hyderabad, India", lat: 17.385, lon: 78.4867 },
    { name: "Pune, India", lat: 18.5204, lon: 73.8567 },
    { name: "Jaipur, India", lat: 26.9124, lon: 75.7873 },
    { name: "Dubai, UAE", lat: 25.2048, lon: 55.2708 },
    { name: "London, UK", lat: 51.5074, lon: -0.1278 },
    { name: "New York, USA", lat: 40.7128, lon: -74.006 },
    { name: "San Francisco, USA", lat: 37.7749, lon: -122.4194 },
    { name: "Toronto, Canada", lat: 43.6532, lon: -79.3832 },
    { name: "Singapore", lat: 1.3521, lon: 103.8198 },
    { name: "Sydney, Australia", lat: -33.8688, lon: 151.2093 },
    { name: "Paris, France", lat: 48.8566, lon: 2.3522 },
    { name: "Berlin, Germany", lat: 52.52, lon: 13.405 },
    { name: "Tokyo, Japan", lat: 35.6762, lon: 139.6503 }
  ];

  function haversine(a, b) {
    var toRad = function (d) { return d * Math.PI / 180; };
    var dLat = toRad(b.lat - a.lat);
    var dLon = toRad(b.lon - a.lon);
    var s = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 6371 * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
  }

  function initStats() {
    var section = $("stats-screen");
    if (!section) return;

    var title = $("stats-title");
    if (title) title.textContent = C.statsTitle;

    var labels = {
      "stat-time-label": C.statsTime,
      "stat-visits-label": C.statsVisits,
      "stat-photos-label": C.statsPhotos
    };
    Object.keys(labels).forEach(function (id) {
      var el = $(id);
      if (el) el.textContent = labels[id];
    });

    /* ---- live timer ---- */
    var timer = $("stat-time");
    var started = Date.now();
    setInterval(function () {
      if (!timer) return;
      var secs = Math.floor((Date.now() - started) / 1000);
      var m = Math.floor(secs / 60), s = secs % 60;
      timer.textContent = m + ":" + (s < 10 ? "0" : "") + s;
    }, 1000);

    /* ---- visits counter ---- */
    var visits = parseInt(store("visits") || "0", 10) || 0;
    visits += 1;
    store("visits", visits);
    var visitsEl = $("stat-visits");
    if (visitsEl) visitsEl.textContent = visits;

    /* ---- pinned memories counter ---- */
    function updateMemories() {
      var el = $("stat-photos");
      if (!el) return;
      var wall = store("wall") || [];
      el.textContent = wall.length;
    }
    updateMemories();
    window.addEventListener("love:wall-updated", updateMemories);

    /* ---- distance counter ---- */
    var selA = $("distance-a");
    var selB = $("distance-b");
    var out = $("distance-value");
    var dot = $("distance-dot");
    var label = $("distance-label");
    if (label) label.textContent = C.statsDistance;

    if (selA && selB) {
      PLACES.forEach(function (p, i) {
        var oa = make("option", null, p.name); oa.value = String(i);
        var ob = make("option", null, p.name); ob.value = String(i);
        selA.appendChild(oa);
        selB.appendChild(ob);
      });
      selA.value = "0";
      selB.value = "9";

      function updateDistance() {
        var a = PLACES[parseInt(selA.value, 10)];
        var b = PLACES[parseInt(selB.value, 10)];
        if (!a || !b) return;
        var km = haversine(a, b);
        var miles = km * 0.621371;
        if (out) {
          out.textContent = km.toLocaleString(undefined, { maximumFractionDigits: 0 }) + " km";
          var milesEl = $("distance-miles");
          if (milesEl) milesEl.textContent = miles.toLocaleString(undefined, { maximumFractionDigits: 0 }) + " miles";
        }
        if (dot) {
          // max earth-ish distance used as a visual scale
          var pct = Math.min(100, Math.max(3, (km / 20000) * 100));
          dot.style.left = pct + "%";
        }
      }
      selA.addEventListener("change", updateDistance);
      selB.addEventListener("change", updateDistance);
      updateDistance();
    }

    /* ---- share button ---- */
    var share = $("share-button");
    if (share) {
      share.textContent = C.share;
      share.addEventListener("click", function () {
        var url = window.location.href;
        var data = {
          title: document.title,
          text: document.title + " — made for you.",
          url: url
        };
        if (navigator.share) {
          navigator.share(data).catch(function (err) {
            // The user cancelled the share sheet: don't copy behind their back.
            if (err && err.name === "AbortError") return;
            copyText(url).then(function () {
              toast(C.shared);
            }).catch(function () {
              toast(url);
            });
          });
          return;
        }
        copyText(url).then(function () {
          toast(C.shared);
        }).catch(function () {
          toast(url);
        });
      });
    }
  }

  /* -------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------- */
  function boot() {
    initGift();
    initMoments();
    initSecret();
    initWall();
    initStats();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
