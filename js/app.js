import { PORTFOLIO_DATA } from "./data.js";
import { buildMediaViewer, el } from "./viewers.js";

const appEl = document.getElementById("app");
const navToggleBtn = document.getElementById("nav-toggle");
const primaryNav = document.getElementById("primary-nav");
const navLinks = Array.from(document.querySelectorAll(".primary-nav .nav-link"));
const bgAudio = document.getElementById("bg-music");

// Accessible Lightbox Controls
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxCounter = document.getElementById("lightbox-counter");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");

let lbItems = [];
let lbIndex = 0;
let musicErrorMessage = "";
let cleanupActiveView = null;

function createDiamondSvg() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.4");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", "M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3Z");
  svg.appendChild(path);
  return svg;
}

function createArrowSvg(direction) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2.2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", direction === "prev" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6");
  svg.appendChild(path);
  return svg;
}

function createArtDivider() {
  const wrap = el("div", "art-divider");
  wrap.setAttribute("aria-hidden", "true");
  wrap.appendChild(createDiamondSvg());
  return wrap;
}

function renderLightboxItem() {
  const item = lbItems[lbIndex];
  if (!item) return;
  lightboxImg.src = item.src;
  lightboxImg.alt = item.alt || "";
  lightboxCaption.textContent = item.caption || "";
  lightboxCounter.textContent = `${lbIndex + 1} / ${lbItems.length}`;
  const single = lbItems.length <= 1;
  lightboxPrev.hidden = single;
  lightboxNext.hidden = single;
}

function openLightbox(items, startIndex = 0) {
  if (!Array.isArray(items) || items.length === 0) return;
  lbItems = items;
  lbIndex = ((startIndex % items.length) + items.length) % items.length;
  renderLightboxItem();
  if (typeof lightbox.showModal === "function") {
    lightbox.showModal();
  }
}

function stepLightbox(delta) {
  if (lbItems.length <= 1) return;
  lbIndex = (((lbIndex + delta) % lbItems.length) + lbItems.length) % lbItems.length;
  renderLightboxItem();
}

lightboxClose.addEventListener("click", () => lightbox.close());
lightboxPrev.addEventListener("click", () => stepLightbox(-1));
lightboxNext.addEventListener("click", () => stepLightbox(1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});

lightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    stepLightbox(-1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    stepLightbox(1);
  }
});

// Mobile Navigation Toggle
function setMobileNavOpen(open) {
  primaryNav.classList.toggle("is-open", open);
  navToggleBtn.setAttribute("aria-expanded", String(open));
}

navToggleBtn.addEventListener("click", () => {
  const isOpen = navToggleBtn.getAttribute("aria-expanded") === "true";
  setMobileNavOpen(!isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMobileNavOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
    setMobileNavOpen(false);
    navToggleBtn.focus();
  }
});

// Music Toggle Sync
function syncMusicButton() {
  const btn = document.getElementById("music-toggle");
  const errEl = document.getElementById("music-error");
  if (!btn) return;
  const playing = !bgAudio.paused && !bgAudio.ended;
  btn.classList.toggle("is-playing", playing);
  btn.setAttribute("aria-pressed", String(playing));
  const label = btn.querySelector(".music-label");
  if (label) {
    label.textContent = `${playing ? "Pause" : "Play"} · ${PORTFOLIO_DATA.student.music.title}`;
  }
  if (errEl) {
    errEl.textContent = musicErrorMessage;
  }
}

bgAudio.addEventListener("play", () => {
  musicErrorMessage = "";
  syncMusicButton();
});
bgAudio.addEventListener("pause", syncMusicButton);
bgAudio.addEventListener("ended", syncMusicButton);
bgAudio.addEventListener("error", () => {
  musicErrorMessage = "Audio playback could not be loaded on this device.";
  syncMusicButton();
});

async function toggleMusic() {
  musicErrorMessage = "";
  if (bgAudio.paused || bgAudio.ended) {
    try {
      await bgAudio.play();
    } catch {
      musicErrorMessage = "Tap Play again to allow audio playback in your browser.";
    }
  } else {
    bgAudio.pause();
  }
  syncMusicButton();
}

// Clean Typographic Editorial Index Card (No Image, No Description Text)
function buildActivityCard(activity) {
  const card = el("a", "activity-card");
  card.href = `#activity/${activity.id}`;

  const meta = el("div", "activity-card-meta");
  meta.appendChild(el("span", "act-num-editorial", `Activity ${activity.number}`));
  meta.appendChild(el("span", "act-type-label", activity.mediaLabel));

  const body = el("div", "activity-card-body");
  body.appendChild(el("h3", "", activity.title));
  if (activity.subtitle) {
    body.appendChild(el("p", "activity-card-sub", activity.subtitle));
  }

  const foot = el("div", "activity-card-foot");
  foot.appendChild(el("span", "activity-card-cta", "Open Activity →"));
  foot.appendChild(el("span", "act-page-num", `p. ${activity.pageNumber}`));

  card.append(meta, body, foot);
  return card;
}

function buildSectionBanner(kicker, title, lead) {
  const banner = el("section", "section-header-banner");
  banner.appendChild(el("span", "section-kicker", kicker));
  banner.appendChild(el("h1", "section-title", title));
  if (lead) {
    banner.appendChild(el("p", "section-lead", lead));
  }
  return banner;
}

// Page Views
function renderHome() {
  const stack = el("div", "page-stack");
  const { student, toc, activities } = PORTFOLIO_DATA;

  // 1. Full-Fill Faded Portrait Split Hero
  const hero = el("section", "hero-sheet");

  const mediaPane = el("div", "hero-media-pane");
  const fillImg = document.createElement("img");
  fillImg.className = "hero-fill-img";
  fillImg.src = student.profileImage;
  fillImg.alt = `Portrait of ${student.fullName}`;
  mediaPane.appendChild(fillImg);

  const contentPane = el("div", "hero-content-pane");
  contentPane.appendChild(el("span", "hero-kicker", `${student.courseSection} · TTL 1`));

  const headlineWrap = el("div", "hero-headline-wrap");
  headlineWrap.appendChild(el("h1", "hero-greeting", student.heroGreeting));
  contentPane.appendChild(headlineWrap);

  const flourish = el("div", "hero-flourish");
  flourish.setAttribute("aria-hidden", "true");
  flourish.appendChild(createDiamondSvg());
  contentPane.appendChild(flourish);

  contentPane.appendChild(el("p", "hero-intro", student.shortIntro));

  const actions = el("div", "hero-actions");
  const cta = el("a", "btn-primary", "Explore Activities →");
  cta.href = "#activities";

  const musicBtn = el("button", "music-toggle");
  musicBtn.type = "button";
  musicBtn.id = "music-toggle";
  musicBtn.setAttribute("aria-pressed", "false");

  const eq = el("span", "eq-bars");
  eq.setAttribute("aria-hidden", "true");
  eq.append(el("span"), el("span"), el("span"));

  const musicLabel = el("span", "music-label", `Play · ${student.music.title}`);
  musicBtn.append(eq, musicLabel);
  musicBtn.addEventListener("click", toggleMusic);

  actions.append(cta, musicBtn);
  contentPane.appendChild(actions);

  const musicErr = el("p", "music-error");
  musicErr.id = "music-error";
  musicErr.setAttribute("role", "status");
  musicErr.setAttribute("aria-live", "polite");
  contentPane.appendChild(musicErr);

  hero.append(mediaPane, contentPane);
  stack.appendChild(hero);

  stack.appendChild(createArtDivider());

  // 2. Table of Content Spread
  const tocSheet = el("section", "editorial-sheet toc-spread");
  const tocIntro = el("div");
  tocIntro.appendChild(el("span", "pill-tag", "Portfolio Index"));
  tocIntro.appendChild(el("h2", "toc-heading", "Table of Content"));
  tocIntro.appendChild(
    el(
      "p",
      "toc-copy",
      "Navigate through the Technology for Teaching and Learning 1 course overview, 13 documented activities, personal reflections, and visual archive.",
    ),
  );

  const tocGrid = el("div", "toc-grid");
  toc.forEach((item) => {
    const tile = el("a", item.featured ? "toc-tile is-featured" : "toc-tile");
    tile.href = item.route;
    tile.appendChild(el("span", "toc-num", item.num));
    tile.appendChild(el("h3", "toc-title", item.title));
    tile.appendChild(el("p", "toc-desc", item.desc));
    tocGrid.appendChild(tile);
  });

  tocSheet.append(tocIntro, tocGrid);
  stack.appendChild(tocSheet);

  stack.appendChild(createArtDivider());

  // 3. Featured Activities (Open Editorial Band — breaks card-in-a-card feel)
  const featuredBand = el("section", "editorial-band");
  const bar = el("div", "section-bar");
  const barLeft = el("div");
  barLeft.appendChild(el("span", "pill-tag", "Highlights"));
  barLeft.appendChild(el("h2", "section-bar-title", "Featured Activities"));
  const viewAllBtn = el("a", "btn-secondary", `View all ${activities.length} activities →`);
  viewAllBtn.href = "#activities";
  bar.append(barLeft, viewAllBtn);

  const featuredGrid = el("div", "activities-grid");
  activities.slice(0, 3).forEach((act) => featuredGrid.appendChild(buildActivityCard(act)));

  featuredBand.append(bar, featuredGrid);
  stack.appendChild(featuredBand);

  return stack;
}

function renderSubject() {
  const stack = el("div", "page-stack");
  const { course, activities } = PORTFOLIO_DATA;

  stack.appendChild(
    buildSectionBanner(
      "Section 01",
      course.tabTitle,
      "Foundational ICT principles, hands-on outputs, and ethical classroom integration.",
    ),
  );

  const sheet = el("section", "editorial-sheet course-spread");
  const leftCard = el("div", "course-card");
  const leftTop = el("div");
  leftTop.appendChild(el("span", "pill-tag", "Course Details"));
  leftTop.appendChild(el("h2", "", course.title));

  const paras = el("div", "detail-paragraphs");
  course.paragraphs.forEach((pText) => paras.appendChild(el("p", "", pText)));
  leftTop.appendChild(paras);

  const metaList = el("ul", "course-meta-list");
  course.meta.forEach((row) => {
    const li = el("li", "course-meta-item");
    const icon = el("img", "course-meta-icon");
    icon.src = row.icon;
    icon.alt = row.alt;
    li.append(icon, el("span", "", row.text));
    metaList.appendChild(li);
  });

  leftCard.append(leftTop, metaList);

  const rightCard = el("div", "course-summary-card");
  const rightTop = el("div");
  rightTop.appendChild(el("div", "summary-stat", `${activities.length} Entries`));
  rightTop.appendChild(el("h3", "", "Coursework"));
  rightTop.appendChild(
    el(
      "p",
      "",
      "Documented surveys, AI-assisted lesson plans, slide decks, interactive apps, oral recitations, group collaborations, and an advocacy video campaign.",
    ),
  );
  const cta = el("a", "btn-secondary", "Explore Activities →");
  cta.href = "#activities";
  rightCard.append(rightTop, cta);

  sheet.append(leftCard, rightCard);
  stack.appendChild(sheet);
  return stack;
}

function renderActivities() {
  const stack = el("div", "page-stack");
  const { activities } = PORTFOLIO_DATA;

  stack.appendChild(
    buildSectionBanner(
      "Section 02",
      "Activities",
      `All ${activities.length} learning outputs, classroom experiences, and reflections compiled throughout TTL 1.`,
    ),
  );

  const band = el("section", "editorial-band");
  const grid = el("div", "activities-grid");
  activities.forEach((act) => grid.appendChild(buildActivityCard(act)));
  band.appendChild(grid);
  stack.appendChild(band);

  return stack;
}

function renderActivityDetail(id) {
  const { activities } = PORTFOLIO_DATA;
  const idx = activities.findIndex((a) => a.id === id);
  if (idx === -1) {
    return renderActivities();
  }

  const activity = activities[idx];
  const prevAct = idx > 0 ? activities[idx - 1] : null;
  const nextAct = idx < activities.length - 1 ? activities[idx + 1] : null;

  const stack = el("div", "page-stack");

  const topbar = el("div", "detail-topbar");
  const backLink = el("a", "back-link", "← Back to Activities");
  backLink.href = "#activities";
  topbar.append(backLink, el("span", "pill-tag", `Page ${activity.pageNumber} of ${activities.length}`));
  stack.appendChild(topbar);

  const sheet = el("section", "editorial-sheet");
  const grid = el("div", "detail-grid");

  const mediaCol = el("div", "detail-media-col");
  mediaCol.appendChild(buildMediaViewer(activity.media, openLightbox));

  const copyCol = el("div", "detail-copy-col");
  copyCol.appendChild(el("span", "act-num-pill", `Activity ${activity.number}`));
  copyCol.appendChild(el("h1", "detail-title", activity.title));
  if (activity.subtitle) {
    copyCol.appendChild(el("p", "detail-subtitle", activity.subtitle));
  }

  const totalChars = activity.paragraphs.reduce((sum, p) => sum + p.length, 0);
  const needsCollapse = totalChars > 260;

  const reflectionWrap = el(
    "div",
    needsCollapse ? "detail-reflection-wrap is-collapsible is-collapsed" : "detail-reflection-wrap",
  );
  const paragraphsWrap = el("div", "detail-paragraphs");
  activity.paragraphs.forEach((text) => paragraphsWrap.appendChild(el("p", "", text)));
  reflectionWrap.appendChild(paragraphsWrap);

  if (needsCollapse) {
    const toggleBtn = el("button", "read-more-btn", "Read full reflection ↓");
    toggleBtn.type = "button";
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.addEventListener("click", () => {
      const collapsed = reflectionWrap.classList.toggle("is-collapsed");
      toggleBtn.setAttribute("aria-expanded", String(!collapsed));
      toggleBtn.textContent = collapsed ? "Read full reflection ↓" : "Show less ↑";
    });
    reflectionWrap.appendChild(toggleBtn);
  }

  copyCol.appendChild(reflectionWrap);

  grid.append(mediaCol, copyCol);
  sheet.appendChild(grid);

  const pager = el("nav", "detail-pager");
  pager.setAttribute("aria-label", "Activity navigation");
  if (prevAct) {
    const prevLink = el("a", "pager-btn", `← Activity ${prevAct.number}: ${prevAct.title}`);
    prevLink.href = `#activity/${prevAct.id}`;
    pager.appendChild(prevLink);
  } else {
    pager.appendChild(el("span"));
  }
  if (nextAct) {
    const nextLink = el("a", "pager-btn", `Activity ${nextAct.number}: ${nextAct.title} →`);
    nextLink.href = `#activity/${nextAct.id}`;
    pager.appendChild(nextLink);
  }
  sheet.appendChild(pager);

  stack.appendChild(sheet);
  return stack;
}

function renderReflection() {
  const stack = el("div", "page-stack");
  const { reflection } = PORTFOLIO_DATA;

  stack.appendChild(
    buildSectionBanner(
      "Section 03",
      "Reflection",
      "Synthesizing growth, technology literacy, and readiness as a future Home Economics educator.",
    ),
  );

  const sheet = el("section", "editorial-sheet");
  sheet.appendChild(el("span", "pill-tag", reflection.pill));
  sheet.appendChild(el("h2", "toc-heading", reflection.title));

  const body = el("div", "reflection-body");
  reflection.paragraphs.forEach((pText) => body.appendChild(el("p", "", pText)));
  sheet.appendChild(body);

  const signoff = el("div", "reflection-signoff");
  const signLeft = el("div");
  signLeft.appendChild(el("p", "signoff-name", reflection.signOffName));
  signLeft.appendChild(el("p", "signoff-meta", reflection.signOffMeta));

  const actions = el("div", "action-row");
  const actBtn = el("a", "btn-primary", "Explore Activities →");
  actBtn.href = "#activities";
  const aboutBtn = el("a", "btn-secondary", "About the Author");
  aboutBtn.href = "#about";
  actions.append(actBtn, aboutBtn);

  signoff.append(signLeft, actions);
  sheet.appendChild(signoff);

  stack.appendChild(sheet);
  return stack;
}

function renderAbout() {
  const stack = el("div", "page-stack");
  const { student, about } = PORTFOLIO_DATA;

  stack.appendChild(
    buildSectionBanner(
      "Section 04",
      "About the Author",
      `${student.fullName} · ${student.courseSection} · ${student.university}`,
    ),
  );

  const profileSheet = el("section", "editorial-sheet about-profile-grid");
  const frame = el("div", "about-portrait-frame");
  const portrait = document.createElement("img");
  portrait.src = student.profileImage;
  portrait.alt = `Portrait of ${student.fullName}`;
  frame.appendChild(portrait);

  const copy = el("div", "about-copy");
  copy.appendChild(el("span", "pill-tag", about.ribbon));
  copy.appendChild(el("h2", "about-name", student.fullName));
  copy.appendChild(el("p", "detail-subtitle", `${student.courseSection} · ${student.university}`));
  about.paragraphs.forEach((pText) => copy.appendChild(el("p", "", pText)));

  const ctaWrap = el("div", "action-row");
  const btn = el("a", "btn-primary", "View Activities →");
  btn.href = "#activities";
  ctaWrap.appendChild(btn);
  copy.appendChild(ctaWrap);

  profileSheet.append(frame, copy);
  stack.appendChild(profileSheet);

  if (Array.isArray(about.snapshots) && about.snapshots.length > 0) {
    stack.appendChild(createArtDivider());

    const snapSheet = el("section", "editorial-sheet");
    const snapHeader = el("div", "snapshots-header");
    const snapLeft = el("div");
    snapLeft.appendChild(el("span", "pill-tag", `All ${about.snapshots.length} Photos`));
    snapLeft.appendChild(el("h2", "", about.snapshotsTitle));
    snapHeader.append(snapLeft, el("p", "snapshots-sub", about.snapshotsSubtitle));

    const shell = el("div", "coverflow-shell");
    const stage = el("div", "coverflow-stage");
    stage.setAttribute("role", "region");
    stage.setAttribute("aria-label", "Cascading classroom snapshots gallery");

    const items = about.snapshots;
    const total = items.length;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = 0;
    let isPlaying = !reduceMotion;
    let isPausedByHover = false;
    let timerId = null;

    const prevArrow = el("button", "cf-arrow cf-prev");
    prevArrow.type = "button";
    prevArrow.setAttribute("aria-label", "Previous snapshot");
    prevArrow.appendChild(createArrowSvg("prev"));

    const nextArrow = el("button", "cf-arrow cf-next");
    nextArrow.type = "button";
    nextArrow.setAttribute("aria-label", "Next snapshot");
    nextArrow.appendChild(createArrowSvg("next"));

    const cardButtons = items.map((snap, idx) => {
      const cardBtn = el("button", "cf-card cf-pos-hidden");
      cardBtn.type = "button";
      cardBtn.setAttribute("aria-label", `${snap.caption} (${idx + 1} of ${total})`);

      const cImg = document.createElement("img");
      cImg.src = snap.src;
      cImg.alt = snap.alt;
      cImg.loading = "lazy";

      const cap = el("span", "cf-caption", snap.caption);
      cardBtn.append(cImg, cap);

      cardBtn.addEventListener("click", () => {
        if (idx === current) {
          openLightbox(items, current);
        } else {
          showSlide(idx);
          startTimer();
        }
      });

      stage.appendChild(cardBtn);
      return cardBtn;
    });

    stage.append(prevArrow, nextArrow);
    shell.appendChild(stage);

    const progressTrack = el("div", "cf-progress-track");
    const progressFill = el("div", "cf-progress-fill");
    progressTrack.appendChild(progressFill);
    shell.appendChild(progressTrack);

    const controlsBar = el("div", "cf-controls-bar");
    const metaLeft = el("div", "cf-meta-left");
    const tagEl = el("span", "cf-tag");
    const counterEl = el("span", "cf-counter");
    metaLeft.append(tagEl, counterEl);

    const dotRow = el("div", "cf-dots");
    const dotButtons = items.map((snap, idx) => {
      const dot = el("button", "cf-dot");
      dot.type = "button";
      dot.setAttribute("aria-label", `Go to photo ${idx + 1}: ${snap.caption}`);
      dot.addEventListener("click", () => {
        showSlide(idx);
        startTimer();
      });
      dotRow.appendChild(dot);
      return dot;
    });

    const playBtn = el("button", "cf-play-btn");
    playBtn.type = "button";

    controlsBar.append(metaLeft, dotRow, playBtn);
    shell.appendChild(controlsBar);

    function restartProgressBar() {
      progressFill.classList.remove("is-running");
      void progressFill.offsetWidth;
      if (isPlaying && !isPausedByHover) {
        progressFill.classList.add("is-running");
      }
    }

    function syncPlayButton() {
      playBtn.textContent = isPlaying ? "Pause Slideshow" : "Auto-Play";
      playBtn.setAttribute("aria-pressed", String(isPlaying));
    }

    function posClassForDiff(diff) {
      if (diff === 0) return "cf-pos-0";
      if (diff === -1) return "cf-pos-l1";
      if (diff === 1) return "cf-pos-r1";
      if (diff === -2) return "cf-pos-l2";
      if (diff === 2) return "cf-pos-r2";
      if (diff === -3) return "cf-pos-l3";
      if (diff === 3) return "cf-pos-r3";
      return "cf-pos-hidden";
    }

    const posClasses = [
      "cf-pos-0",
      "cf-pos-l1",
      "cf-pos-r1",
      "cf-pos-l2",
      "cf-pos-r2",
      "cf-pos-l3",
      "cf-pos-r3",
      "cf-pos-hidden",
    ];

    function showSlide(nextIdx) {
      current = ((nextIdx % total) + total) % total;
      const activeSnap = items[current];
      tagEl.textContent = activeSnap.tag || "Snapshot";
      counterEl.textContent = `${String(current + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

      cardButtons.forEach((btn, idx) => {
        let diff = idx - current;
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;

        btn.classList.remove(...posClasses);
        btn.classList.add(posClassForDiff(diff));
        btn.tabIndex = Math.abs(diff) <= 3 ? 0 : -1;
        btn.setAttribute("aria-hidden", String(Math.abs(diff) > 3));
      });

      dotButtons.forEach((dot, idx) => dot.classList.toggle("is-active", idx === current));
      restartProgressBar();
    }

    function stopTimer() {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
    }

    function startTimer() {
      stopTimer();
      if (!isPlaying || isPausedByHover) return;
      timerId = window.setInterval(() => {
        showSlide(current + 1);
      }, 3500);
    }

    prevArrow.addEventListener("click", () => {
      showSlide(current - 1);
      startTimer();
    });
    nextArrow.addEventListener("click", () => {
      showSlide(current + 1);
      startTimer();
    });

    playBtn.addEventListener("click", () => {
      isPlaying = !isPlaying;
      syncPlayButton();
      if (isPlaying) {
        startTimer();
      } else {
        stopTimer();
      }
      restartProgressBar();
    });

    stage.addEventListener("mouseenter", () => {
      isPausedByHover = true;
      stopTimer();
      restartProgressBar();
    });
    stage.addEventListener("mouseleave", () => {
      isPausedByHover = false;
      startTimer();
      restartProgressBar();
    });

    let touchStartX = null;
    stage.addEventListener(
      "touchstart",
      (event) => {
        if (event.changedTouches.length === 1) {
          touchStartX = event.changedTouches[0].clientX;
        }
      },
      { passive: true },
    );
    stage.addEventListener(
      "touchend",
      (event) => {
        if (touchStartX === null || event.changedTouches.length !== 1) return;
        const dx = event.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(dx) >= 40) {
          showSlide(dx < 0 ? current + 1 : current - 1);
          startTimer();
        }
      },
      { passive: true },
    );

    syncPlayButton();
    showSlide(0);
    startTimer();

    cleanupActiveView = () => {
      stopTimer();
    };

    snapSheet.append(snapHeader, shell);
    stack.appendChild(snapSheet);
  }

  return stack;
}

// Hash Router
function parseRoute() {
  const raw = window.location.hash.replace(/^#/, "").trim();
  if (!raw || raw === "home") return { name: "home" };
  if (raw === "subject") return { name: "subject" };
  if (raw === "activities") return { name: "activities" };
  if (raw === "reflection") return { name: "reflection" };
  if (raw === "about") return { name: "about" };
  if (raw.startsWith("activity/")) {
    return { name: "activity", id: raw.slice("activity/".length) };
  }
  return { name: "home" };
}

function updateActiveNav(routeName) {
  const activeTab = routeName === "activity" ? "activities" : routeName;
  navLinks.forEach((link) => {
    const match = link.dataset.route === activeTab;
    link.classList.toggle("is-active", match);
    if (match) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function renderRoute() {
  if (typeof cleanupActiveView === "function") {
    cleanupActiveView();
    cleanupActiveView = null;
  }

  const route = parseRoute();
  updateActiveNav(route.name);

  let view;
  switch (route.name) {
    case "subject":
      view = renderSubject();
      document.title = `About the Course · ${PORTFOLIO_DATA.student.fullName}`;
      break;
    case "activities":
      view = renderActivities();
      document.title = `Activities · ${PORTFOLIO_DATA.student.fullName}`;
      break;
    case "activity":
      view = renderActivityDetail(route.id);
      document.title = `Activity · ${PORTFOLIO_DATA.student.fullName}`;
      break;
    case "reflection":
      view = renderReflection();
      document.title = `Reflection · ${PORTFOLIO_DATA.student.fullName}`;
      break;
    case "about":
      view = renderAbout();
      document.title = `About the Author · ${PORTFOLIO_DATA.student.fullName}`;
      break;
    case "home":
    default:
      view = renderHome();
      document.title = `${PORTFOLIO_DATA.student.fullName} · TTL 1 E-Portfolio`;
      break;
  }

  appEl.replaceChildren(view);
  syncMusicButton();
  window.scrollTo({ top: 0, behavior: "instant" });
}

window.addEventListener("hashchange", renderRoute);
renderRoute();
