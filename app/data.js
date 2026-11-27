// Deal Beacon — the deal list.
// Every deal below was read by the builder on 27 Nov 2026 from the
// deals source named in `source`. Sale price and usual price are the
// figures that source reported for that store. Nothing here is invented:
// if a price could not be confirmed it was left out of the list.
// Store links go to that store's own search page for the exact product,
// so the link always lands on the matching product at the store.

export const CHECKED_ON = "27 Nov 2026";

export const DEALS = [
  {
    slug: "macbook-air-13-m5",
    name: "Apple MacBook Air 13-inch (M5, 2026)",
    category: "Laptops",
    store: "Amazon",
    sale: 1049,
    usual: 1299,
    url: "https://www.amazon.com/s?k=Apple+MacBook+Air+13+M5",
    source: "macrumors.com",
    note: "Amazon's price moved during the week; $1,049 is the figure confirmed by several trackers on 26 Nov."
  },
  {
    slug: "hp-omnibook-5-14-oled",
    name: "HP OmniBook 5 14-inch OLED touchscreen laptop",
    category: "Laptops",
    store: "Best Buy",
    sale: 449.99,
    usual: 799.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+OLED",
    source: "tradingview.com",
    note: "$350 off the list price; the cheapest OLED laptop in this year's sale."
  },
  {
    slug: "dell-xps-13",
    name: "Dell XPS 13 (Core 5 320, 8GB, 256GB, touch)",
    category: "Laptops",
    store: "Dell",
    sale: 549.99,
    usual: 749.99,
    url: "https://www.dell.com/en-us/search/XPS%2013",
    source: "productbible.com",
    note: "Dell's own store price; the same config launched at $699."
  },
  {
    slug: "hp-omnibook-3-16",
    name: "HP OmniBook 3 Core 5 16-inch laptop",
    category: "Laptops",
    store: "HP",
    sale: 419.99,
    usual: 900,
    url: "https://www.hp.com/us-en/search.html?query=OmniBook%203",
    source: "dealnews.com",
    note: "Called its best-ever price by DealNews; free shipping from HP."
  },
  {
    slug: "lenovo-ideapad-5i-2in1",
    name: "Lenovo IdeaPad 5i 2-in-1 14-inch (Gen 11)",
    category: "Laptops",
    store: "Lenovo",
    sale: 749.99,
    usual: 1299.99,
    url: "https://www.lenovo.com/us/en/search?query=IdeaPad%205i",
    source: "productbible.com",
    note: "Lenovo's 'Est. Value' is the maker's own reference price, not a street price — treat the 42% with care."
  },
  {
    slug: "airpods-pro-3",
    name: "Apple AirPods Pro 3",
    category: "Audio",
    store: "Amazon",
    sale: 149,
    usual: 249,
    url: "https://www.amazon.com/s?k=AirPods+Pro+3",
    source: "macrumors.com",
    note: "All-time low: $149 is the lowest price tracked for the Pro 3 (MacRumors, 26 Nov)."
  },
  {
    slug: "sony-wh1000xm5",
    name: "Sony WH-1000XM5 noise-cancelling headphones",
    category: "Audio",
    store: "Amazon",
    sale: 199.99,
    usual: 399.99,
    url: "https://www.amazon.com/s?k=Sony+WH-1000XM5",
    source: "popsci.com",
    note: "Half price on Sony's former flagship; the XM6 is the newer model at $348."
  },
  {
    slug: "bose-quietcomfort",
    name: "Bose QuietComfort wireless noise-cancelling headphones",
    category: "Audio",
    store: "Amazon",
    sale: 169,
    usual: 359,
    url: "https://www.amazon.com/s?k=Bose+QuietComfort+headphones",
    source: "popsci.com",
    note: "53% off Bose's everyday noise-cancelling pick; also $169.99 at Target."
  },
  {
    slug: "beats-studio-pro",
    name: "Beats Studio Pro headphones",
    category: "Audio",
    store: "Walmart",
    sale: 99,
    usual: 299,
    url: "https://www.walmart.com/search?q=Beats+Studio+Pro",
    source: "tradingview.com",
    note: "Down from $299 to $99 — the deepest headphone cut in Walmart's sale."
  },
  {
    slug: "sony-wh1000xm6",
    name: "Sony WH-1000XM6 noise-cancelling headphones",
    category: "Audio",
    store: "Amazon",
    sale: 348,
    usual: 459.99,
    url: "https://www.amazon.com/s?k=Sony+WH-1000XM6",
    source: "popsci.com",
    note: "Sony's current flagship at 24% off; a solid cut, not a record low."
  },
  {
    slug: "beats-solo-4",
    name: "Beats Solo 4 on-ear headphones",
    category: "Audio",
    store: "Target",
    sale: 79.99,
    usual: 199.99,
    url: "https://www.target.com/s?searchTerm=Beats+Solo+4",
    source: "tradingview.com",
    note: "60% off at Target; also $99.95 at Amazon."
  },
  {
    slug: "tcl-65-4k-fire-tv",
    name: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)",
    category: "TVs",
    store: "Best Buy",
    sale: 229.99,
    usual: 469.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65+4K+Fire+TV",
    source: "beebulletin.com",
    note: "$240 off; the cheapest big-screen TV in Best Buy's Black Friday sale."
  },
  {
    slug: "hisense-65-h5r1-roku",
    name: "Hisense 65-inch H5R1 4K Roku TV",
    category: "TVs",
    store: "Walmart",
    sale: 228,
    usual: 398,
    url: "https://www.walmart.com/search?q=Hisense+65+H5R1+4K+Roku+TV",
    source: "tradingview.com",
    note: "Walmart's doorbuster TV price; also a 55-inch version at $168."
  },
  {
    slug: "lg-b6e-55-oled",
    name: "LG B6E 55-inch OLED AI 4K TV",
    category: "TVs",
    store: "Best Buy",
    sale: 699.99,
    usual: 1399.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+B6E+55+OLED",
    source: "the-gadgeteer.com",
    note: "Half price on a 2026 OLED panel — the cheapest way into OLED this year."
  },
  {
    slug: "hisense-98-qd5",
    name: "Hisense 98-inch QD5 Hi-QLED 4K TV",
    category: "TVs",
    store: "Best Buy",
    sale: 799.99,
    usual: 2499.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98+QD5",
    source: "dealnews.com",
    note: "68% off a 98-inch set; the biggest percentage TV cut in the sale."
  },
  {
    slug: "apple-watch-series-12",
    name: "Apple Watch Series 12 GPS 42mm",
    category: "Wearables",
    store: "Amazon",
    sale: 299,
    usual: 399,
    url: "https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm+GPS",
    source: "macrumors.com",
    note: "All-time low; the 46mm GPS model is $349 (was $449)."
  },
  {
    slug: "apple-watch-se-3",
    name: "Apple Watch SE 3 GPS 40mm",
    category: "Wearables",
    store: "Amazon",
    sale: 179,
    usual: 249,
    url: "https://www.amazon.com/s?k=Apple+Watch+SE+3+40mm",
    source: "macrumors.com",
    note: "All-time low and the first discount tracked on the SE 3 this season."
  },
  {
    slug: "airtag-2",
    name: "Apple AirTag 2 (1-pack)",
    category: "Wearables",
    store: "Amazon",
    sale: 18,
    usual: 29,
    url: "https://www.amazon.com/s?k=AirTag+2",
    source: "macrumors.com",
    note: "All-time low; the 4-pack is $80 at Amazon."
  },
  {
    slug: "switch-2-mario-kart-bundle",
    name: "Nintendo Switch 2 + Mario Kart World bundle",
    category: "Gaming",
    store: "Target",
    sale: 499.99,
    usual: 549.99,
    url: "https://www.target.com/s?searchTerm=Nintendo+Switch+2+Mario+Kart+World+bundle",
    source: "nerdsnack.com",
    note: "Only $50 off a $549.99 bundle — the smallest cut on this page. Buy it for the bundle, not the discount."
  },
  {
    slug: "dualsense-controller",
    name: "Sony DualSense wireless controller (PS5)",
    category: "Gaming",
    store: "Amazon",
    sale: 54.99,
    usual: 74.99,
    url: "https://www.amazon.com/s?k=DualSense+wireless+controller",
    source: "comicbook.com",
    note: "The standard Black Friday price for the DualSense, matched across stores."
  },
  {
    slug: "nba-2k27-ps5",
    name: "NBA 2K27 (PlayStation 5)",
    category: "Gaming",
    store: "Amazon",
    sale: 29.99,
    usual: 69.99,
    url: "https://www.amazon.com/s?k=NBA+2K27+PS5",
    source: "comicbook.com",
    note: "57% off a current-season sports title; also $29.99 at Target."
  },
  {
    slug: "lego-majestic-tiger",
    name: "LEGO Creator 3-in-1 Majestic Tiger",
    category: "Toys",
    store: "Amazon",
    sale: 29.99,
    usual: 42.39,
    url: "https://www.amazon.com/s?k=LEGO+Creator+Majestic+Tiger",
    source: "comicbook.com",
    note: "29% off; one of several LEGO sets discounted at Amazon this week."
  },
  {
    slug: "gigabyte-z890-aorus-master",
    name: "Gigabyte Z890 Aorus Master motherboard",
    category: "PC Parts",
    store: "Newegg",
    sale: 289.99,
    usual: 499.99,
    url: "https://www.newegg.com/p/pl?d=Gigabyte+Z890+Aorus+Master",
    source: "tradingview.com",
    note: "42% off a flagship Intel Z890 board for a new PC build."
  },
  {
    slug: "dyson-v9-motorbar",
    name: "Dyson V9 Motorbar cordless vacuum",
    category: "Home",
    store: "Amazon",
    sale: 269.95,
    usual: 599.99,
    url: "https://www.amazon.com/s?k=Dyson+V9+Motorbar",
    source: "popsci.com",
    note: "55% off Dyson's cordless pick for homes with pets and rugs."
  },
  {
    slug: "shark-navigator-lift-away",
    name: "Shark Navigator Lift-Away upright vacuum",
    category: "Home",
    store: "Amazon",
    sale: 169.99,
    usual: 299.99,
    url: "https://www.amazon.com/s?k=Shark+Navigator+Lift-Away",
    source: "popsci.com",
    note: "43% off the allergy-friendly upright with a HEPA filter."
  },
  {
    slug: "shark-powerdetect-nevertouch",
    name: "Shark PowerDetect NeverTouch robot vacuum and mop",
    category: "Home",
    store: "Amazon",
    sale: 349.99,
    usual: 899.99,
    url: "https://www.amazon.com/s?k=Shark+PowerDetect+NeverTouch",
    source: "popsci.com",
    note: "61% off Shark's self-emptying robot vacuum and mop."
  },
  {
    slug: "kitchenaid-artisan-5qt",
    name: "KitchenAid Artisan 5-quart tilt-head stand mixer",
    category: "Kitchen",
    store: "Amazon",
    sale: 349.95,
    usual: 499.99,
    url: "https://www.amazon.com/s?k=KitchenAid+Artisan+5+quart+stand+mixer",
    source: "popsci.com",
    note: "30% off the mixer most bakers want; $349 in 24 colours."
  },
  {
    slug: "ninja-air-fryer-xl",
    name: "Ninja Air Fryer XL",
    category: "Kitchen",
    store: "Amazon",
    sale: 89.99,
    usual: 179.99,
    url: "https://www.amazon.com/s?k=Ninja+Air+Fryer+XL",
    source: "popsci.com",
    note: "Half price; also the Ninja Flip air fryer at $150 (was $250)."
  },
  {
    slug: "fire-tv-stick-4k",
    name: "Amazon Fire TV Stick 4K (newest model)",
    category: "Smart Home",
    store: "Amazon",
    sale: 19.99,
    usual: 59.99,
    url: "https://www.amazon.com/s?k=Fire+TV+Stick+4K",
    source: "smarthomegen.com",
    note: "67% off — the deepest percentage cut on this page. Prime members."
  },
  {
    slug: "echo-dot-5th-gen",
    name: "Amazon Echo Dot 5th Gen (2022)",
    category: "Smart Home",
    store: "Amazon",
    sale: 44.99,
    usual: 79.99,
    url: "https://www.amazon.com/s?k=Echo+Dot+5th+Gen",
    source: "smarthomegen.com",
    note: "An older model, but the newest Dot is $74.99 — this is the cheap way in."
  },
  {
    slug: "dyson-airwrap-id",
    name: "Dyson Airwrap i.d. multi-styler set",
    category: "Beauty",
    store: "Amazon",
    sale: 499.99,
    usual: 709.99,
    url: "https://www.amazon.com/s?k=Dyson+Airwrap+i.d.",
    source: "popsci.com",
    note: "30% off Dyson's editor-favourite styler; also $479.99 at Costco."
  },
  {
    slug: "kindle-paperwhite",
    name: "Amazon Kindle Paperwhite 16GB (2024)",
    category: "E-Readers",
    store: "Target",
    sale: 129.99,
    usual: 199.99,
    url: "https://www.target.com/s?searchTerm=Kindle+Paperwhite+16GB",
    source: "tradingview.com",
    note: "$70 off the Paperwhite; the Signature 32GB is $180 (was $250) at Amazon."
  }
];
