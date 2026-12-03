/* Replaces {{tokens}} (e.g. {{phone}}) with the values from js/config.js */
const fill = (h) => h.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in SITE ? SITE[k] : m));
(function fillStatic() {
  document.querySelectorAll("[href*='{{']").forEach((a) => a.setAttribute("href", fill(a.getAttribute("href"))));
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) if (n.nodeValue.includes("{{")) n.nodeValue = fill(n.nodeValue);
})();

const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches,
  G = window.gsap,
  SG = window.ScrollTrigger,
  A = !RM && !!G && !!SG;
let LN = null;
if (A) {
  G.registerPlugin(SG);
  document.documentElement.classList.add("g");
  if (window.Lenis) {
    LN = new Lenis({ lerp: 0.1 });
    G.ticker.add((t) => LN.raf(t * 1000));
    G.ticker.lagSmoothing(0);
    LN.on("scroll", SG.update);
  }
}
const FQ = [
  [
    "What do you need to give me a quote?",
    "Pickup and delivery locations, the equipment type and the weight. Dates, appointment windows and any special handling help us quote accurately.",
  ],
  [
    "Which equipment can you arrange?",
    "Eight types: dry van, reefer, flatbed, step deck, box truck, hotshot, cargo van and power only.",
  ],
  [
    "How will I know where my freight is?",
    "We provide updates at every milestone, so you are never left in the dark.",
  ],
  [
    "Are your carriers vetted?",
    "Yes. We only work with carriers who have passed strict safety and compliance checks.",
  ],
  [
    "Is the pricing transparent?",
    "Yes. We provide clear, competitive quotes upfront with no hidden fees.",
  ],
  [
    "What areas do you cover?",
    "We connect shipments across the contiguous United States, coast to coast.",
  ],
  [
    "Can you move urgent freight?",
    "Yes. Hotshot and cargo van service are built for time-critical loads.",
  ],
  [
    "Can you handle oversized or heavy equipment?",
    "Flatbed and step deck trailers carry oversized, tall and heavy freight. Send us the dimensions and weight and we will plan the move with the carrier.",
  ],
  [
    "How do I become a carrier?",
    "Visit the Carriers page and send your MC and USDOT numbers, equipment and contact details. We will verify your authority and get in touch.",
  ],
  [
    "How do agents join?",
    "Visit the Agents page and send your details. We will reach out to talk about working together.",
  ],
];
const caps4 = ["Milestone updates", "Status updates from pickup through delivery."];
const SV = [
  [
    "dry-van",
    "53' Dry Van",
    "45,000 lbs",
    9,
    "Enclosed protection for everyday freight.",
    "A 53-foot dry van keeps palletized and boxed freight clean, dry and secure from dock to dock. It is the most common trailer on the road, so we can usually cover your lane quickly.",
    [
      [
        "Palletized and boxed freight",
        "Standard dock-height loading for pallets, cartons and retail shipments.",
      ],
      [
        "Weather protection",
        "A fully enclosed trailer shields cargo from rain, dust and road debris.",
      ],
      [
        "Broad availability",
        "A widely available trailer type that helps us cover lanes quickly.",
      ],
      caps4,
    ],
    [
      ["Trailer length", "53 ft"],
      ["Max capacity", "45,000 lbs"],
      ["Best for", "General freight, palletized goods, retail"],
    ],
    "Need your freight sealed and secure?",
  ],
  [
    "reefer",
    "53' Reefer",
    "43,000 lbs",
    8,
    "Temperature-controlled freight, kept in range.",
    "Our reefer trailers hold a set temperature from -20°F to 55°F, so perishable and temperature-sensitive freight arrives in the condition it left.",
    [
      [
        "Wide temperature range",
        "Holds -20°F to 55°F for frozen, chilled and fresh freight.",
      ],
      ["Perishables", "Food, produce and other temperature-sensitive goods."],
      [
        "Careful coordination",
        "We confirm requirements with the carrier before the load moves.",
      ],
      caps4,
    ],
    [
      ["Trailer length", "53 ft"],
      ["Max capacity", "43,000 lbs"],
      ["Temperature range", "-20°F to 55°F"],
    ],
    "Does your freight need to stay cold?",
  ],
  [
    "flatbed",
    "48' Flatbed",
    "48,000 lbs",
    7,
    "Open-deck hauling for industrial freight.",
    "A 48-foot flatbed handles freight that will not fit inside a van: steel, machinery, lumber and construction materials, loaded from the side or from above.",
    [
      [
        "Oversized and open loads",
        "Freight that is too tall, wide or heavy for an enclosed trailer.",
      ],
      ["Industrial and construction", "Steel, lumber, machinery and building supplies."],
      ["Secured for the road", "Loads are strapped and secured by professional drivers."],
      ["Flexible loading", "Side, top or crane loading at the dock or on site."],
    ],
    [
      ["Deck length", "48 ft"],
      ["Max capacity", "48,000 lbs"],
      ["Best for", "Steel, lumber, machinery, building materials"],
    ],
    "Hauling something that won’t fit in a box?",
  ],
  [
    "step-deck",
    "Step Deck",
    "46,000 lbs",
    5,
    "Drop-deck trailers for taller loads.",
    "A step deck sits lower than a standard flatbed, which gives you extra height for tall equipment and machinery while staying within legal limits.",
    [
      [
        "Extra load height",
        "The lowered deck fits freight that exceeds flatbed height limits.",
      ],
      [
        "Heavy equipment",
        "Machinery and construction equipment move chained down and secured.",
      ],
      [
        "Route-aware planning",
        "We plan with the carrier around the size and weight of your load.",
      ],
      caps4,
    ],
    [
      ["Deck design", "Drop deck"],
      ["Max capacity", "46,000 lbs"],
      ["Best for", "Tall machinery and heavy equipment"],
    ],
    "Is your load too tall for a flatbed?",
  ],
  [
    "box-truck",
    "Box Truck",
    "10,000 lbs",
    6,
    "Right-sized for local and regional deliveries.",
    "Box trucks are the right size for local and regional deliveries, from smaller commercial loads to residential drops.",
    [
      ["Local and regional runs", "Efficient for shorter routes and multiple stops."],
      ["Residential and commercial", "Suited to home deliveries and smaller business loads."],
      ["City access", "Easier to maneuver on city streets and at tighter docks."],
      ["Right-sized capacity", "Up to 10,000 lbs without paying for a full trailer."],
    ],
    [
      ["Vehicle type", "Straight truck"],
      ["Max capacity", "10,000 lbs"],
      ["Best for", "Local moves, small commercial loads"],
    ],
    "Moving a smaller load?",
  ],
  [
    "hotshot",
    "Hotshot",
    "Time-critical",
    4,
    "Expedited flatbed for freight that can’t wait.",
    "Hotshot service gets urgent freight moving fast on a flatbed deck of up to 40 feet, with direct routing and quick pickup.",
    [
      ["Expedited pickup", "Fast dispatch for freight that cannot wait."],
      [
        "Up to a 40-foot deck",
        "Fits time-critical freight that does not need a full-size trailer.",
      ],
      ["Direct routing", "Fewer stops between pickup and delivery."],
      caps4,
    ],
    [
      ["Deck length", "Up to 40 ft"],
      ["Service", "Expedited flatbed"],
      ["Best for", "Urgent, time-critical freight"],
    ],
    "Does it need to be there yesterday?",
  ],
  [
    "cargo-van",
    "Cargo Van",
    "3,500 lbs",
    3,
    "Sprinter-style vans for urgent small loads.",
    "Sprinter-style cargo vans move urgent, small-package and last-mile freight with direct delivery.",
    [
      ["Urgent small shipments", "Direct, dedicated delivery for loads up to 3,500 lbs."],
      ["Last-mile delivery", "Reach addresses a full-size truck cannot."],
      ["Fast dispatch", "Quick pickup for time-sensitive freight."],
      caps4,
    ],
    [
      ["Vehicle type", "Sprinter-style van"],
      ["Max capacity", "3,500 lbs"],
      ["Best for", "Urgent, small and last-mile freight"],
    ],
    "Small shipment, big deadline?",
  ],
  [
    "power-only",
    "Power Only",
    "Tractor only",
    2,
    "A tractor and driver for your trailer.",
    "Power only service provides a tractor and driver to pull your trailer, ideal for drop-and-hook operations and trailer repositioning.",
    [
      ["Drop and hook", "Keep trailers moving without waiting at the dock."],
      ["Trailer repositioning", "Move your equipment between yards and facilities."],
      ["Bring your own trailer", "We supply the tractor and driver, you supply the trailer."],
      ["Flexible capacity", "Add power on demand when volume spikes."],
    ],
    [
      ["Service", "Tractor and driver"],
      ["Capacity", "Tractor only"],
      ["Best for", "Drop-and-hook, trailer repositioning"],
    ],
    "Already have the trailer?",
  ],
];
const RT = [
  ["Chicago, IL", "Dallas, TX", [550, 180], [460, 460]],
  ["Los Angeles, CA", "Phoenix, AZ", [120, 380], [200, 440]],
  ["Atlanta, GA", "Nashville, TN", [700, 410], [640, 330]],
  ["New York, NY", "Charlotte, NC", [740, 160], [720, 420]],
  ["Seattle, WA", "Portland, OR", [100, 130], [120, 150]],
  ["Miami, FL", "Atlanta, GA", [780, 560], [700, 410]],
];
const SH = [
  ["Chicago, IL → Dallas, TX", "Reefer", "42,000 lbs", 8],
  ["Los Angeles, CA → Phoenix, AZ", "Dry Van", "38,500 lbs", 9],
  ["Atlanta, GA → Nashville, TN", "Flatbed", "45,000 lbs", 7],
  ["New York, NY → Charlotte, NC", "Dry Van", "22,000 lbs", 1],
];
const REVIEWS = []; /* Add only REAL reviews here: ['Quote text','Name or role','Company'] */
const STP = [
  [
    "Tell us about the load",
    "Share pickup and delivery locations, equipment, weight, timing and any special handling. It takes about a minute.",
    9,
  ],
  [
    "Get a clear quote",
    "You receive a competitive quote upfront, with no hidden fees, so you can decide with confidence.",
    15,
  ],
  [
    "We match a vetted carrier",
    "Your load goes to a carrier that has passed our safety and compliance checks and fits your equipment needs.",
    10,
  ],
  [
    "Pickup and dispatch",
    "We coordinate appointment windows and keep both ends of the move informed.",
    17,
  ],
  [
    "Track every milestone",
    "You get updates at each milestone, so you always know where your freight is.",
    16,
  ],
  [
    "Delivery and follow-up",
    "We stay in touch with you and the carrier until the freight is delivered.",
    0,
  ],
];
const IND = [
  [
    "Retail and consumer goods",
    "Palletized and boxed freight on dry vans, moving to stores and distribution centers.",
    9,
  ],
  [
    "Food and beverage",
    "Temperature-controlled reefers that keep perishables within range.",
    8,
  ],
  [
    "Construction and building materials",
    "Flatbed and step deck capacity for steel, lumber and equipment.",
    12,
  ],
  [
    "Manufacturing and industrial",
    "Machinery, components and heavy equipment moved securely.",
    11,
  ],
  [
    "E-commerce and last-mile",
    "Cargo vans and box trucks for urgent and local deliveries.",
    13,
  ],
  [
    "Regional distribution",
    "Box trucks and power only for repeat routes and drop-and-hook.",
    14,
  ],
];
const CM = [
  ["Clear quotes", "Upfront, competitive pricing with no hidden fees."],
  ["Honest updates", "Status updates at every milestone, good news or bad."],
  ["Vetted carriers", "Strict safety and compliance checks before any load moves."],
  ["Respect for drivers", "Clear load details and prompt, fair treatment."],
];
const LEARN = [
  [
    "How to prepare a quote request",
    "Have these ready: pickup and delivery addresses with appointment windows, a commodity description, total weight and piece count, the equipment you need, any temperature requirement, and special handling such as a liftgate or tarping. The more precise the details, the more accurate the quote.",
  ],
  [
    "Dry van or reefer?",
    "Choose a dry van for freight that does not need temperature control. Choose a reefer when freight must stay between -20°F and 55°F, such as food and other perishables. If you are unsure, tell us what you are shipping and we will advise.",
  ],
  [
    "Flatbed or step deck?",
    "A 48-foot flatbed carries up to 48,000 lbs of open freight. A step deck, at up to 46,000 lbs, has a lower deck that gives taller loads extra clearance. If your freight is close to height limits, a step deck is usually the better fit.",
  ],
  [
    "What is power only and drop-and-hook?",
    "Power only means we provide the tractor and driver while you provide the trailer. Drop-and-hook means a driver drops one trailer and picks up another, which cuts waiting time at the dock.",
  ],
  [
    "Why milestone updates matter",
    "Knowing when freight is picked up, in transit and delivered lets you plan receiving, staffing and customer commitments. We provide updates at every milestone so problems surface early, not after the fact.",
  ],
  [
    "Preparing freight for pickup",
    "Palletize and wrap freight securely, label every piece clearly, and have the bill of lading ready when the driver arrives. Confirm the loading window and dock instructions in advance to avoid delays.",
  ],
];
const RG = [
  ["Northeast", "Dense corridors and busy ports.", "New York, NY → Charlotte, NC", 16],
  ["Southeast", "Distribution hubs from Atlanta to Miami.", "Atlanta, GA → Nashville, TN", 9],
  ["Midwest", "The crossroads of national freight.", "Chicago, IL → Dallas, TX", 1],
  [
    "Southwest",
    "Long hauls across desert and mountain routes.",
    "Los Angeles, CA → Phoenix, AZ",
    7,
  ],
  [
    "Pacific Northwest",
    "Ports, forests and regional distribution.",
    "Seattle, WA → Portland, OR",
    2,
  ],
];
const NV = [
  [
    "Shippers",
    [
      ["why-us", "Why ship with us"],
      ["fleet", "Equipment overview"],
    ].concat(SV.map((s) => ["svc-" + s[0], s[1]])),
  ],
  ["carriers", "Carriers"],
  ["agents", "Agents"],
  ["network", "Network"],
  [
    "Resources",
    [
      ["learn", "Learning center"],
      ["shipments", "Example loads"],
      ["reviews", "Reviews and commitments"],
      ["faq", "FAQ"],
    ],
  ],
  ["about", "About us"],
  ["contact", "Contact"],
];
const ALL = [
  ["home", "Home"],
  ["quote", "Request a quote"],
].concat(...NV.map((n) => (Array.isArray(n[1]) ? n[1] : [n])));
/* Optional "Watch" section: videos listed in js/config.js */
const vids = () =>
  SITE.videos && SITE.videos.length
    ? `<section class="sec light"><div class="w"><h2 class="rv">Watch</h2><div class="vgrid">${SITE.videos
        .map((v) => `<figure class="rv"><video controls preload="metadata" playsinline src="${v.file}"></video><figcaption>${v.title}</figcaption></figure>`)
        .join("")}</div></div></section>`
    : "";
const im = (k, c = "", a = "") =>
  `<img data-i="${k}" class="${c}" alt="${a}" decoding="async">`;
const ir = (k, c = "", a = "") => `<div class="ir ${c}">${im(k, "", a)}</div>`;
const ph = (e, t, k, sub, btn) =>
  `<section class="phi"><div class="pbg">${im(k)}</div><div class="shade2"></div><div class="w"><p class="eb">${e}</p><h1 class="sp">${t}</h1>${sub ? `<p class="lead">${sub}</p>` : ""}${btn ? `<div class="row"><a href="#quote" class="btn">Request a quote</a><a href="tel:{{phoneTel}}" class="btn ghost">Call {{phone}}</a></div>` : ""}</div></section>`;
const cta = (k = 4) =>
  `<section class="cta2"><div class="pbg">${im(k)}</div><div class="shade2"></div><div class="w rv"><h2 class="d">Ready for the road ahead?</h2><p class="sub" style="margin:auto;color:#ffffffbb">Tell us about your next load and we’ll take it from there.</p><div class="row"><a href="#quote" class="btn">Request a quote</a><a href="tel:{{phoneTel}}" class="btn ghost">Call {{phone}}</a></div></div></section>`;
const mq = () => {
  const i = SV.map((s) => `<span>${s[1]}</span><span>◆</span>`).join("");
  return `<div class="mq"><div>${i}${i}</div></div>`;
};
const pts = (a) =>
  a.map((p) => `<div class="pt rv"><i></i><p><b>${p[0]}</b>${p[1]}</p></div>`).join("");
const feat = (a) =>
  `<div class="g4">${a.map((x) => `<div class="card rv"><div class="ft"></div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("")}</div>`;
const sc = (s) =>
  `<a href="#svc-${s[0]}" class="hc card">${ir(s[3])}<h3>${s[1]}</h3><div class="cap">Max capacity: ${s[2]}</div><p>${s[4]}</p><span class="more">Learn more →</span></a>`;
const tl = () =>
  `<div class="tl">${STP.map((s, i) => `<div class="rv"><b>${i + 1}</b><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join("")}</div>`;
const faq = (n) =>
  `<div class="fq rv">${FQ.slice(0, n || 9)
    .map((q) => `<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`)
    .join("")}</div>`;
const EO = SV.map((s) => [s[0], s[1]]);
const F = (t, fs, b) =>
  `<form class="fm rv" onsubmit="ok(event)"><h4>${t}</h4><div class="gr">${fs.map((f) => `<label ${f[1] == "area" ? 'style="grid-column:1/-1"' : ""}>${f[0]}${f[1] == "sel" ? `<select ${f[3] || ""}><option value="">Select…</option>${f[2].map((o) => `<option value="${o[0]}">${o[1]}</option>`).join("")}</select>` : f[1] == "area" ? '<textarea rows="4"></textarea>' : `<input type="${f[1]}" ${f[2] ? "required" : ""}>`}</label>`).join("")}</div><button class="btn" style="width:100%">${b}</button></form>`;
const cmBlock = () =>
  `<section class="sec light"><div class="w"><h2 class="rv">Our commitments to you</h2><p class="sub rv">What you can expect on every load.</p><div class="g4">${CM.map((x) => `<div class="card rv"><div class="ft"></div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("")}</div></div></section>`;
const revBlock = () =>
  REVIEWS.length
    ? `<section class="sec light"><div class="w"><h2 class="rv">What customers say</h2><div class="g">${REVIEWS.map((t) => `<div class="card rv"><div class="gold">★★★★★</div><p class="q" style="color:var(--mid);margin-top:10px">${t[0]}</p><b>${t[1]}</b><div class="cap" style="margin-top:4px">${t[2]}</div></div>`).join("")}</div></div></section>`
    : cmBlock();
const lmq = () => {
  const i = RT.map((r) => `<span>${r[0]} → ${r[1]}</span><span>◆</span>`).join("");
  return `<div class="mq alt"><div>${i}${i}</div></div>`;
};
const lrn = (n) =>
  `<div class="fq rv">${LEARN.slice(0, n || 9)
    .map((q) => `<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`)
    .join("")}</div>`;
const chk = () =>
  `<div class="card rv" style="padding:32px"><h3>Quote checklist</h3><p style="margin:10px 0 16px">Have these ready for the fastest, most accurate quote:</p><ul class="ck">${["Pickup and delivery addresses", "Pickup and delivery windows", "What you are shipping", "Total weight and piece count", "Equipment type needed", "Special handling or temperature needs"].map((x) => `<li>${x}</li>`).join("")}</ul></div>`;
const stk = () =>
  `<section class="sec navy"><div class="w stk"><div class="stk-l"><h2 class="rv">How it works</h2><p class="sub rv" style="margin-top:12px">Six steps from request to delivery.</p><div class="stk-i">${STP.map((s, i) => `<div class="stk-im ${i ? "" : "act"}">${im(s[2])}</div>`).join("")}</div></div><div class="stk-r">${STP.map((s, i) => `<div class="stp ${i ? "" : "act"}"><b>0${i + 1}</b><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join("")}</div></div></section>`;
const indus = () =>
  `<section class="sec navy"><div class="w"><h2 class="rv">Freight we move</h2><p class="sub rv">Equipment and carriers matched to the way your industry ships.</p><div class="g">${IND.map((x) => `<div class="card rv">${ir(x[2])}<h3 style="font-size:20px">${x[0]}</h3><p>${x[1]}</p></div>`).join("")}</div></div></section>`;
const lcards = () =>
  `<div class="g">${LEARN.slice(0, 3)
    .map(
      (q, i) =>
        `<a href="#learn" class="card rv"><div class="ft"></div><h3 style="font-size:20px">${q[0]}</h3><p>${q[1].slice(0, 120)}…</p><span class="more">Read the guide →</span></a>`,
    )
    .join("")}</div>`;
const X2 = {
  "dry-van": 15,
  "reefer": 17,
  "flatbed": 12,
  "step-deck": 11,
  "box-truck": 14,
  "hotshot": 16,
  "cargo-van": 13,
  "power-only": 10,
};
const QF = () =>
  F(
    "Shipment request",
    [
      ["Full name", "text", 1],
      ["Company", "text"],
      ["Email", "email", 1],
      ["Phone", "tel"],
      ["Pickup location", "text", 1],
      ["Delivery location", "text", 1],
      ["Equipment required", "sel", EO, 'id="eq"'],
      ["Weight (lbs)", "text"],
    ],
    "Submit freight request",
  );
function ok(e) {
  e.preventDefault();
  e.target.outerHTML =
    '<div class="fm ok-box"><div class="ck">✓</div><h3 class="d" style="font-size:30px">Request received.</h3><p style="color:var(--slate);margin-top:10px">Our team will reach out shortly.</p></div>';
}
const svc = (s) => {
  EQ = s[0];
  const o = SV.map((_, i) => SV[(SV.indexOf(s) + 1 + i) % 8]).slice(0, 4);
  return `${ph("Shippers / Equipment", s[1], s[3], s[4], 1)}
<section class="sec light"><div class="w split"><div><h2 class="rv">${s[8]}</h2><p class="sub rv" style="font-size:19px;margin-top:12px">${s[5]}</p><div class="row" style="margin-top:30px"><a href="#quote" class="btn">Request a quote</a><a href="#fleet" class="btn ghost" style="color:var(--mid);border-color:#0A142255">Compare equipment</a></div></div>${ir(X2[s[0]], "wide rv")}</div></section>
<section class="sec navy"><div class="w"><h2 class="rv">Capabilities</h2><p class="sub rv" style="margin-top:12px">What this equipment does best.</p>${feat(s[6])}</div></section>
<section class="sec light"><div class="w split" style="align-items:start"><div><h2 class="rv">Equipment details</h2><div class="spec rv" style="margin-top:24px">${s[7].map((x) => `<div><span>${x[0]}</span><b>${x[1]}</b></div>`).join("")}</div></div><div><h2 class="rv" style="font-size:clamp(1.6rem,3vw,2.4rem)">How we move your freight</h2>${pts(
    [
      ["A matched carrier", "A vetted carrier with the right equipment for your load."],
      ["Clear communication", "Updates at every milestone, from pickup to delivery."],
      ["Upfront pricing", "A clear, competitive quote before the load moves."],
    ],
  )}</div></div></section>
<section class="sec navy"><div class="w"><h2 class="rv">Need something different?</h2><div class="g">${o.map((x) => `<a href="#svc-${x[0]}" class="card rv">${ir(x[3])}<h3 style="font-size:20px">${x[1]}</h3><p>${x[4]}</p><span class="more">Learn more →</span></a>`).join("")}</div></div></section>${revBlock()}
<section class="sec navy"><div class="w split" style="align-items:start"><div><h2 class="rv">Request a quote</h2><p class="sub rv" style="margin:12px 0 30px">Tell us about your shipment. Our team will follow up shortly.</p>${chk()}<div style="height:24px"></div>${faq(3)}</div>${QF()}</div></section>`;
};
const R = {
  home: () => `<section class="hero2"><div class="slides">${SITE.homeVideo ? `<video class="hv" src="${SITE.homeVideo}" poster="${SITE.homePoster}" autoplay muted loop playsinline preload="auto"></video>` : [1, 9, 2].map((k, i) => `<div class="slide ${i ? "" : "on"}">${im(k)}</div>`).join("")}</div><div class="shade"></div><div class="w hc2"><h1 class="sp">Moving freight. <span class="gold">Driven by purpose.</span></h1><p class="lead">We connect businesses with trusted carriers, ensuring your freight moves safely, efficiently, and transparently across the nation. Uniting as 1 Logistics Circle.</p><div class="row"><a href="#quote" class="btn">Request a quote</a><a href="#network" class="btn ghost">Explore our network</a></div></div>
<div class="hstats"><div><b data-n="8">0</b><span>Equipment types</span></div><div><b data-n="48">0</b><span>Contiguous states covered</span></div><div><b class="sm">Every milestone</b><span>Status updates</span></div><div><b class="sm">USDOT 6134183</b><span>MC 99313931 · Broker MC 65507424</span></div></div></section>${mq()}
<section class="sec light"><div class="w"><p class="stmt">At Pure Intentions Inc., we believe logistics is built on trust. We don’t just move freight; we protect your supply chain. Every shipment is understood, coordinated carefully, and moved through professional relationships that keep business moving forward.</p>
<div class="g" style="margin-top:70px">${[
    [
      "Shippers",
      "Tell us what you need to move. We match it with a vetted carrier, quote it upfront, and update you at every milestone.",
      "why-us",
      "Why ship with us",
      9,
    ],
    [
      "Carriers",
      "Get paid on time, see clear load details, and work with a team that respects drivers.",
      "carriers",
      "Partner with us",
      10,
    ],
    [
      "Agents",
      "Join a dedicated agent network built on trust and professional relationships.",
      "agents",
      "Become an agent",
      15,
    ],
  ]
    .map(
      (a) =>
        `<a href="#${a[2]}" class="card rv">${ir(a[4])}<h3>${a[0]}</h3><p>${a[1]}</p><span class="more">${a[3]} →</span></a>`,
    )
    .join("")}</div></div></section>
<section class="hs"><div class="hs-in"><div class="w"><h2>The right equipment for every load.</h2><p class="sub" style="margin-top:12px">Eight equipment types, from 53-foot trailers to cargo vans.</p></div><div class="hs-w"><div class="hs-t">${SV.map(sc).join("")}</div></div></div></section>${stk()}
<section class="ban"><div class="pbg">${im(1)}</div><div class="shade2"></div><div class="w"><h2 class="sp">Connecting freight. Connecting possibilities.</h2><p class="lead" style="margin-bottom:30px">From coast to coast, we connect shipments across the contiguous United States with reliable routing and clear communication.</p><a href="#network" class="btn">Explore our network</a></div></section>${lmq()}
<section class="sec light"><div class="w split">${ir(0, "wide rv")}<div><h2 class="rv">We move safe. We move smart.</h2><p class="sub rv" style="margin-top:12px">Logistics built on trust, with the process to back it up.</p>${pts(
    [
      [
        "Vetted carrier network",
        "We only work with carriers who have passed strict safety and compliance checks.",
      ],
      [
        "Real-time communication",
        "You are never left in the dark. We provide updates at every milestone.",
      ],
      [
        "Transparent pricing",
        "No hidden fees. We provide clear, competitive quotes upfront.",
      ],
      ["Right equipment, first time", "Eight equipment types matched to your freight."],
    ],
  )}<div class="row" style="margin-top:30px"><a href="#why-us" class="btn">More about us</a></div></div></div></section>${indus()}${revBlock()}
<section class="sec navy"><div class="w"><h2 class="rv">Learning center</h2><p class="sub rv" style="margin-top:12px">Practical guides for shippers, carriers and agents.</p>${lcards()}</div></section>
<section class="sec light"><div class="w split" style="align-items:start"><div><h2 class="rv">Questions, answered.</h2><p class="sub rv" style="margin-top:12px">Can’t find what you need? Call us at {{phone}}.</p></div>${faq(6)}</div></section>${cta()}`,
  "why-us":
    () => `${ph("Shippers", "Why ship with Pure Intentions?", 0, "Logistics built on trust, from the first quote to the final delivery.", 1)}<section class="sec light"><div class="w split"><div><h2 class="rv">We protect your supply chain.</h2><p class="sub rv" style="font-size:19px;margin:12px 0 0">At Pure Intentions Inc., we believe logistics is built on trust. We don’t just move freight; we protect your supply chain. Our approach is centered on understanding each shipment, coordinating transportation carefully, and creating professional relationships that move business forward.</p>${pts(
      [
        [
          "Vetted carrier network",
          "We only work with carriers who have passed strict safety and compliance checks.",
        ],
        [
          "Real-time communication",
          "You are never left in the dark. We provide updates at every milestone.",
        ],
        [
          "Transparent pricing",
          "No hidden fees. We provide clear, competitive quotes upfront.",
        ],
      ],
    )}</div>${ir(9, "wide rv")}</div></section>
<section class="sec navy"><div class="w"><h2 class="rv">What you get</h2>${feat([
      [
        "Vetted carriers",
        "Every carrier passes safety and compliance checks before hauling your freight.",
      ],
      ["Milestone updates", "Clear communication from pickup to delivery."],
      ["Upfront quotes", "Competitive pricing with no hidden fees."],
      ["Eight equipment types", "From dry van to power only, matched to your load."],
      ["Coast-to-coast lanes", "Freight moved across the contiguous United States."],
      ["Carrier-friendly", "We respect drivers, which keeps good carriers working with us."],
      ["Dedicated agent network", "People who know your freight and your lanes."],
      ["A real point of contact", "Talk to a person who knows your shipment."],
    ])}</div></section>
<section class="sec light"><div class="w"><h2 class="rv">Ways we move freight</h2><p class="sub rv" style="margin-top:12px">Choose the service that fits your timeline and load.</p><div class="g">${[
      [
        "Truckload",
        "Dry van, reefer, flatbed and step deck for full loads over the road.",
        9,
        "fleet",
      ],
      [
        "Expedited",
        "Hotshot and cargo van service for time-critical freight.",
        4,
        "svc-hotshot",
      ],
      [
        "Local and regional",
        "Box trucks for city routes, multiple stops and smaller loads.",
        6,
        "svc-box-truck",
      ],
      [
        "Power only",
        "A tractor and driver for your trailer, with drop-and-hook flexibility.",
        10,
        "svc-power-only",
      ],
    ]
      .map(
        (x) =>
          `<a href="#${x[3]}" class="card rv">${ir(x[2])}<h3 style="font-size:20px">${x[0]}</h3><p>${x[1]}</p><span class="more">Learn more →</span></a>`,
      )
      .join("")}</div></div></section>${stk()}${indus()}${revBlock()}${vids()}${cta()}`,
  fleet: () =>
    `${ph("Shippers", "Equipment overview", 9, "Eight equipment types, one team to match the right one to your load.", 1)}<section class="sec light"><div class="w"><div class="tbl"><div class="trow th"><div>Equipment</div><div>Max capacity</div><div>Built for</div><div></div></div>${SV.map((s) => `<a href="#svc-${s[0]}" class="trow rv"><div class="tn">${s[1]}</div><div>${s[2]}</div><div>${s[4]}</div><span class="more">View →</span></a>`).join("")}</div></div></section>${indus()}<section class="sec light"><div class="w"><h2 class="rv">Not sure which to choose?</h2><p class="sub rv" style="margin-top:12px">Quick guides to help you decide.</p>${lcards()}</div></section>${cta()}`,
  carriers:
    () => `${ph("Carriers", "Drive with a team that respects you.", 2, "We work with carriers who meet strict safety and compliance standards, and we treat them like partners.", 0)}<section class="sec light"><div class="w"><h2 class="rv">Why carriers choose us</h2><div class="g4">${[
      ["Paid on time", "Reliable payment so you can plan your week."],
      ["Clear load details", "Know the pickup, delivery and weight before you commit."],
      ["Respect for drivers", "Honest communication and fair treatment on every load."],
      [
        "Equipment variety",
        "Loads for dry van, reefer, flatbed, step deck, box truck, hotshot, cargo van and power only.",
      ],
      ["Steady communication", "A real person to call when plans change."],
      ["Simple onboarding", "Send your details and we handle verification."],
    ]
      .map(
        (x) =>
          `<div class="card rv"><div class="ft"></div><h3>${x[0]}</h3><p>${x[1]}</p></div>`,
      )
      .join("")}</div></div></section>
<section class="sec navy"><div class="w split">${ir(10, "wide rv")}<div><h2 class="rv">How to get started</h2>${pts(
      [
        [
          "1. Send your details",
          "Your name, MC and USDOT numbers, equipment and contact information.",
        ],
        ["2. We verify", "We check your authority, insurance and safety record."],
        ["3. Get set up", "Complete onboarding with our team."],
        ["4. Start hauling", "Receive loads that match your equipment and lanes."],
      ],
    )}</div></div></section>
<section class="sec light"><div class="w split" style="align-items:start"><div><h2 class="rv">What we look for</h2>${pts(
      [
        ["Active authority", "A valid MC and USDOT number."],
        ["Insurance", "Current insurance coverage."],
        ["A safe record", "A safety and compliance record we can verify."],
      ],
    )}<h2 class="rv" style="font-size:1.8rem;margin-top:50px">Carrier questions</h2><div style="margin-top:14px"></div>${faq(
      10,
    )
      .replace(/<details>/g, "<details>")
      .replace(/<div class="fq rv">/, '<div class="fq lt rv">')}</div>${F(
      "Carrier details",
      [
        ["Full name", "text", 1],
        ["Company", "text"],
        ["MC number", "text", 1],
        ["USDOT number", "text"],
        ["Email", "email", 1],
        ["Phone", "tel"],
        ["Equipment", "sel", EO],
      ],
      "Send carrier details",
    )}</div></section>${cta(2)}`,
  agents:
    () => `${ph("Agents", "Build your book with a network behind you.", 15, "Join a dedicated agent network built on trust and professional relationships.", 0)}<section class="sec navy"><div class="w"><h2 class="rv">Why join our agent network</h2><div class="g4">${[
      ["Dedicated agent network", "Work alongside people who share your standards."],
      ["Real-time load tracking", "See every load and update customers with confidence."],
      ["Professional relationships", "Built on trust, transparency and follow-through."],
      [
        "Full equipment range",
        "Eight equipment types to serve more of your customers’ freight.",
      ],
      ["Team support", "Operations backing you on every load."],
      ["Your relationships, your book", "Grow the customer base you build."],
    ]
      .map(
        (x) =>
          `<div class="card rv"><div class="ft"></div><h3>${x[0]}</h3><p>${x[1]}</p></div>`,
      )
      .join("")}</div></div></section>
<section class="sec light"><div class="w split">${ir(0, "wide rv")}<div><h2 class="rv">How to get started</h2>${pts(
      [
        ["1. Tell us about you", "Share your background and the freight you handle."],
        ["2. Talk with our team", "We discuss how the agent program works."],
        ["3. Get onboarded", "Set up access, systems and support."],
        [
          "4. Start moving freight",
          "Quote, book and track loads with our network behind you.",
        ],
      ],
    )}</div></div></section>
<section class="sec navy"><div class="w split" style="align-items:start"><div><h2 class="rv">Tell us about you</h2><p class="sub rv" style="margin-top:12px">Share your details and we will be in touch to talk about working together.</p></div>${F(
      "Agent details",
      [
        ["Full name", "text", 1],
        ["Email", "email", 1],
        ["Phone", "tel"],
        ["Years in freight", "text"],
        ["Tell us about your book", "area"],
      ],
      "Send my details",
    )}</div></section>`,
  network:
    () => `${ph("Network", "Connecting freight. Connecting possibilities.", 1, "From coast to coast, we connect shipments across the contiguous United States.", 0)}<section class="sec navy"><div class="w split" style="grid-template-columns:1.8fr 1fr;gap:40px;align-items:start"><div class="map rv"><svg viewBox="0 0 900 600" id="mp"></svg></div><div class="rv"><p class="sub" style="margin-bottom:20px">Select a lane to see the route.</p><div id="ln"></div></div></div></section>${lmq()}
<section class="sec light"><div class="w"><h2 class="rv">Regions we connect</h2><p class="sub rv" style="margin-top:12px">Example lanes across the country.</p><div class="g">${RG.map((r) => `<div class="card rv">${ir(r[3])}<h3 style="font-size:20px">${r[0]}</h3><p>${r[1]}</p><div class="cap" style="margin-top:12px">${r[2]}</div></div>`).join("")}</div></div></section>${indus()}${cta(16)}`,
  learn: () =>
    `${ph("Resources", "Learning center", 12, "Practical guides for shippers, carriers and agents.", 0)}<section class="sec navy"><div class="w split" style="align-items:start"><div><h2 class="rv">Guides</h2><p class="sub rv" style="margin:12px 0 30px">Short, practical answers to common freight questions.</p>${chk()}</div>${lrn()}</div></section>${cta()}`,
  shipments:
    () => `${ph("Resources", "Freight we move.", 7, "Examples of the loads and lanes in our network.", 0)}<section class="sec light"><div class="w"><h2 class="rv">Example loads</h2><p class="sub rv" style="margin-top:12px">Illustrative loads that show how we match equipment to freight.</p><div class="g">${SH.map((s) => `<div class="card rv">${ir(s[3])}<h3 style="font-size:19px">${s[0]}</h3><p style="margin:8px 0 14px">${s[1]} · ${s[2]} · General freight</p><span class="tag">Example</span></div>`).join("")}</div></div></section>
<section class="sec navy"><div class="w split">${ir(0, "wide rv")}<div><h2 class="rv">Truck shipments in action</h2><p class="sub rv" style="margin-top:12px">From loading docks to highway miles, our operations team ensures every shipment is handled with precision.</p>${pts(
      [
        ["Milestone tracking", "Updates at every milestone."],
        ["Professional loading and unloading", "Handled with care at both ends."],
        ["Dedicated agent network", "People who know your freight."],
      ],
    )}<div class="row" style="margin-top:30px"><a href="#quote" class="btn">Start your shipment</a></div></div></div></section>${indus()}`,
  reviews: () =>
    `${ph("Resources", "Reviews and commitments.", 14, "What you can expect from us, and a place to tell us how we did.", 0)}${revBlock()}<section class="sec navy"><div class="w split" style="align-items:start"><div><h2 class="rv">Share your experience</h2><p class="sub rv" style="margin-top:12px">Worked with us as a shipper, carrier or agent? We would like to hear how it went.</p></div>${F(
      "Your feedback",
      [
        ["Name", "text", 1],
        ["Company", "text"],
        [
          "You are a",
          "sel",
          [
            ["shipper", "Shipper"],
            ["carrier", "Carrier"],
            ["agent", "Agent"],
          ],
        ],
        ["Email", "email"],
        ["Your experience", "area"],
      ],
      "Send feedback",
    )}</div></section>${cta()}`,
  faq: () =>
    `${ph("Resources", "Frequently asked questions.", 8, "Quick answers about quotes, equipment and how we work.", 0)}<section class="sec navy"><div class="w split" style="align-items:start"><div><h2 class="rv">Still have questions?</h2><p class="sub rv" style="margin:12px 0 26px">Call {{phone}} or send us a message.</p><a href="#contact" class="btn">Contact us</a></div>${faq()}</div></section>${cta()}`,
  about:
    () => `${ph("About us", "Pure Intentions Inc.", 0, "Moving Freight. Driven by Purpose.", 0)}<section class="sec light"><div class="w split"><div><h2 class="rv">Uniting as 1 Logistics Circle.</h2><p class="sub rv" style="font-size:19px;margin-top:12px">Pure Intentions Inc. is a freight brokerage and logistics company based in {{cityName}}, {{stateName}}. We connect shippers with reliable carriers and move freight safely across the nation.</p><p class="sub rv" style="font-size:19px;margin-top:16px">We build every relationship on trust: clear quotes for shippers, fair treatment for carriers, and a supportive network for agents.</p></div><div class="card rv" style="padding:36px"><img data-i="L" alt="Pure Intentions Inc." style="width:100%;border-radius:2px"></div></div></section>
<section class="sec navy"><div class="w"><h2 class="rv">What we stand for</h2><div class="g4">${[
      ["Trust", "Logistics is built on trust. We protect your supply chain."],
      ["Transparency", "Clear quotes, clear updates, no surprises."],
      ["Purpose", "We move freight with intention, for shippers, carriers and agents."],
      ["Respect", "Drivers and customers are treated as partners."],
    ]
      .map(
        (x) =>
          `<div class="card rv"><div class="ft"></div><h3>${x[0]}</h3><p>${x[1]}</p></div>`,
      )
      .join("")}</div></div></section>${stk()}
<section class="sec light"><div class="w split" style="align-items:start"><div><h2 class="rv">Authority and compliance</h2><p class="sub rv" style="margin-top:12px">Our operating authority, for your records.</p></div><div class="spec rv"><div><span>Address</span><b>{{addressLine1}}<br>{{addressLine2}}</b></div><div><span>Phone</span><b>{{phone}}</b></div><div><span>USDOT</span><b>6134183</b></div><div><span>MC</span><b>99313931</b></div><div><span>Broker MC</span><b>65507424</b></div></div></div></section>${cta()}`,
  quote: () =>
    `${ph("Request a quote", "Let’s move your freight.", 9, "Share a few details about your shipment and our team will follow up with a customized solution.", 0)}<section class="sec light"><div class="w split" style="align-items:start">${QF()}<div>${chk()}<div style="height:24px"></div>${faq(3)}</div></div></section>`,
  contact:
    () => `${ph("Contact", "Ready for the road ahead?", 3, "Let’s build a transportation solution around your next shipment.", 0)}<section class="sec navy"><div class="w split" style="align-items:start"><div class="g" style="grid-template-columns:1fr;margin-top:0"><div class="card rv"><div class="cap">Email</div><h3 style="font-size:20px"><a href="mailto:{{email}}">{{email}}</a></h3></div><div class="card rv"><div class="cap">Phone</div><h3 style="font-size:20px"><a href="tel:{{phoneTel}}">{{phone}}</a></h3></div><div class="card rv"><div class="cap">Office</div><h3 style="font-size:20px">{{addressLine1}}<br>{{addressLine2}}</h3></div></div>${F(
      "Send us a message",
      [
        ["Full name", "text", 1],
        ["Email", "email", 1],
        ["Phone", "tel"],
        ["Company", "text"],
        ["How can we help?", "area"],
      ],
      "Send message",
    )}</div></section>
<section class="sec light"><div class="w"><h2 class="rv">Who are you contacting us as?</h2><div class="g">${[
      ["Shipper", "Get a quote for your next load.", "quote", 9],
      ["Carrier", "Join our carrier network.", "carriers", 10],
      ["Agent", "Learn about our agent network.", "agents", 15],
    ]
      .map(
        (x) =>
          `<a href="#${x[2]}" class="card rv">${ir(x[3])}<h3>${x[0]}</h3><p>${x[1]}</p><span class="more">Continue →</span></a>`,
      )
      .join("")}</div></div></section>`,
};
SV.forEach((s) => (R["svc-" + s[0]] = () => svc(s)));
let EQ = "",
  lane = 0,
  SLT = null;
$("#links").innerHTML = NV.map((n) =>
  Array.isArray(n[1])
    ? `<div class="dd"><a data-g="${n[1].map((c) => c[0]).join(" ")}" tabindex="0">${n[0]} ▾</a><div class="dm">${n[1].map((c) => `<a href="#${c[0]}" data-p="${c[0]}">${c[1]}</a>`).join("")}</div></div>`
    : `<a href="#${n[0]}" data-p="${n[0]}">${n[1]}</a>`,
).join("");
$("#fl").innerHTML = ["why-us", "carriers", "agents", "network", "about", "contact"]
  .map((k) => `<li><a href="#${k}">${ALL.find((p) => p[0] == k)[1]}</a></li>`)
  .join("");
function map() {
  const l = RT[lane];
  $("#mp").innerHTML =
    `<polygon points="70,110 250,90 420,100 560,90 700,80 790,120 800,200 760,330 800,430 790,540 720,560 640,480 540,500 450,520 360,480 240,470 130,420 70,300" fill="#ffffff06" stroke="#D4A15F33" stroke-width="2"/>` +
    RT.map(
      (r) =>
        `<line x1="${r[2][0]}" y1="${r[2][1]}" x2="${r[3][0]}" y2="${r[3][1]}" stroke="#ffffff1a"/><circle cx="${r[2][0]}" cy="${r[2][1]}" r="4" fill="#ffffff55"/>`,
    ).join("") +
    `<path d="M${l[2][0]} ${l[2][1]}Q${(l[2][0] + l[3][0]) / 2} ${Math.min(l[2][1], l[3][1]) - 60} ${l[3][0]} ${l[3][1]}" fill="none" stroke="#D4A15F" stroke-width="3" class="dash"/><circle cx="${l[2][0]}" cy="${l[2][1]}" r="9" fill="#F4F5F4"><animate attributeName="r" values="9;14;9" dur="2s" repeatCount="indefinite"/></circle><circle cx="${l[3][0]}" cy="${l[3][1]}" r="9" fill="#D4A15F"><animate attributeName="r" values="9;14;9" dur="2s" repeatCount="indefinite"/></circle><text x="${l[2][0]}" y="${l[2][1] - 22}" fill="#F4F5F4" font-size="16" font-weight="700" text-anchor="middle">${l[0]}</text><text x="${l[3][0]}" y="${l[3][1] + 30}" fill="#D4A15F" font-size="16" font-weight="700" text-anchor="middle">${l[1]}</text>`;
  $("#ln").innerHTML = RT.map(
    (r, i) =>
      `<button class="lane ${i == lane ? "on" : ""}" onclick="lane=${i};map()"><span>${r[0]} → ${r[1]}</span><span>→</span></button>`,
  ).join("");
}
function count(el) {
  const n = +el.dataset.n,
    d = +el.dataset.d || 0,
    s = el.dataset.s || "",
    go = () => {
      const t0 = performance.now();
      (function f(t) {
        const p = Math.min((t - t0) / 1800, 1),
          v = n * (1 - Math.pow(1 - p, 4));
        el.textContent = (n >= 1000 ? Math.round(v).toLocaleString() : v.toFixed(d)) + s;
        if (p < 1) requestAnimationFrame(f);
      })(t0);
    };
  go();
}
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.12 },
);
const words = (el, c) => {
  el.innerHTML = el.innerHTML.replace(
    /(<[^>]+>)|([^<\s]+)/g,
    (m, t, w) =>
      t ||
      (c == "ln"
        ? `<span class="ln"><span>${w}</span></span>`
        : `<span class="sw">${w}</span>`),
  );
};
function motion() {
  $$(".sp").forEach((e) => words(e, "ln"));
  if (!A) {
    $$(".rv").forEach((e) => io.observe(e));
    return;
  }
  G.from(".ln>span", {
    yPercent: 115,
    duration: 1.2,
    stagger: 0.07,
    ease: "expo.out",
    delay: 0.15,
  });
  G.from(".hero2 .lead,.hero2 .row,.phi .lead,.phi .row,.hstats", {
    y: 30,
    opacity: 0,
    duration: 1,
    stagger: 0.12,
    delay: 0.7,
    ease: "power3.out",
  });
  SG.batch(".rv", {
    start: "top 90%",
    once: true,
    onEnter: (b) =>
      G.to(b, { opacity: 1, y: 0, duration: 1.1, stagger: 0.12, ease: "power3.out" }),
  });
  $$(".ir").forEach((el) => {
    const i = el.querySelector("img");
    G.fromTo(
      el,
      { clipPath: "inset(0 0 100% 0)" },
      {
        clipPath: "inset(0 0 0% 0)",
        duration: 1.3,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
      },
    );
    G.fromTo(
      i,
      { yPercent: -6 },
      {
        yPercent: 6,
        ease: "none",
        scrollTrigger: { trigger: el, scrub: true, start: "top bottom", end: "bottom top" },
      },
    );
  });
  $$(".pbg img").forEach((i) =>
    G.to(i, {
      yPercent: 9,
      ease: "none",
      scrollTrigger: {
        trigger: i.parentNode.parentNode,
        scrub: true,
        start: "top top",
        end: "bottom top",
      },
    }),
  );
  $$(".ban .pbg img").forEach((i) =>
    G.fromTo(
      i,
      { scale: 1.3 },
      {
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: i.closest(".ban"),
          scrub: true,
          start: "top bottom",
          end: "bottom top",
        },
      },
    ),
  );
  $$(".stmt").forEach((e) => {
    words(e, "sw");
    G.to(e.querySelectorAll(".sw"), {
      opacity: 1,
      stagger: 0.1,
      ease: "none",
      scrollTrigger: { trigger: e, start: "top 80%", end: "bottom 55%", scrub: true },
    });
  });
  $$("[data-n]").forEach((el) => {
    el.textContent = "0";
    SG.create({ trigger: el, start: "top 95%", once: true, onEnter: () => count(el) });
  });
  $$(".stk").forEach((st) => {
    const ims = st.querySelectorAll(".stk-im"),
      ps = st.querySelectorAll(".stp");
    ps.forEach((p, i) =>
      SG.create({
        trigger: p,
        start: "top 58%",
        end: "bottom 58%",
        onToggle: (s) => {
          if (s.isActive) {
            ps.forEach((x) => x.classList.remove("act"));
            ims.forEach((x) => x.classList.remove("act"));
            p.classList.add("act");
            ims[i].classList.add("act");
          }
        },
      }),
    );
  });
  const hs = $(".hs-t"),
    hsec = $(".hs");
  if (hs && hsec && innerWidth > 899) {
    const dist = () => hs.scrollWidth - innerWidth + 48,
      setH = () => {
        hsec.style.height = dist() + innerHeight + "px";
      };
    setH();
    G.to(hs, {
      x: () => -dist(),
      ease: "none",
      scrollTrigger: {
        trigger: hsec,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.8,
        invalidateOnRefresh: true,
        onRefreshInit: setH,
      },
    });
  }
  if (matchMedia("(hover:hover)").matches) {
    $$(".btn").forEach((b) => {
      b.onmousemove = (e) => {
        const r = b.getBoundingClientRect();
        G.to(b, {
          x: (e.clientX - r.left - r.width / 2) * 0.22,
          y: (e.clientY - r.top - r.height / 2) * 0.3,
          duration: 0.4,
        });
      };
      b.onmouseleave = () =>
        G.to(b, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,.4)" });
    });
    $$(".card").forEach((c) => {
      c.onmousemove = (e) => {
        const r = c.getBoundingClientRect(),
          x = (e.clientX - r.left) / r.width,
          y = (e.clientY - r.top) / r.height;
        c.style.setProperty("--mx", x * 100 + "%");
        c.style.setProperty("--my", y * 100 + "%");
        G.to(c, {
          rotateY: (x - 0.5) * 6,
          rotateX: (0.5 - y) * 6,
          y: -6,
          transformPerspective: 900,
          duration: 0.4,
          overwrite: "auto",
        });
      };
      c.onmouseleave = () => G.to(c, { rotateX: 0, rotateY: 0, y: 0, duration: 0.6 });
    });
  }
  SG.refresh();
}
function route() {
  clearInterval(SLT);
  if (A) SG.getAll().forEach((t) => t.kill(true));
  let h = (location.hash || "#home").slice(1);
  if (!R[h]) h = "home";
  $("#app").innerHTML = fill(R[h]());
  $$("img[data-i]").forEach((e) => (e.src = IM[e.dataset.i]));
  try {
    history.scrollRestoration = "manual";
  } catch (e) {}
  try {
    if (LN) LN.scrollTo(0, { immediate: true, force: true });
  } catch (e) {}
  scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  requestAnimationFrame(() => scrollTo(0, 0));
  $("#links").classList.remove("o");
  $$("[data-p]").forEach((x) => x.classList.toggle("on", x.dataset.p == h));
  $$("[data-g]").forEach((x) => x.classList.toggle("on", x.dataset.g.split(" ").includes(h)));
  const sl = $$(".slide");
  if (sl.length) {
    let i = 0;
    SLT = setInterval(() => {
      sl[i].classList.remove("on");
      i = (i + 1) % sl.length;
      sl[i].classList.add("on");
    }, 6500);
  }
  if (h == "network") map();
  if ($("#eq") && EQ) {
    $("#eq").value = EQ;
    EQ = "";
  }
  document.title = "Pure Intentions Inc. | " + ALL.find((p) => p[0] == h)[1];
  try {
    motion();
  } catch (e) {
    console.error(e);
    document.documentElement.classList.remove("g");
    $$(".rv").forEach((x) => {
      x.style.opacity = 1;
      x.style.transform = "none";
    });
  }
}
let first = true;
function go() {
  let h = (location.hash || "#home").slice(1);
  if (!R[h]) h = "home";
  if (!first && h == cur) return;
  if (first || !A) {
    first = false;
    cur = h;
    try {
      route();
    } catch (e) {
      console.error(e);
    }
    return;
  }
  cur = h;
  const a = $("#app");
  a.style.transition = "opacity .25s";
  a.style.opacity = 0;
  setTimeout(() => {
    try {
      route();
    } catch (e) {
      console.error(e);
    }
    a.style.opacity = 1;
  }, 260);
}
let cur = "";
addEventListener("hashchange", go);
addEventListener(
  "scroll",
  () => {
    $("#nav").classList.toggle("s", scrollY > 40);
    $("#bar").style.width =
      (scrollY / Math.max(1, document.body.scrollHeight - innerHeight)) * 100 + "%";
  },
  { passive: true },
);
$("#bg").onclick = () => $("#links").classList.toggle("o");
if (A && matchMedia("(hover:hover)").matches) {
  const c = document.createElement("div");
  c.id = "cur";
  document.body.appendChild(c);
  const xt = G.quickTo(c, "x", { duration: 0.35, ease: "power3" }),
    yt = G.quickTo(c, "y", { duration: 0.35, ease: "power3" });
  addEventListener("mousemove", (e) => {
    xt(e.clientX);
    yt(e.clientY);
  });
  document.addEventListener("mouseover", (e) =>
    c.classList.toggle("big", !!e.target.closest("a,button,.card,summary")),
  );
}
go();
