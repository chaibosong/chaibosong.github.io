// Display the same dated country snapshot locally and on the public site.
// Only the single provider image records visits; this JSON fetch is read-only.
(() => {
  const root = document.querySelector("[data-visitor-snapshot]");
  if (!root) return;
  let updatedAt = Date.parse(root.querySelector("time").dateTime);
  const number = new Intl.NumberFormat("en");

  function render(data) {
    const date = Date.parse(data.updated_at);
    if (!Number.isFinite(date) || date < updatedAt || !Array.isArray(data.countries)) return;
    const totals = data.totals;
    if (!totals || !["visitors", "pageviews", "countries"].every(key => Number.isInteger(totals[key]) && totals[key] >= 0)) return;
    const countries = new Map(data.countries.map(country => [country.code, country]));
    for (const shape of root.querySelectorAll("[data-country]")) {
      const country = countries.get(shape.dataset.country);
      const count = country && Number.isInteger(country.visitors) ? country.visitors : 0;
      shape.classList.toggle("is-visited", count > 0);
      shape.querySelector("title").textContent = shape.dataset.name + (count > 0 ? ` · ${number.format(count)} visitor${count === 1 ? "" : "s"}` : "");
    }
    const labels = {
      visitors: totals.visitors === 1 ? "visitor" : "visitors",
      pageviews: totals.pageviews === 1 ? "view" : "views",
      countries: totals.countries === 1 ? "country" : "countries"
    };
    for (const key of Object.keys(labels)) {
      root.querySelector(`[data-visitor-total="${key}"]`).textContent = number.format(totals[key]);
      root.querySelector(`[data-visitor-label="${key}"]`).textContent = labels[key];
    }
    const time = root.querySelector("time");
    time.dateTime = data.updated_at;
    time.textContent = new Intl.DateTimeFormat("en", {month: "short", day: "numeric", year: "numeric"}).format(new Date(date));
    updatedAt = date;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  fetch(root.dataset.visitorSnapshot, {cache: "no-cache", credentials: "omit", signal: controller.signal})
    .then(response => { if (!response.ok) throw new Error("Snapshot unavailable"); return response.json(); })
    .then(render)
    .catch(() => { /* The inline map and its timestamp remain available offline. */ })
    .finally(() => clearTimeout(timeout));
})();
