/**
 * Inline Media Viewers — pure DOM construction (strictly CSP-safe).
 */

export function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function createArrowSvg(direction) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2.2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", direction === "prev" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6");
  svg.appendChild(path);
  return svg;
}

function createImageCarousel({ items, mode, onOpenLightbox }) {
  const stack = el("div", "viewer-stack");
  const frameClass = mode === "document" ? "media-frame media-frame-doc" : "media-frame";
  const frame = el("div", frameClass);
  frame.tabIndex = 0;

  let index = 0;
  const total = items.length;

  const stageBtn = el("button", "stage-btn");
  stageBtn.type = "button";
  stageBtn.setAttribute("aria-label", "Enlarge image");

  const imgClass =
    mode === "slides"
      ? "stage-img stage-img-slides"
      : mode === "document"
        ? "stage-img stage-img-doc"
        : "stage-img";

  const img = el("img", imgClass);
  stageBtn.appendChild(img);
  frame.appendChild(stageBtn);

  const toolbar = el("div", "viewer-toolbar");
  const captionEl = el("p", "viewer-caption");
  const controls = el("div", "viewer-controls");
  const counterEl = el("span", "viewer-counter");

  let prevBtn = null;
  let nextBtn = null;
  if (total > 1) {
    prevBtn = el("button", "round-btn");
    prevBtn.type = "button";
    prevBtn.setAttribute("aria-label", mode === "document" ? "Previous page" : "Previous image");
    prevBtn.appendChild(createArrowSvg("prev"));

    nextBtn = el("button", "round-btn");
    nextBtn.type = "button";
    nextBtn.setAttribute("aria-label", mode === "document" ? "Next page" : "Next image");
    nextBtn.appendChild(createArrowSvg("next"));

    controls.append(prevBtn, counterEl, nextBtn);
  } else {
    controls.append(counterEl);
  }

  toolbar.append(captionEl, controls);
  frame.appendChild(toolbar);
  stack.appendChild(frame);

  const dotButtons = [];
  const thumbButtons = [];

  if (total > 1) {
    const dotRow = el("div", "dot-row");
    for (let i = 0; i < total; i += 1) {
      const dot = el("button", "dot-btn");
      dot.type = "button";
      dot.setAttribute("aria-label", `View item ${i + 1} of ${total}`);
      dot.addEventListener("click", () => goTo(i));
      dotButtons.push(dot);
      dotRow.appendChild(dot);
    }
    stack.appendChild(dotRow);

    const stripClass = mode === "slides" ? "thumb-strip thumb-strip-slides" : "thumb-strip";
    const strip = el("div", stripClass);
    for (let i = 0; i < total; i += 1) {
      const thumbBtn = el("button", "thumb-btn");
      thumbBtn.type = "button";
      thumbBtn.setAttribute("aria-label", items[i].caption || `Open item ${i + 1}`);
      const tImg = document.createElement("img");
      tImg.src = items[i].src;
      tImg.alt = items[i].alt || "";
      tImg.loading = "lazy";
      thumbBtn.appendChild(tImg);
      thumbBtn.addEventListener("click", () => goTo(i));
      thumbButtons.push(thumbBtn);
      strip.appendChild(thumbBtn);
    }
    stack.appendChild(strip);
  }

  function renderCurrent() {
    const current = items[index];
    img.src = current.src;
    img.alt = current.alt || "";
    captionEl.textContent = current.caption || "";
    const prefix = mode === "document" ? "Page " : mode === "slides" ? "Slide " : "";
    counterEl.textContent = `${prefix}${index + 1} / ${total}`;

    dotButtons.forEach((b, i) => b.classList.toggle("is-active", i === index));
    thumbButtons.forEach((b, i) => b.classList.toggle("is-active", i === index));
  }

  function goTo(nextIdx) {
    index = ((nextIdx % total) + total) % total;
    renderCurrent();
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener("click", () => goTo(index - 1));
    nextBtn.addEventListener("click", () => goTo(index + 1));

    frame.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(index - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(index + 1);
      }
    });

    let touchStartX = null;
    frame.addEventListener(
      "touchstart",
      (event) => {
        if (event.changedTouches.length === 1) {
          touchStartX = event.changedTouches[0].clientX;
        }
      },
      { passive: true },
    );
    frame.addEventListener(
      "touchend",
      (event) => {
        if (touchStartX === null || event.changedTouches.length !== 1) return;
        const dx = event.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(dx) >= 40) {
          goTo(dx < 0 ? index + 1 : index - 1);
        }
      },
      { passive: true },
    );
  }

  stageBtn.addEventListener("click", () => {
    if (onOpenLightbox) onOpenLightbox(items, index);
  });

  renderCurrent();
  return stack;
}

function createLinkCard(media) {
  const card = el("div", "resource-card");
  card.appendChild(el("span", "pill-tag", media.tag || "External Resource"));
  card.appendChild(el("h3", "", media.title));
  if (media.description) {
    card.appendChild(el("p", "", media.description));
  }
  card.appendChild(el("div", "resource-url", media.url));

  const link = el("a", "btn-primary", `${media.buttonLabel || "Open Resource"} ↗`);
  link.href = media.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  card.appendChild(link);
  return card;
}

function createUpcomingCard(media) {
  const card = el("div", "resource-card");
  card.appendChild(el("span", "pill-tag", media.badge || "To Be Followed"));
  card.appendChild(el("h3", "", media.heading || "Documentation Coming Soon"));
  if (media.note) {
    card.appendChild(el("p", "", media.note));
  }
  return card;
}

function createDriveVideoAndGallery(media, onOpenLightbox) {
  const stack = el("div", "viewer-stack");

  const driveCard = el("div", "drive-card");
  const iframe = el("iframe", "drive-iframe");
  iframe.src = media.embedUrl;
  iframe.title = media.title || "Embedded Google Drive Video";
  iframe.setAttribute("allow", "autoplay; fullscreen");
  iframe.setAttribute("allowfullscreen", "");
  driveCard.appendChild(iframe);

  const foot = el("div", "drive-card-foot");
  foot.appendChild(el("span", "pill-tag drive-tag", media.tag || "Google Drive Video"));

  const extBtn = el("a", "btn-secondary", `${media.buttonLabel || "Open in Google Drive"} ↗`);
  extBtn.href = media.viewUrl;
  extBtn.target = "_blank";
  extBtn.rel = "noopener noreferrer";
  foot.appendChild(extBtn);

  driveCard.appendChild(foot);
  stack.appendChild(driveCard);

  if (Array.isArray(media.photos) && media.photos.length > 0) {
    if (media.photosTitle) {
      stack.appendChild(el("span", "pill-tag", media.photosTitle));
    }
    stack.appendChild(
      createImageCarousel({
        items: media.photos,
        mode: "gallery",
        onOpenLightbox,
      }),
    );
  }

  return stack;
}

function createPdfViewer(media) {
  const card = el("div", "pdf-card");

  const frameWrap = el("div", "pdf-frame-wrap");
  const iframe = el("iframe", "pdf-iframe");
  iframe.src = `${media.src}#view=FitH`;
  iframe.title = media.title || "PDF document preview";
  iframe.loading = "lazy";
  frameWrap.appendChild(iframe);
  card.appendChild(frameWrap);

  const foot = el("div", "pdf-card-foot");
  const meta = el("div", "pdf-meta");
  meta.appendChild(el("span", "pill-tag pdf-tag", media.tag || "PDF Document"));
  if (media.caption) {
    meta.appendChild(el("p", "pdf-caption", media.caption));
  }
  meta.appendChild(
    el("p", "pdf-hint", "If the preview does not load on your device, open the PDF in a new tab."),
  );

  const extBtn = el("a", "btn-secondary", `${media.buttonLabel || "Open PDF"} ↗`);
  extBtn.href = media.src;
  extBtn.target = "_blank";
  extBtn.rel = "noopener noreferrer";

  foot.append(meta, extBtn);
  card.appendChild(foot);

  return card;
}

function createAppPreview(media) {
  const card = el("div", "app-preview-card");

  const topbar = el("div", "app-preview-bar");
  topbar.appendChild(el("span", "pill-tag", media.tag || "Live App Preview"));
  topbar.appendChild(
    el("span", "app-preview-url", media.url.replace(/^https?:\/\//, "").replace(/\/$/, "")),
  );
  card.appendChild(topbar);

  const frame = el("div", "app-preview-frame");
  const iframe = el("iframe", "app-preview-iframe");
  iframe.src = media.url;
  iframe.title = media.title || "Live educational app preview";
  iframe.loading = "lazy";
  iframe.setAttribute("allow", "fullscreen");
  frame.appendChild(iframe);
  card.appendChild(frame);

  const foot = el("div", "app-preview-foot");
  if (media.description) {
    foot.appendChild(el("p", "app-preview-desc", media.description));
  }
  const extBtn = el("a", "btn-primary", `${media.buttonLabel || "Open App"} ↗`);
  extBtn.href = media.url;
  extBtn.target = "_blank";
  extBtn.rel = "noopener noreferrer";
  foot.appendChild(extBtn);

  card.appendChild(foot);
  return card;
}

export function buildMediaViewer(media, onOpenLightbox) {
  if (!media || !media.type) {
    return el("div", "resource-card");
  }

  switch (media.type) {
    case "photo":
      return createImageCarousel({
        items: [
          {
            src: media.src,
            alt: media.alt,
            caption: media.caption,
          },
        ],
        mode: "photo",
        onOpenLightbox,
      });

    case "gallery":
      return createImageCarousel({
        items: media.items || [],
        mode: "gallery",
        onOpenLightbox,
      });

    case "slides":
      return createImageCarousel({
        items: media.slides || [],
        mode: "slides",
        onOpenLightbox,
      });

    case "document":
      return createImageCarousel({
        items: media.pages || [],
        mode: "document",
        onOpenLightbox,
      });

    case "pdf":
      return createPdfViewer(media);

    case "app":
      return createAppPreview(media);

    case "drive-video-gallery":
      return createDriveVideoAndGallery(media, onOpenLightbox);

    case "link":
      return createLinkCard(media);

    case "upcoming":
    default:
      return createUpcomingCard(media);
  }
}
