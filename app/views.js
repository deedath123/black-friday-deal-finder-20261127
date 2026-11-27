// Deal Beacon — the deal detail view.
// One job: render a single deal's full page (hash route #/deal/<slug>)
// from the same deal record the list uses, plus related deals.

import { money, moneyFull, discountPct, savings, verdictFor } from "./format.js";
import { CHECKED_ON } from "./data.js";

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderDetail(deal, allDeals) {
  const pct = discountPct(deal);
  const v = verdictFor(deal);
  const related = allDeals
    .filter((d) => d.slug !== deal.slug && (d.category === deal.category || d.store === deal.store))
    .sort((a, b) => discountPct(b) - discountPct(a))
    .slice(0, 3);

  const relatedHtml = related
    .map(
      (d) =>
        '<a class="related-card" href="#/deal/' +
        d.slug +
        '"><span class="related-name">' +
        esc(d.name) +
        '</span><span class="related-price">' +
        money(d.sale) +
        ' <s>' +
        moneyFull(d.usual) +
        '</s> · ' +
        discountPct(d) +
        '% off</span></a>'
    )
    .join("");

  return (
    '<article class="detail">' +
    '<a class="back-link" href="#/">&larr; All deals</a>' +
    '<p class="detail-kicker">' +
    esc(deal.category) +
    " · " +
    esc(deal.store) +
    "</p>" +
    "<h1>" +
    esc(deal.name) +
    "</h1>" +
    '<div class="detail-grid">' +
    '<div class="detail-prices">' +
    '<p class="detail-sale">' +
    money(deal.sale) +
    "</p>" +
    '<p class="detail-usual">Usual price <s>' +
    moneyFull(deal.usual) +
    "</s></p>" +
    '<p class="detail-save">You save <strong>' +
    moneyFull(savings(deal)) +
    " (" +
    pct +
    '% off)</strong></p>' +
    '<span class="badge ' +
    v.cls +
    '">' +
    v.label +
    "</span>" +
    '<p class="verdict-text">' +
    esc(v.blurb) +
    "</p>" +
    '<a class="store-btn" href="' +
    esc(deal.url) +
    '" target="_blank" rel="noopener">View at ' +
    esc(deal.store) +
    " &rarr;</a>" +
    '<p class="detail-checked">Price checked ' +
    CHECKED_ON +
    " · reported by " +
    esc(deal.source) +
    "</p>" +
    "</div>" +
    '<div class="detail-notes"><h2>Why this made the list</h2><p>' +
    esc(deal.note) +
    "</p>" +
    "<h2>Before you buy</h2>" +
    "<p>Prices move all day on Black Friday — confirm the price at checkout before you order. " +
    "The usual price is the figure the reporting source gave for the same product at the same store.</p></div>" +
    "</div>" +
    (relatedHtml
      ? '<h2 class="related-title">More like this</h2><div class="related-list">' + relatedHtml + "</div>"
      : "") +
    "</article>"
  );
}

export function renderNotFound(slug) {
  return (
    '<article class="detail"><a class="back-link" href="#/">&larr; All deals</a>' +
    "<h1>No deal by that name</h1>" +
    "<p>We could not find a deal called <strong>" +
    esc(slug) +
    "</strong>. It may have sold out or been removed.</p></article>"
  );
}
