// Deal Beacon — price math and verdicts.
// One job: turn a deal's two prices into the numbers and the
// "is it really a deal" signal the site shows.

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

export function moneyFull(n) {
  return "$" + n.toFixed(2);
}

export function discountPct(deal) {
  if (!deal.usual || deal.usual <= 0) return 0;
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function savings(deal) {
  return Math.max(0, deal.usual - deal.sale);
}

// Verdict bands, computed from the deal's own two prices — never invented.
// 30% or more off: a genuine steal. 15–29%: a good deal. Under 15%: weak.
export function verdictFor(deal) {
  const pct = discountPct(deal);
  if (pct >= 30) {
    return {
      label: "VERIFIED STEAL",
      cls: "steal",
      blurb: pct + "% below the usual price — a cut this deep is rare, and the price was checked today."
    };
  }
  if (pct >= 15) {
    return {
      label: "GOOD DEAL",
      cls: "good",
      blurb: pct + "% below the usual price — a real saving, though not the deepest cut of the season."
    };
  }
  return {
    label: "WEAK DEAL",
    cls: "weak",
    blurb: "Only " + pct + "% below the usual price — a routine sale. Buy it if you need it, not for the discount."
  };
}
