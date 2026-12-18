// =========================================================================
// PEACH CREATIVE PORTFOLIO - ALL-IN-ONE CRIMSON, WHITE & GOLD SCRIPT
// Theme Palette: Red (#B8292F / #8A1B20), White (#FFFFFF / #FAF7F4), Gold (#D4A038 / #ECC978)
// =========================================================================

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // -----------------------------------------------------------------------
  // 0. สร้าง UI เสริมอัตโนมัติ (Preloader, Theme Toggle, Sound Toggle, Cursor, Canvas, Popup)
  // -----------------------------------------------------------------------
  function ensurePreloader() {
    let el = document.getElementById("peachPreloader");
    if (!el) {
      el = document.createElement("div");
      el.id = "peachPreloader";
      el.className = "peach-preloader";
      el.setAttribute("aria-label", "กำลังโหลดหน้าเว็บ");
      el.innerHTML = `
        <div class="preloader-inner">
          <div class="preloader-seal">桃</div>
          <div class="preloader-ring"></div>
          <p class="preloader-text">PEACH PORTFOLIO · กำลังเปิดแฟ้มผลงาน...</p>
        </div>
      `;
      document.body.prepend(el);
    }
    return el;
  }

  function ensureHeaderControls() {
    const nav = document.querySelector(".navbar");
    const navCta = document.querySelector(".nav-cta");

    let soundBtn = document.getElementById("soundToggleBtn");
    if (!soundBtn) {
      soundBtn = document.createElement("button");
      soundBtn.type = "button";
      soundBtn.id = "soundToggleBtn";
      soundBtn.className = "peach-icon-btn";
      soundBtn.setAttribute("aria-label", "เปิดหรือปิดเสียงเอฟเฟกต์");
      if (nav && navCta) {
        nav.insertBefore(soundBtn, navCta);
      } else if (nav) {
        nav.appendChild(soundBtn);
      } else {
        soundBtn.classList.add("is-floating-sound");
        document.body.appendChild(soundBtn);
      }
    }

    let themeBtn = document.getElementById("themeToggleBtn");
    if (!themeBtn) {
      themeBtn = document.createElement("button");
      themeBtn.type = "button";
      themeBtn.id = "themeToggleBtn";
      themeBtn.className = "peach-theme-toggle";
      themeBtn.setAttribute("aria-label", "สลับโหมดสีเข้มและโหมดสีสว่าง");

      if (nav && navCta) {
        nav.insertBefore(themeBtn, navCta);
      } else if (nav) {
        nav.appendChild(themeBtn);
      } else {
        themeBtn.classList.add("is-floating-theme");
        document.body.appendChild(themeBtn);
      }
    }

    return { themeBtn, soundBtn };
  }

  function ensureCustomCursor() {
    if (prefersReducedMotion || window.matchMedia("(pointer: coarse)").matches) {
      return null;
    }
    let dot = document.getElementById("customCursorDot");
    let ring = document.getElementById("customCursorRing");

    if (!dot || !ring) {
      dot = document.createElement("div");
      dot.id = "customCursorDot";
      dot.className = "peach-cursor-dot";

      ring = document.createElement("div");
      ring.id = "customCursorRing";
      ring.className = "peach-cursor-ring";

      document.body.appendChild(dot);
      document.body.appendChild(ring);
    }
    document.body.classList.add("has-custom-cursor");
    return { dot, ring };
  }

  function ensureAnimatedBackground() {
    let canvas = document.getElementById("animatedBgCanvas");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = "animatedBgCanvas";
      canvas.className = "peach-animated-bg";
      canvas.setAttribute("aria-hidden", "true");
      document.body.prepend(canvas);
    }
    return canvas;
  }

  function ensureWelcomePopup() {
    let modal = document.getElementById("welcomePopup");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "welcomePopup";
      modal.className = "peach-welcome-modal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-labelledby", "welcomePopupTitle");
      modal.setAttribute("aria-hidden", "true");
      modal.innerHTML = `
        <div class="welcome-card">
          <button type="button" class="welcome-close" id="welcomeCloseBtn" aria-label="ปิดหน้าต่างต้อนรับ">✕</button>
          <span class="welcome-badge">WELCOME · 欢迎光临</span>
          <h3 id="welcomePopupTitle">ยินดีต้อนรับสู่แฟ้มผลงานของ <span class="welcome-highlight">ลูกพีช (PEACH)</span></h3>
          <p>
            พื้นที่รวบรวมงานวาดภาพประกอบ งานออกแบบกราฟิก และผลงานการแข่งขันสร้างสรรค์
            ขอให้เพลิดเพลินกับการเยี่ยมชมผลงานนะคะ
          </p>
          <div class="welcome-actions">
            <button type="button" class="welcome-btn-primary" id="welcomeEnterBtn">เข้าชมผลงาน ↗</button>
            <button type="button" class="welcome-btn-secondary" id="welcomeHideTodayBtn">ไม่ต้องแสดงอีกวันนี้</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }
    return modal;
  }

  function ensureStatsStrip() {
    const aboutRight = document.querySelector(".about-right");
    if (!aboutRight || document.getElementById("peachStatsStrip")) return;

    const strip = document.createElement("div");
    strip.id = "peachStatsStrip";
    strip.className = "peach-stats-strip reveal";
    strip.innerHTML = `
      <div class="stat-box">
        <strong class="counter-num" data-target="3" data-suffix="+">0</strong>
        <span>เวทีแข่งขันและโปรเจกต์</span>
      </div>
      <div class="stat-box">
        <strong class="counter-num" data-target="4" data-suffix="">0</strong>
        <span>สายงานออกแบบหลัก</span>
      </div>
      <div class="stat-box">
        <strong class="counter-num" data-target="92" data-suffix="%">0</strong>
        <span>ความถนัดวาดภาพประกอบ</span>
      </div>
    `;

    const tagsRow = aboutRight.querySelector(".tags-row");
    if (tagsRow) {
      tagsRow.insertAdjacentElement("afterend", strip);
    } else {
      aboutRight.appendChild(strip);
    }
  }

  function ensureRandomWorkButton() {
    const filterGroup = document.querySelector(".works-filter");
    if (!filterGroup || document.getElementById("randomWorkBtn")) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "randomWorkBtn";
    btn.className = "random-work-btn";
    btn.innerHTML = "🎲 สุ่มชมผลงาน";
    filterGroup.appendChild(btn);
  }

  // -----------------------------------------------------------------------
  // 0.1 แทรก CSS ธีมสีแดง (#B8292F) - ขาว (#FFFFFF) - ทอง (#D4A038)
  // -----------------------------------------------------------------------
  function injectCrimsonThemeStyles() {
    if (document.getElementById("peachCrimsonAllStyles")) return;
    const style = document.createElement("style");
    style.id = "peachCrimsonAllStyles";
    style.textContent = `
      /* พื้นหลังเคลื่อนไหว + กลีบดอกพีช */
      .peach-animated-bg {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 15;
      }

      /* Loading Animation */
      .peach-preloader {
        position: fixed;
        inset: 0;
        background: radial-gradient(circle at 50% 40%, #B8292F 0%, #8A1B20 65%, #5C0F13 100%);
        display: grid;
        place-items: center;
        z-index: 9999;
        transition: opacity 0.55s ease, visibility 0.55s ease;
      }
      .peach-preloader.is-hidden {
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
      }
      .preloader-inner {
        position: relative;
        display: grid;
        place-items: center;
        text-align: center;
        padding: 24px;
      }
      .preloader-ring {
        width: 96px;
        height: 96px;
        border-radius: 50%;
        border: 3px solid rgba(255, 255, 255, 0.2);
        border-top-color: #ECC978;
        border-right-color: #FFFFFF;
        animation: peachCrimsonSpin 1.05s linear infinite;
      }
      .preloader-seal {
        position: absolute;
        top: 45px;
        width: 46px;
        height: 46px;
        display: grid;
        place-items: center;
        background: #FFFFFF;
        color: #B8292F;
        border: 2px solid #D4A038;
        border-radius: 6px;
        font-family: "Ma Shan Zheng", "Kanit", sans-serif;
        font-size: 28px;
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
      }
      .preloader-text {
        margin-top: 22px;
        font-family: "Prompt", sans-serif;
        font-size: 13px;
        letter-spacing: 1.5px;
        color: #ECC978;
      }
      @keyframes peachCrimsonSpin {
        to { transform: rotate(360deg); }
      }

      /* Typewriter Cursor */
      .peach-typewriter-cursor {
        display: inline-block;
        margin-left: 2px;
        color: #ECC978;
        font-weight: 700;
        animation: peachBlink 0.9s steps(1) infinite;
      }
      @keyframes peachBlink {
        50% { opacity: 0; }
      }

      /* Custom Cursor */
      body.has-custom-cursor,
      body.has-custom-cursor a,
      body.has-custom-cursor button {
        cursor: none;
      }
      .peach-cursor-dot {
        position: fixed;
        top: 0;
        left: 0;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #ECC978;
        border: 1px solid #8A1B20;
        pointer-events: none;
        transform: translate(-50%, -50%);
        z-index: 9990;
        transition: width 0.2s ease, height 0.2s ease, background-color 0.2s ease, opacity 0.2s ease;
        box-shadow: 0 0 10px rgba(212, 160, 56, 0.85);
      }
      .peach-cursor-ring {
        position: fixed;
        top: 0;
        left: 0;
        width: 34px;
        height: 34px;
        border-radius: 50%;
        border: 1.5px solid #D4A038;
        background: rgba(212, 160, 56, 0.08);
        pointer-events: none;
        transform: translate(-50%, -50%);
        z-index: 9989;
        transition: width 0.25s ease, height 0.25s ease, border-color 0.25s ease, background-color 0.25s ease, opacity 0.25s ease;
      }
      body.cursor-hover .peach-cursor-dot {
        width: 12px;
        height: 12px;
        background: #B8292F;
        border-color: #ECC978;
      }
      body.cursor-hover .peach-cursor-ring {
        width: 50px;
        height: 50px;
        border-color: #B8292F;
        background: rgba(212, 160, 56, 0.2);
      }
      body.cursor-click .peach-cursor-ring {
        width: 24px;
        height: 24px;
        background: rgba(184, 41, 47, 0.28);
      }
      body.cursor-hidden .peach-cursor-dot,
      body.cursor-hidden .peach-cursor-ring {
        opacity: 0;
      }

      /* Header Controls: Sound + Theme Toggle */
      .peach-icon-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 34px;
        height: 34px;
        border-radius: 4px;
        border: 1px solid #D4A038;
        background: rgba(138, 27, 32, 0.85);
        color: #ECC978;
        font-size: 14px;
        transition: transform 0.2s ease, background-color 0.25s ease, color 0.25s ease;
      }
      .peach-icon-btn:hover {
        transform: translateY(-2px);
        background: #D4A038;
        color: #FFFFFF;
      }
      .peach-icon-btn.is-floating-sound {
        position: fixed;
        top: 18px;
        right: 132px;
        z-index: 160;
      }

      .peach-theme-toggle {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 7px 13px;
        border-radius: 4px;
        border: 1px solid #D4A038;
        background: rgba(138, 27, 32, 0.85);
        color: #ECC978;
        font-family: "Prompt", sans-serif;
        font-size: 12px;
        font-weight: 600;
        transition: transform 0.2s ease, background-color 0.25s ease, color 0.25s ease;
      }
      .peach-theme-toggle:hover {
        transform: translateY(-2px);
        background: #D4A038;
        color: #FFFFFF;
      }
      .peach-theme-toggle.is-floating-theme {
        position: fixed;
        top: 18px;
        right: 20px;
        z-index: 160;
      }

      /* Animated Stats Strip */
      .peach-stats-strip {
        margin-top: 24px;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 14px;
      }
      .stat-box {
        background: #FFFFFF;
        border: 1px solid rgba(184, 41, 47, 0.22);
        border-bottom: 3px solid #D4A038;
        padding: 14px 12px;
        text-align: center;
        box-shadow: 0 8px 20px rgba(184, 41, 47, 0.06);
      }
      .stat-box strong {
        display: block;
        font-family: "Kanit", sans-serif;
        font-size: 26px;
        line-height: 1.15;
        color: #B8292F;
      }
      .stat-box span {
        display: block;
        margin-top: 4px;
        font-size: 11.5px;
        color: #6B3A3E;
      }

      /* Random Work Spotlight Button & Highlight */
      .random-work-btn {
        background: #D4A038;
        color: #FFFFFF;
        border: 1px solid #ECC978;
        padding: 6px 14px;
        border-radius: 999px;
        font-family: "Prompt", sans-serif;
        font-size: 12px;
        font-weight: 600;
        transition: transform 0.2s ease, background-color 0.25s ease;
      }
      .random-work-btn:hover {
        background: #FFFFFF;
        color: #B8292F;
        transform: translateY(-2px);
      }
      .work-card.is-spotlight {
        box-shadow: 0 0 0 4px #ECC978, 0 18px 42px rgba(0, 0, 0, 0.35);
        transform: translateY(-8px) scale(1.015);
      }

      /* Light Mode (โหมดสว่างพื้นขาว-แดง-ทอง) */
      body.light-mode {
        background: #FAF7F4;
        color: #2B1215;
      }
      body.light-mode .site-header {
        background: rgba(255, 255, 255, 0.96);
        border-bottom: 2px solid #D4A038;
      }
      body.light-mode .logo { color: #B8292F; }
      body.light-mode .logo .dot { color: #D4A038; }
      body.light-mode .cn-badge { background: #B8292F; color: #FFFFFF; }
      body.light-mode .nav-links a { color: #6B3A3E; }
      body.light-mode .nav-links a:hover,
      body.light-mode .nav-links a.is-current { color: #B8292F; }
      body.light-mode .nav-links a::after { background: #B8292F; }
      body.light-mode .nav-cta { background: #B8292F; color: #FFFFFF; }
      body.light-mode .nav-cta:hover { background: #D4A038; color: #FFFFFF; }
      body.light-mode .peach-theme-toggle,
      body.light-mode .peach-icon-btn {
        background: #FAF7F4;
        color: #B8292F;
        border-color: #B8292F;
      }
      body.light-mode .peach-theme-toggle:hover,
      body.light-mode .peach-icon-btn:hover {
        background: #B8292F;
        color: #FFFFFF;
      }
      body.light-mode .hero {
        background:
          radial-gradient(circle at 80% 35%, rgba(212, 160, 56, 0.22), transparent 48%),
          linear-gradient(135deg, #FFFFFF 0%, #FAF7F4 60%, #F5EBE6 100%);
      }
      body.light-mode .cinnabar-tag { background: #B8292F; color: #FFFFFF; }
      body.light-mode .en-sub { color: #B8292F; font-weight: 600; }
      body.light-mode .watermark-cn { color: rgba(184, 41, 47, 0.06); }
      body.light-mode .hero h1 { color: #2B1215; }
      body.light-mode .crimson-gold-text {
        background: linear-gradient(110deg, #B8292F 20%, #D4A038 85%);
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
      }
      body.light-mode .fullname-sub { color: #8A1B20; font-weight: 500; }
      body.light-mode .fullname-sub span { color: #D4A038; }
      body.light-mode .peach-typewriter-cursor { color: #B8292F; }
      body.light-mode .hero-description { color: #6B3A3E; }
      body.light-mode .button-crimson { background: #B8292F; color: #FFFFFF; }
      body.light-mode .button-crimson:hover { background: #D4A038; color: #FFFFFF; }
      body.light-mode .button-paper { background: #FFFFFF; color: #B8292F; border-color: #B8292F; }
      body.light-mode .button-paper:hover { background: #B8292F; color: #FFFFFF; }
      body.light-mode .character-card {
        box-shadow: 14px 14px 0px #B8292F, 0 20px 50px rgba(184, 41, 47, 0.18);
      }
      body.light-mode .gallery-section,
      body.light-mode .works-section { background: #FAF7F4; }
      body.light-mode .eyebrow-gold { color: #B8292F; }
      body.light-mode .section-title-light { color: #2B1215; }
      body.light-mode .filter-btn { color: #B8292F; border-color: #B8292F; }
      body.light-mode .filter-btn:hover,
      body.light-mode .filter-btn.active {
        background: #B8292F;
        color: #FFFFFF;
        border-color: #D4A038;
      }
      body.light-mode .work-card { box-shadow: 0 12px 28px rgba(184, 41, 47, 0.08); }

      /* Popup ต้อนรับ */
      .peach-welcome-modal {
        position: fixed;
        inset: 0;
        background: rgba(43, 18, 21, 0.78);
        backdrop-filter: blur(6px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        z-index: 400;
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        transition: opacity 0.35s ease, visibility 0.35s ease;
      }
      .peach-welcome-modal.is-open {
        opacity: 1;
        visibility: visible;
        pointer-events: auto;
      }
      .welcome-card {
        position: relative;
        width: min(460px, 100%);
        background: linear-gradient(155deg, #B8292F 0%, #8A1B20 100%);
        color: #FFFFFF;
        border: 2px solid #D4A038;
        border-radius: 8px;
        padding: 32px 28px 26px;
        box-shadow: 12px 12px 0px #FFFFFF, 0 25px 60px rgba(0, 0, 0, 0.45);
        transform: translateY(18px) scale(0.97);
        transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .peach-welcome-modal.is-open .welcome-card {
        transform: translateY(0) scale(1);
      }
      .welcome-close {
        position: absolute;
        top: 14px;
        right: 14px;
        width: 34px;
        height: 34px;
        border-radius: 50%;
        border: 1px solid #D4A038;
        background: #FFFFFF;
        color: #B8292F;
        font-size: 14px;
        font-weight: 700;
      }
      .welcome-close:hover { background: #D4A038; color: #FFFFFF; }
      .welcome-badge {
        display: inline-block;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 1.5px;
        background: #FFFFFF;
        color: #B8292F;
        border-left: 3px solid #D4A038;
        padding: 4px 10px;
        margin-bottom: 14px;
      }
      .welcome-card h3 {
        font-family: "Kanit", sans-serif;
        font-size: 24px;
        line-height: 1.3;
        margin-bottom: 10px;
      }
      .welcome-highlight { color: #ECC978; }
      .welcome-card p {
        font-size: 14px;
        color: #FFE6E8;
        line-height: 1.75;
      }
      .welcome-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin-top: 22px;
      }
      .welcome-btn-primary {
        padding: 10px 18px;
        border-radius: 4px;
        border: 1px solid #D4A038;
        background: #FFFFFF;
        color: #B8292F;
        font-family: "Prompt", sans-serif;
        font-size: 13px;
        font-weight: 600;
      }
      .welcome-btn-primary:hover { background: #D4A038; color: #FFFFFF; }
      .welcome-btn-secondary {
        padding: 10px 14px;
        border-radius: 4px;
        border: 1px solid rgba(255, 255, 255, 0.55);
        background: transparent;
        color: #FFFFFF;
        font-family: "Prompt", sans-serif;
        font-size: 12.5px;
      }
      .welcome-btn-secondary:hover {
        background: rgba(255, 255, 255, 0.15);
        border-color: #ECC978;
      }

      @media (max-width: 650px) {
        .peach-stats-strip { grid-template-columns: 1fr; }
      }
      @media (pointer: coarse) {
        .peach-cursor-dot,
        .peach-cursor-ring { display: none !important; }
        body.has-custom-cursor,
        body.has-custom-cursor a,
        body.has-custom-cursor button { cursor: auto; }
      }
    `;
    document.head.appendChild(style);
  }

  injectCrimsonThemeStyles();
  ensureStatsStrip();
  ensureRandomWorkButton();

  // -----------------------------------------------------------------------
  // ลูกเล่นที่ 5: เสียงเอฟเฟกต์เบา ๆ ด้วย Web Audio API (เปิด/ปิดได้)
  // -----------------------------------------------------------------------
  const { themeBtn: themeToggleBtn, soundBtn: soundToggleBtn } = ensureHeaderControls();
  const SOUND_STORAGE_KEY = "peach_crimson_sound_enabled";
  let soundEnabled = false;
  let audioCtx = null;

  try {
    soundEnabled = localStorage.getItem(SOUND_STORAGE_KEY) === "true";
  } catch {
    soundEnabled = false;
  }

  function updateSoundButtonUI() {
    if (!soundToggleBtn) return;
    soundToggleBtn.innerHTML = soundEnabled ? "🔊" : "🔇";
    soundToggleBtn.title = soundEnabled ? "ปิดเสียงเอฟเฟกต์" : "เปิดเสียงเอฟเฟกต์";
    soundToggleBtn.setAttribute("aria-pressed", String(soundEnabled));
  }
  updateSoundButtonUI();

  function playSoftTone(freq = 660, duration = 0.07, type = "sine", volume = 0.04) {
    if (!soundEnabled || prefersReducedMotion) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(volume, audioCtx.currentTime + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration + 0.02);
    } catch {
      // ignore audio errors
    }
  }

  if (soundToggleBtn) {
    soundToggleBtn.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      try {
        localStorage.setItem(SOUND_STORAGE_KEY, String(soundEnabled));
      } catch {
        // ignore storage errors
      }
      updateSoundButtonUI();
      if (soundEnabled) {
        playSoftTone(784, 0.09, "triangle", 0.05);
        showToast("เปิดเสียงเอฟเฟกต์คลิกแล้ว 🔊");
      } else {
        showToast("ปิดเสียงเอฟเฟกต์แล้ว 🔇");
      }
    });
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("a, button, .filter-btn, .copy-btn")) {
      playSoftTone(587.33, 0.06, "sine", 0.03);
    }
  });

  // -----------------------------------------------------------------------
  // 1. LOADING ANIMATION (หน้าจอโหลดต้อนรับ)
  // -----------------------------------------------------------------------
  const preloader = ensurePreloader();
  let welcomePopupTriggered = false;
  let openWelcomePopup = () => {};

  function hidePreloader() {
    if (!preloader) return;
    preloader.classList.add("is-hidden");
    setTimeout(() => {
      if (!welcomePopupTriggered) {
        welcomePopupTriggered = true;
        openWelcomePopup();
      }
    }, 450);
  }

  window.addEventListener("load", () => {
    setTimeout(hidePreloader, 500);
  });
  setTimeout(hidePreloader, 2200);

  // -----------------------------------------------------------------------
  // 2. DARK MODE / LIGHT MODE (สลับโหมดแดงเข้ม / โหมดขาวสว่าง)
  // -----------------------------------------------------------------------
  const THEME_STORAGE_KEY = "peach_crimson_portfolio_theme";

  function applyTheme(mode, showNotice = false) {
    const isLight = mode === "light";
    document.body.classList.toggle("light-mode", isLight);
    document.body.setAttribute("data-theme", isLight ? "light" : "dark");

    if (themeToggleBtn) {
      themeToggleBtn.innerHTML = isLight ? "🌙 โหมดแดงเข้ม" : "☀️ โหมดสว่าง";
      themeToggleBtn.setAttribute("aria-pressed", String(isLight));
    }

    try {
      localStorage.setItem(THEME_STORAGE_KEY, isLight ? "light" : "dark");
    } catch {
      // ignore storage errors
    }

    if (showNotice) {
      showToast(isLight ? "เปลี่ยนเป็นโหมดสว่าง (White & Crimson)" : "เปลี่ยนเป็นโหมดเข้ม (Crimson Red)");
    }
  }

  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "dark";
  } catch {
    savedTheme = "dark";
  }
  applyTheme(savedTheme, false);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const currentlyLight = document.body.classList.contains("light-mode");
      applyTheme(currentlyLight ? "dark" : "light", true);
    });
  }

  // -----------------------------------------------------------------------
  // 3. พื้นหลังเคลื่อนไหว + ลูกเล่นที่ 1: กลีบดอกพีชโปรยตามเมาส์ (Cursor Trail)
  // -----------------------------------------------------------------------
  const bgCanvas = ensureAnimatedBackground();
  const ctx = bgCanvas ? bgCanvas.getContext("2d") : null;
  let particles = [];
  let rays = [];
  let petals = [];
  let lastPetalTime = 0;
  let animFrameId = null;

  function resizeCanvas() {
    if (!bgCanvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    bgCanvas.width = window.innerWidth * dpr;
    bgCanvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initParticles() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const count = Math.min(50, Math.max(20, Math.floor((width * height) / 30000)));

    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2.5 + 0.9,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -(Math.random() * 0.45 + 0.15),
      alpha: Math.random() * 0.65 + 0.25,
      pulseSpeed: Math.random() * 0.025 + 0.01,
      phase: Math.random() * Math.PI * 2,
      isCrimsonSpark: Math.random() > 0.72
    }));

    rays = [
      { xRatio: 0.18, width: 95, angle: 0.28, speed: 0.00045, phase: 0.2 },
      { xRatio: 0.52, width: 130, angle: 0.32, speed: 0.00035, phase: 1.7 },
      { xRatio: 0.80, width: 85, angle: 0.25, speed: 0.0005, phase: 3.1 }
    ];
  }

  function spawnPeachPetal(x, y) {
    if (prefersReducedMotion || petals.length > 75) return;
    const colors = [
      "rgba(255, 214, 220, 0.85)", // ชมพูกลีบพีชอ่อน
      "rgba(236, 201, 120, 0.85)", // ทองอ่อน
      "rgba(255, 255, 255, 0.8)"   // ขาวนวล
    ];
    petals.push({
      x: x + (Math.random() - 0.5) * 14,
      y: y + (Math.random() - 0.5) * 14,
      size: Math.random() * 5 + 4,
      vx: (Math.random() - 0.5) * 1.4,
      vy: Math.random() * 1.2 + 0.6,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.12,
      alpha: 0.9,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }

  window.addEventListener(
    "mousemove",
    (e) => {
      const now = performance.now();
      if (now - lastPetalTime > 38) {
        lastPetalTime = now;
        spawnPeachPetal(e.clientX, e.clientY);
      }
    },
    { passive: true }
  );

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.moveTo(0, -p.size);
    ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.4, p.size * 0.8, p.size * 0.7, 0, p.size);
    ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.7, -p.size * 0.9, -p.size * 0.4, 0, -p.size);
    ctx.fill();
    ctx.restore();
  }

  function drawAnimatedBackground(time = 0) {
    if (!ctx || !bgCanvas) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const isLight = document.body.classList.contains("light-mode");

    ctx.clearRect(0, 0, width, height);

    if (!prefersReducedMotion) {
      rays.forEach((ray) => {
        const sway = Math.sin(time * ray.speed + ray.phase) * 45;
        const topX = width * ray.xRatio + sway;
        const bottomX = topX + Math.tan(ray.angle) * height;

        ctx.save();
        const grad = ctx.createLinearGradient(topX, 0, bottomX, height);
        if (isLight) {
          grad.addColorStop(0, "rgba(212, 160, 56, 0.13)");
          grad.addColorStop(0.55, "rgba(184, 41, 47, 0.04)");
          grad.addColorStop(1, "rgba(212, 160, 56, 0)");
        } else {
          grad.addColorStop(0, "rgba(236, 201, 120, 0.12)");
          grad.addColorStop(0.55, "rgba(212, 160, 56, 0.05)");
          grad.addColorStop(1, "rgba(212, 160, 56, 0)");
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(topX - ray.width * 0.4, 0);
        ctx.lineTo(topX + ray.width * 0.4, 0);
        ctx.lineTo(bottomX + ray.width * 1.15, height);
        ctx.lineTo(bottomX - ray.width * 1.15, height);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });

      particles.forEach((p) => {
        p.x += p.vx + Math.sin(time * 0.0008 + p.phase) * 0.18;
        p.y += p.vy;
        p.phase += p.pulseSpeed;

        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const twinkle = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        if (isLight) {
          ctx.fillStyle = p.isCrimsonSpark
            ? `rgba(184, 41, 47, ${twinkle * 0.55})`
            : `rgba(212, 160, 56, ${twinkle * 0.75})`;
        } else {
          ctx.fillStyle = p.isCrimsonSpark
            ? `rgba(255, 255, 255, ${twinkle * 0.7})`
            : `rgba(236, 201, 120, ${twinkle})`;
        }
        ctx.fill();
      });

      // วาดและอัปเดตกลีบดอกพีชตามเมาส์
      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.x += p.vx + Math.sin(time * 0.004 + i) * 0.45;
        p.y += p.vy;
        p.angle += p.spin;
        p.alpha -= 0.012;
        drawPetal(p);
        if (p.alpha <= 0 || p.y > height + 20) {
          petals.splice(i, 1);
        }
      }
    }

    animFrameId = requestAnimationFrame(drawAnimatedBackground);
  }

  if (bgCanvas && ctx) {
    resizeCanvas();
    initParticles();
    drawAnimatedBackground(0);
    window.addEventListener("resize", () => {
      resizeCanvas();
      initParticles();
    });
  }

  // -----------------------------------------------------------------------
  // 4. เมาส์เปลี่ยนรูปแบบ (Custom Cursor + 3D Tilt Cards)
  // -----------------------------------------------------------------------
  const cursor = ensureCustomCursor();
  let pointerNormX = 0;
  let pointerNormY = 0;

  if (cursor) {
    const { dot, ring } = cursor;
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    window.addEventListener(
      "mousemove",
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        pointerNormX = (mouseX / Math.max(window.innerWidth, 1) - 0.5) * 2;
        pointerNormY = (mouseY / Math.max(window.innerHeight, 1) - 0.5) * 2;
        document.body.classList.remove("cursor-hidden");
        dot.style.left = `${mouseX}px`;
        dot.style.top = `${mouseY}px`;
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      document.body.classList.add("cursor-hidden");
    });

    window.addEventListener("mousedown", () => {
      document.body.classList.add("cursor-click");
    });

    window.addEventListener("mouseup", () => {
      document.body.classList.remove("cursor-click");
    });

    const interactiveSelector = "a, button, .work-card, .art-slot, .skill-box-paper, .filter-btn, .copy-btn";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(interactiveSelector)) {
        document.body.classList.add("cursor-hover");
      }
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(interactiveSelector)) {
        document.body.classList.remove("cursor-hover");
      }
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      requestAnimationFrame(animateRing);
    }
    animateRing();
  }

  document.querySelectorAll("[data-tilt]").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -7;
      const rotateY = ((x - centerX) / centerX) * 7;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(800px) rotateX(0) rotateY(0) translateY(0)";
    });
  });

  // -----------------------------------------------------------------------
  // ลูกเล่นที่ 3: เอฟเฟกต์พิมพ์ดีดเปลี่ยนคำโปรย (Typewriter Effect)
  // -----------------------------------------------------------------------
  const fullnameSub = document.querySelector(".fullname-sub");
  if (fullnameSub && !prefersReducedMotion) {
    const roles = [
      "Freelance Illustrator & Graphic Designer",
      "Character Artist · 东方美学",
      "Poster · Infographic · Logo Creator"
    ];
    fullnameSub.innerHTML = `อภิชญา วงค์ขัติยะ <span>|</span> <span id="peachTypewriterText"></span><span class="peach-typewriter-cursor">|</span>`;
    const typeTarget = document.getElementById("peachTypewriterText");

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function runTypewriter() {
      if (!typeTarget) return;
      const currentPhrase = roles[roleIndex];

      if (!isDeleting) {
        charIndex++;
        typeTarget.textContent = currentPhrase.slice(0, charIndex);
        if (charIndex === currentPhrase.length) {
          isDeleting = true;
          setTimeout(runTypewriter, 1700);
          return;
        }
        setTimeout(runTypewriter, 65);
      } else {
        charIndex--;
        typeTarget.textContent = currentPhrase.slice(0, charIndex);
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(runTypewriter, 350);
          return;
        }
        setTimeout(runTypewriter, 35);
      }
    }

    setTimeout(runTypewriter, 800);
  }

  // -----------------------------------------------------------------------
  // ลูกเล่นที่ 4: พารัลแลกซ์ตามการเลื่อนและเมาส์ (Parallax Depth)
  // -----------------------------------------------------------------------
  const watermarkCn = document.querySelector(".watermark-cn");
  const inkSplash = document.querySelector(".ink-splash-circle");
  const backToTopBtn = document.getElementById("backToTopBtn");

  function updateParallax() {
    if (prefersReducedMotion) return;
    const scrollY = window.scrollY;
    if (watermarkCn) {
      watermarkCn.style.transform = `translate3d(${pointerNormX * 14}px, ${scrollY * 0.12 + pointerNormY * 10}px, 0)`;
    }
    if (inkSplash) {
      inkSplash.style.transform = `translate3d(${pointerNormX * -18}px, ${scrollY * 0.06 + pointerNormY * -14}px, 0)`;
    }
  }

  window.addEventListener("mousemove", updateParallax, { passive: true });

  // -----------------------------------------------------------------------
  // 5. SCROLL ANIMATION & ปุ่มกลับขึ้นด้านบน (#backToTopBtn)
  // -----------------------------------------------------------------------
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  const progressBar = document.getElementById("scrollProgress");
  const navLinks = document.querySelectorAll(".nav-links a");
  const sections = document.querySelectorAll("main section[id]");

  function handleScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }

    if (backToTopBtn) {
      if (scrollTop > 380) {
        backToTopBtn.classList.add("show");
      } else {
        backToTopBtn.classList.remove("show");
      }
    }

    let currentId = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      const height = sec.offsetHeight;
      if (scrollTop >= top && scrollTop < top + height) {
        currentId = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("is-current");
      if (link.getAttribute("href") === `#${currentId}`) {
        link.classList.add("is-current");
      }
    });

    updateParallax();
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    });
  }

  // -----------------------------------------------------------------------
  // ลูกเล่นที่ 2: ตัวนับสถิติแบบวิ่งตัวเลข (Animated Counter)
  // -----------------------------------------------------------------------
  const counterObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.getAttribute("data-target") || 0);
        const suffix = el.getAttribute("data-suffix") || "";

        if (prefersReducedMotion) {
          el.textContent = `${target}${suffix}`;
          obs.unobserve(el);
          return;
        }

        const duration = 1100;
        const startTime = performance.now();

        function step(now) {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const currentVal = Math.round(eased * target);
          el.textContent = `${currentVal}${suffix}`;
          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            el.textContent = `${target}${suffix}`;
          }
        }

        requestAnimationFrame(step);
        obs.unobserve(el);
      });
    },
    { threshold: 0.35 }
  );
  document.querySelectorAll(".counter-num").forEach((numEl) => counterObserver.observe(numEl));

  // -----------------------------------------------------------------------
  // 6. POPUP ต้อนรับ (Welcome Popup Modal)
  // -----------------------------------------------------------------------
  const welcomePopup = ensureWelcomePopup();
  const welcomeCloseBtn = document.getElementById("welcomeCloseBtn");
  const welcomeEnterBtn = document.getElementById("welcomeEnterBtn");
  const welcomeHideTodayBtn = document.getElementById("welcomeHideTodayBtn");
  const POPUP_HIDE_KEY = "peach_crimson_welcome_hidden_date";

  function getTodayKey() {
    const now = new Date();
    return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
  }

  function isPopupSuppressedToday() {
    try {
      return localStorage.getItem(POPUP_HIDE_KEY) === getTodayKey();
    } catch {
      return false;
    }
  }

  openWelcomePopup = function () {
    if (!welcomePopup || isPopupSuppressedToday()) return;
    welcomePopup.classList.add("is-open");
    welcomePopup.setAttribute("aria-hidden", "false");
    playSoftTone(880, 0.12, "sine", 0.04);
  };

  function closeWelcomePopup() {
    if (!welcomePopup) return;
    welcomePopup.classList.remove("is-open");
    welcomePopup.setAttribute("aria-hidden", "true");
  }

  if (welcomeCloseBtn) welcomeCloseBtn.addEventListener("click", closeWelcomePopup);
  if (welcomeEnterBtn) welcomeEnterBtn.addEventListener("click", closeWelcomePopup);
  if (welcomeHideTodayBtn) {
    welcomeHideTodayBtn.addEventListener("click", () => {
      try {
        localStorage.setItem(POPUP_HIDE_KEY, getTodayKey());
      } catch {
        // ignore storage errors
      }
      closeWelcomePopup();
      showToast("ซ่อนหน้าต่างต้อนรับสำหรับวันนี้แล้ว");
    });
  }
  if (welcomePopup) {
    welcomePopup.addEventListener("click", (e) => {
      if (e.target === welcomePopup) closeWelcomePopup();
    });
  }

  // -----------------------------------------------------------------------
  // 8. SKILL METERS, GALLERY LIGHTBOX, WORKS FILTER + ลูกเล่นที่ 6 (RANDOM WORK) & TOAST
  // -----------------------------------------------------------------------
  const meterObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const targetWidth = bar.getAttribute("data-width");
          if (targetWidth) {
            bar.style.width = targetWidth;
          }
          obs.unobserve(bar);
        }
      });
    },
    { threshold: 0.4 }
  );
  document.querySelectorAll(".meter span[data-width]").forEach((bar) => meterObserver.observe(bar));

  // Gallery Image Lightbox
  const lightbox = document.getElementById("imageLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");

  document.querySelectorAll(".art-slot img").forEach((img) => {
    img.style.cursor = "zoom-in";
    img.addEventListener("click", () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || "ภาพขยาย";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeWelcomePopup();
    }
  });

  // Works Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const workCards = Array.from(document.querySelectorAll(".work-card"));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      workCards.forEach((card) => {
        card.classList.remove("is-spotlight");
        const category = card.getAttribute("data-category");
        if (filter === "all" || filter === category) {
          card.style.display = "flex";
          requestAnimationFrame(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          });
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // ลูกเล่นที่ 6: ปุ่มสุ่มผลงานแนะนำ (Random Work Spotlight)
  const randomWorkBtn = document.getElementById("randomWorkBtn");
  let lastRandomIndex = -1;

  if (randomWorkBtn && workCards.length > 0) {
    randomWorkBtn.addEventListener("click", () => {
      // แสดงการ์ดทั้งหมดก่อนสุ่มเพื่อไม่ให้พลาดการ์ดที่ซ่อนอยู่
      const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
      if (allBtn && !allBtn.classList.contains("active")) {
        allBtn.click();
      }

      let nextIndex = Math.floor(Math.random() * workCards.length);
      if (workCards.length > 1 && nextIndex === lastRandomIndex) {
        nextIndex = (nextIndex + 1) % workCards.length;
      }
      lastRandomIndex = nextIndex;

      workCards.forEach((c) => c.classList.remove("is-spotlight"));
      const picked = workCards[nextIndex];
      picked.classList.add("is-spotlight");
      picked.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "center"
      });

      const title = picked.querySelector("h3")?.textContent?.trim() || "ผลงานแนะนำ";
      showToast(`🎲 สุ่มพบผลงาน: ${title}`);
      playSoftTone(987.77, 0.11, "triangle", 0.045);

      setTimeout(() => {
        picked.classList.remove("is-spotlight");
      }, 2800);
    });
  }

  // Copy Email Button + Toast Notification
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const toastEl = document.getElementById("toastNotice");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const email = copyEmailBtn.getAttribute("data-email");
      try {
        await navigator.clipboard.writeText(email);
        showToast(`คัดลอกอีเมล ${email} เรียบร้อยแล้ว!`);
      } catch {
        showToast(`อีเมลติดต่อ: ${email}`);
      }
    });
  }

  window.addEventListener("beforeunload", () => {
    if (animFrameId) cancelAnimationFrame(animFrameId);
  });
});