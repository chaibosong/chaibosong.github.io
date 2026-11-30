// Keep the statistics link available if the counter image is blocked.
// Counting is handled by the image provider, restricted to the public domain.
(() => {
  const image = document.querySelector(".visitor-map-image");
  if (!image) return;
  const hideImage = () => { image.closest(".visitor-map-link").hidden = true; };
  image.addEventListener("error", hideImage, {once: true});
  if (image.complete && image.naturalWidth === 0) hideImage();
})();

(() => {
  const index = document.querySelector(".section-index");
  if (!index) return;

  const sections = Array.from(index.querySelectorAll(".section-index-link"), link => ({
    link,
    heading: document.getElementById(link.hash.slice(1))
  })).filter(section => section.heading);
  if (!sections.length) return;

  const root = document.documentElement;
  let active;
  let pending = false;
  let marker;

  function highlight() {
    pending = false;
    let current = sections[0];
    const atEnd = window.innerHeight + window.scrollY >= root.scrollHeight - 2;
    if (atEnd && root.scrollHeight > window.innerHeight) {
      current = sections[sections.length - 1];
    } else {
      for (const section of sections) {
        if (section.heading.getBoundingClientRect().top > marker) break;
        current = section;
      }
    }
    if (current === active) return;
    if (active) active.link.removeAttribute("aria-current");
    current.link.setAttribute("aria-current", "location");
    active = current;
  }

  function onScroll() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(highlight);
    }
  }

  function measure() {
    root.style.setProperty("--section-index-height", index.offsetHeight + "px");
    marker = parseFloat(getComputedStyle(root).scrollPaddingTop) + 2;
    highlight();
  }

  measure();
  window.addEventListener("scroll", onScroll, {passive: true});
  window.addEventListener("pageshow", measure);
  window.addEventListener("resize", measure);
  if ("ResizeObserver" in window) new ResizeObserver(measure).observe(index);
})();

(() => {
  const panels = Array.from(document.querySelectorAll(".publication-panel"));
  if (!panels.length) return;
  const visibleCount = 5;
  let pending = false;

  function measurePanels() {
    pending = false;
    for (const panel of panels) {
      const entries = panel.querySelectorAll(":scope > .bibliography > li");
      if (entries.length <= visibleCount) {
        panel.style.removeProperty("--publication-panel-height");
        continue;
      }
      const fifth = entries[visibleCount - 1];
      const style = getComputedStyle(panel);
      // max-height measures the content box; padding is added by the browser.
      const height = Math.ceil(fifth.getBoundingClientRect().bottom
        - panel.getBoundingClientRect().top + panel.scrollTop
        - panel.clientTop - parseFloat(style.paddingTop));
      const value = height + "px";
      if (panel.style.getPropertyValue("--publication-panel-height") !== value) {
        panel.style.setProperty("--publication-panel-height", value);
      }
    }
  }

  function scheduleMeasure() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(measurePanels);
  }

  function revealLinkedPaper() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = document.getElementById(id);
    if (target && target.closest(".publication-panel")) {
      target.scrollIntoView({block: "start", behavior: "auto"});
    }
  }

  measurePanels();
  window.addEventListener("resize", scheduleMeasure);
  window.addEventListener("pageshow", scheduleMeasure);
  window.addEventListener("hashchange", revealLinkedPaper);
  window.addEventListener("load", () => {
    measurePanels();
    revealLinkedPaper();
  }, {once: true});
  if (document.fonts) document.fonts.ready.then(() => {
    measurePanels();
    revealLinkedPaper();
  });
  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(scheduleMeasure);
    for (const panel of panels) {
      observer.observe(panel.querySelector(".bibliography"));
      Array.from(panel.querySelectorAll(":scope > .bibliography > li"))
        .slice(0, visibleCount).forEach(entry => observer.observe(entry));
    }
  }
})();
