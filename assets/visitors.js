// Live public aggregates; only the provider image records a homepage visit.
(() => {
  const root = document.querySelector("[data-visitor-api]");
  if (!root) return;
  const time = root.querySelector("time");
  const status = root.querySelector("[data-visitor-status]");
  let updatedAt = Date.parse(time.getAttribute("datetime")) || 0;
  let pending = false;
  let lastAttempt = 0;
  let hasLiveData = false;
  const number = new Intl.NumberFormat("en");
  const dateFormat = new Intl.DateTimeFormat("en", {
    month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
    second: "2-digit", hourCycle: "h23", timeZoneName: "short"
  });

  function render(data) {
    const date = Date.parse(data.updated_at);
    const keys = ["visitors", "pageviews", "countries"];
    if (!Number.isFinite(date) || !Array.isArray(data.countries) ||
        !data.totals || !keys.every(key => Number.isSafeInteger(data.totals[key]) && data.totals[key] >= 0) ||
        !data.countries.every(country => /^[A-Z]{2}$/.test(country.code) && Number.isSafeInteger(country.visitors) && country.visitors >= 0)) {
      throw new Error("Invalid visitor statistics");
    }
    if (date < updatedAt) return false;
    const countries = new Map(data.countries.map(country => [country.code, country]));
    for (const shape of root.querySelectorAll("[data-country]")) {
      const count = countries.get(shape.dataset.country)?.visitors || 0;
      shape.classList.toggle("is-visited", count > 0);
      shape.querySelector("title").textContent = shape.dataset.name + (count > 0 ? ` · ${number.format(count)} visitor${count === 1 ? "" : "s"}` : "");
    }
    const legend = root.querySelector(".visitor-map-legend");
    const items = [...countries.values()].filter(country => country.visitors > 0)
      .sort((a, b) => String(a.name).localeCompare(String(b.name)))
      .map(country => {
        const item = document.createElement("span");
        item.className = "visitor-legend-item";
        const swatch = document.createElement("i");
        swatch.setAttribute("aria-hidden", "true");
        const shape = root.querySelector(`[data-country="${country.code}"]`);
        swatch.style.backgroundColor = shape?.dataset.color || "#8c88a8";
        item.append(swatch, document.createTextNode(String(country.name || country.code)));
        return item;
      });
    legend.replaceChildren(...items);
    const labels = {
      visitors: data.totals.visitors === 1 ? "visitor" : "visitors",
      pageviews: data.totals.pageviews === 1 ? "view" : "views",
      countries: data.totals.countries === 1 ? "country" : "countries"
    };
    for (const key of keys) {
      root.querySelector(`[data-visitor-total="${key}"]`).textContent = number.format(data.totals[key]);
      root.querySelector(`[data-visitor-label="${key}"]`).textContent = labels[key];
    }
    time.setAttribute("datetime", data.updated_at);
    time.textContent = dateFormat.format(new Date(date));
    updatedAt = date;
    return true;
  }

  async function read(url) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(url, { cache: "no-store", credentials: "omit", signal: controller.signal });
      if (!response.ok) throw new Error("Visitor statistics unavailable");
      return await response.json();
    } finally {
      clearTimeout(timeout);
    }
  }

  async function refresh() {
    if (pending || document.hidden || Date.now() - lastAttempt < 1500) return;
    pending = true;
    lastAttempt = Date.now();
    try {
      const endpoint = new URL(root.dataset.visitorApi);
      endpoint.searchParams.set("_", String(Date.now()));
      if (render(await read(endpoint.href))) {
        hasLiveData = true;
        status.textContent = "Updated";
        root.dataset.visitorState = "live";
      }
    } catch {
      // A failed refresh never replaces a valid map with zeroes or a fake date.
      if (!hasLiveData) {
        try { render(await read(root.dataset.visitorSnapshot)); } catch { /* Keep the inline snapshot. */ }
      }
      status.textContent = "Last available update";
      root.dataset.visitorState = "saved";
    } finally {
      pending = false;
    }
  }

  // Let the one counting image finish before reading totals for this page load.
  const beacon = root.querySelector(".visitor-counter-beacon");
  if (!beacon || beacon.complete) {
    refresh();
  } else {
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      refresh();
    };
    beacon.addEventListener("load", start, { once: true });
    beacon.addEventListener("error", start, { once: true });
    setTimeout(start, 2500);
  }
  setInterval(refresh, 30000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) refresh(); });
  window.addEventListener("focus", refresh);
  window.addEventListener("online", refresh);
})();
