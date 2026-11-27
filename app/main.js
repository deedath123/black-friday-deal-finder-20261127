// Deal Beacon — the deal list: search, filters, sorting and routing.
// One job: take the deals from data.js and turn them into the page
// the shopper sees, and keep every control on the page working.

import { DEALS, CHECKED_ON } from "./data.js";
import { money, moneyFull, discountPct, savings, verdictFor } from "./format.js";
import { renderDetail, renderNotFound } from "./views.js";

const root = document.getElementById("app");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const storeSelect = document.getElementById("store");
const discountSelect = document.getElementById("discount");
const sortSelect = document.getElementById("sort");
const countLine = document.getElementById("count-line");
const filtersBar = document.getElementById("filters");

const CATEGORIES = [...new Set(DEALS.map((d) => d.category))].sort();
const STORES = [...new Set(DEALS.map((d) => d.store))].sort();

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fillSelect(select, items, allLabel) {
  for (const item of items) {
    const opt = document.createElement("option");
    opt.value = item;
    opt.textContent = item;
    select.appendChild(opt);
  }
  select.firstElementChild.textContent = allLabel;
}

fillSelect(categorySelect, CATEGORIES, "All categories");
fillSelect(storeSelect, STORES, "All stores");

function currentFilters() {
  return {
    q: searchInput.value.trim().toLowerCase(),
    category: categorySelect.value,
    store: storeSelect.value,
    minDiscount: parseInt(discountSelect.value, 10) || 0,
    sort: sortSelect.value
  };
}

function applyFilters(list, f) {
  let out = list.filter((d) => {
    if (f.category !== "all" && d.category !== f.category) return false;
    if (f.store !== "all" && d.store !== f.store) return false;
    if (discountPct(d) < f.minDiscount) return false;
    if (f.q) {
      const hay = (d.name + " " + d.category + " " + d.store).toLowerCase();
      if (!hay.includes(f.q)) return false;
    }
    return true;
  });
  if (f.sort === "discount") out.sort((a, b) => discountPct(b) - discountPct(a));
  else if (f.sort === "price-asc") out.sort((a, b) => a.sale - b.sale);
  else if (f.sort === "price-desc") out.sort((a, b) => b.sale - a.sale);
  else if (f.sort === "saving") out.sort((a, b) => savings(b) - savings(a));
  return out;
}

function dealCard(d) {
  const pct = discountPct(d);
  const v = verdictFor(d);
  return (
    '<article class="card">' +
    '<div class="card-top"><span class="card-cat">' +
    esc(d.category) +
    '</span><span class="badge ' +
    v.cls +
    '">' +
    v.label +
    "</span></div>" +
    '<h3><a href="#/deal/' +
    d.slug +
    '">' +
    esc(d.name) +
    "</a></h3>" +
    '<p class="card-store">' +
    esc(d.store) +
    "</p>" +
    '<p class="card-prices"><span class="sale">' +
    money(d.sale) +
    '</span> <s class="usual">' +
    moneyFull(d.usual) +
    '</s> <span class="pct">−' +
    pct +
    "%</span></p>" +
    '<p class="card-save">Save ' +
    moneyFull(savings(d)) +
    "</p>" +
    '<p class="card-note">' +
    esc(d.note) +
    "</p>" +
    '<p class="card-meta">Checked ' +
    CHECKED_ON +
    " · via " +
    esc(d.source) +
    "</p>" +
    '<div class="card-actions"><a class="store-btn" href="' +
    esc(d.url) +
    '" target="_blank" rel="noopener">View at ' +
    esc(d.store) +
    " &rarr;</a>" +
    '<a class="details-link" href="#/deal/' +
    d.slug +
    '">Details</a></div>' +
    "</article>"
  );
}

function renderList() {
  const f = currentFilters();
  const list = applyFilters(DEALS, f);
  const totalSave = list.reduce((s, d) => s + savings(d), 0);
  const avg = list.length ? Math.round(list.reduce((s, d) => s + discountPct(d), 0) / list.length) : 0;
  countLine.textContent =
    list.length +
    " of " +
    DEALS.length +
    " deals · average " +
    avg +
    "% off · " +
    moneyFull(totalSave) +
    " total savings if you bought them all";
  if (!list.length) {
    root.innerHTML =
      '<p class="empty">No deals match that search. Try a different word, store or discount.</p>';
    return;
  }
  root.innerHTML = '<div class="grid">' + list.map(dealCard).join("") + "</div>";
}

function route() {
  const hash = window.location.hash || "#/";
  const dealMatch = hash.match(/^#\/deal\/([\w-]+)$/);
  const catMatch = hash.match(/^#\/category\/([\w-]+)$/);
  if (dealMatch) {
    filtersBar.hidden = true;
    countLine.hidden = true;
    const deal = DEALS.find((d) => d.slug === dealMatch[1]);
    root.innerHTML = deal ? renderDetail(deal, DEALS) : renderNotFound(dealMatch[1]);
    window.scrollTo(0, 0);
    return;
  }
  filtersBar.hidden = false;
  countLine.hidden = false;
  if (catMatch) {
    const cat = CATEGORIES.find((c) => c.toLowerCase().replace(/[^a-z0-9]+/g, "-") === catMatch[1]);
    if (cat) categorySelect.value = cat;
  }
  renderList();
}

for (const el of [searchInput, categorySelect, storeSelect, discountSelect, sortSelect]) {
  el.addEventListener("input", () => {
    if (window.location.hash && window.location.hash !== "#/") {
      window.location.hash = "#/";
    } else {
      renderList();
    }
  });
}

window.addEventListener("hashchange", route);
route();
