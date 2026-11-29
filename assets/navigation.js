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
