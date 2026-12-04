const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");
const { applyTheme } = require("/root/.claude/skills/synced/fd0fb525-0372-4edf-a315-2cb1d5e4356c_de5ddccb-6b20-4900-ac76-38d1fdc8e121/pptx/scripts/apply_theme.js");

const THEME = {
  name: "REsurety Briefing",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "17262B", lt1: "FFFFFF", dk2: "0E4D43", lt2: "EAF3EF",
    accent1: "0E6E5C", accent2: "F2B705", accent3: "2A9D8F", accent4: "5B7F86",
    accent5: "C9DED6", accent6: "8A5A00", hlink: "0E6E5C", folHlink: "5B7F86",
  },
};
const HEX = { teal: "0E6E5C", gold: "F2B705", ink: "17262B", mint: "EAF3EF", white: "FFFFFF", dark: "0E4D43" };

async function icon(Comp, color, size = 256) {
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { color: "#" + color, size: String(size) }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9"; // 10 x 5.625
  pres.title = "REsurety briefing";
  pres.author = "Justin Gross";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  const C = pres.SchemeColor;

  pres.defineSlideMaster({
    title: "DARK_TITLE",
    background: { color: C.text2 },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 1.55, w: 8.8, h: 1.3, fontSize: 40, bold: true, color: C.background1, valign: "bottom", align: "left" }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 2.95, w: 8.8, h: 1.2, fontSize: 16, color: C.background2, valign: "top" }, text: "" } },
    ],
  });
  pres.defineSlideMaster({
    title: "CONTENT",
    background: { color: C.background1 },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.3, w: 9.0, h: 0.75, fontSize: 30, bold: true, color: C.text2, valign: "middle", align: "left" }, text: "" } },
      { text: { text: "REsurety briefing  ·  Dec 4, 2026", options: { x: 0.5, y: 5.2, w: 5, h: 0.3, fontSize: 9, color: C.accent4, fontFace: "Calibri" } } },
    ],
    slideNumber: { x: 9.1, y: 5.2, w: 0.4, h: 0.3, fontSize: 9, color: C.accent4 },
  });

  const I = {
    bolt: await icon(fa.FaBolt, HEX.gold), chart: await icon(fa.FaChartLine, HEX.white), exch: await icon(fa.FaExchangeAlt, HEX.white),
    hands: await icon(fa.FaHandshake, HEX.white), build: await icon(fa.FaIndustry, HEX.teal), solar: await icon(fa.FaSolarPanel, HEX.teal),
    coins: await icon(fa.FaCoins, HEX.teal), bldg: await icon(fa.FaBuilding, HEX.teal), cloud: await icon(fa.FaCloudSun, HEX.white),
    plug: await icon(fa.FaPlug, HEX.white), leaf: await icon(fa.FaLeaf, HEX.white), q: await icon(fa.FaQuestion, HEX.white),
    check: await icon(fa.FaCheck, HEX.white), user: await icon(fa.FaUserTie, HEX.teal),
  };

  const circle = (s, x, y, d, fill, img, name) => {
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { color: fill }, objectName: name + " circle" });
    s.addImage({ data: img, x: x + d * 0.25, y: y + d * 0.25, w: d * 0.5, h: d * 0.5, objectName: name + " icon" });
  };
  const card = (s, x, y, w, h, name, fill = C.background2) =>
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: fill }, line: { color: fill }, objectName: name });
  const txt = (s, t, o) => s.addText(t, Object.assign({ isTextBox: true, fontFace: "Calibri", color: C.text1, margin: 0 }, o));

  // 1 Title
  pres.addSection({ title: "Overview" });
  let s = pres.addSlide({ masterName: "DARK_TITLE", sectionTitle: "Overview" });
  s.addImage({ data: I.bolt, x: 0.6, y: 0.75, w: 0.6, h: 0.6, objectName: "Bolt icon" });
  s.addText("What REsurety is", { placeholder: "title" });
  s.addText("Clean energy data, software and a CFTC-registered marketplace\nBriefing for today's call with Sinéad Barry-O'Brien, COO", { placeholder: "body" });
  s.addNotes("Purpose: a quick briefing on REsurety before the 2pm call with Sinead Barry-O'Brien. Sources: resurety.com (About, CleanSight, CleanTrade pages); S&P Global press release Mar 2026; company headcount per Justin.");

  // 2 At a glance
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Overview" });
  s.addText("REsurety at a glance", { placeholder: "title" });
  const stats = [["2012", "Founded by CEO Lee Taylor"], ["Boston", "40 Water Street HQ"], ["~75", "People, and no in-house finance team"], ["3", "Business lines: software, marketplace, services"]];
  stats.forEach(([n, l], i) => {
    const x = 0.5 + i * 2.3;
    card(s, x, 1.35, 2.1, 1.9, "Stat card " + (i + 1));
    txt(s, n, { x: x + 0.15, y: 1.5, w: 1.8, h: 0.8, fontSize: 40, bold: true, fontFace: "Cambria", color: C.accent1, objectName: "Stat value " + (i + 1) });
    txt(s, l, { x: x + 0.15, y: 2.35, w: 1.8, h: 0.75, fontSize: 13, color: C.text1, valign: "top", objectName: "Stat label " + (i + 1) });
  });
  card(s, 0.5, 3.55, 9.0, 1.25, "Mission card", C.accent1);
  txt(s, [
    { text: "Mission: ", options: { bold: true, color: C.accent2 } },
    { text: "improve the transparency, liquidity and impact of clean energy markets. Customers include Meta, Invenergy and HASI." },
  ], { x: 0.8, y: 3.7, w: 8.4, h: 0.95, fontSize: 16, color: C.background1, valign: "middle", objectName: "Mission line" });
  s.addNotes("Headcount of about 75 and the absence of a finance team come from Justin's conversation, not public sources. Customer names are from REsurety's About page.");

  // 3 Problem
  pres.addSection({ title: "The business" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "The business" });
  s.addText("The problem they solve", { placeholder: "title" });
  card(s, 0.5, 1.3, 4.3, 3.5, "Problem card");
  txt(s, "Clean energy contracts are risky and slow to trade", { x: 0.75, y: 1.45, w: 3.9, h: 0.7, fontSize: 18, bold: true, fontFace: "Cambria", color: C.text2, objectName: "Problem heading" });
  txt(s, [
    { text: "Power purchase agreements (PPAs) carry \"shape risk\": wind and solar output and prices swing with the weather.", options: { bullet: true, breakLine: true } },
    { text: "Deals were negotiated through slow, opaque email RFPs that took months.", options: { bullet: true, breakLine: true } },
    { text: "Buyers want proof of real carbon impact, not regional averages.", options: { bullet: true } },
  ], { x: 0.75, y: 2.2, w: 3.9, h: 2.4, fontSize: 14, paraSpaceAfter: 8, valign: "top", objectName: "Problem bullets" });
  txt(s, "Their answer: three data pillars", { x: 5.2, y: 1.35, w: 4.3, h: 0.4, fontSize: 16, bold: true, color: C.text2, objectName: "Pillars heading" });
  [[I.cloud, "Weather", "Generation modeled across 40 weather years, not one \"normal\" year"], [I.plug, "Power", "Nodal power prices and basis risk"], [I.leaf, "Carbon", "Location-specific displaced emissions per MWh"]].forEach(([img, h, d], i) => {
    const y = 1.9 + i * 0.95;
    circle(s, 5.2, y, 0.65, C.accent1, img, h);
    txt(s, h, { x: 6.05, y: y, w: 3.4, h: 0.3, fontSize: 15, bold: true, color: C.text2, objectName: h + " heading" });
    txt(s, d, { x: 6.05, y: y + 0.3, w: 3.4, h: 0.5, fontSize: 13, color: C.text1, valign: "top", objectName: h + " text" });
  });
  s.addNotes("Source: resurety.com homepage and CleanSight page. The 40 weather years refers to the WeatherSmart fundamentals model.");

  // 4 Products
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "The business" });
  s.addText("Three ways they make money", { placeholder: "title" });
  const prods = [
    [I.chart, "CleanSight", "Software", ["Discover: market data and forecasts on ~4,000 wind and solar projects, with agentic search", "Manage: portfolio, contract and settlement data in one place, plus a budgeting view"]],
    [I.exch, "CleanTrade", "Regulated marketplace", ["First CFTC-registered platform for as-generated energy, run as a Swap Execution Facility", "Screen-based trading of VPPAs, physical PPAs and project RECs"]],
    [I.hands, "Services", "Advisory", ["Settlement forecasting, quarterly reviews and custom analysis", "Invoice auditing caught $2M+ of client settlement errors last year"]],
  ];
  prods.forEach(([img, name, kind, pts], i) => {
    const x = 0.5 + i * 3.05;
    card(s, x, 1.3, 2.85, 3.6, name + " card");
    circle(s, x + 0.2, 1.45, 0.65, C.accent1, img, name);
    txt(s, name, { x: x + 1.0, y: 1.48, w: 1.75, h: 0.35, fontSize: 18, bold: true, fontFace: "Cambria", color: C.text2, objectName: name + " name" });
    txt(s, kind, { x: x + 1.0, y: 1.83, w: 1.75, h: 0.3, fontSize: 12, italic: true, color: C.accent4, objectName: name + " kind" });
    txt(s, pts.map((p, j) => ({ text: p, options: { bullet: true, breakLine: j < pts.length - 1 } })), { x: x + 0.2, y: 2.3, w: 2.5, h: 2.5, fontSize: 13, paraSpaceAfter: 8, valign: "top", objectName: name + " points" });
  });
  s.addNotes("CleanTrade is operated by the regulated subsidiary REsurety Markets LLC; Sinead signs its CFTC filings as COO. CleanSight and CleanTrade are designed to work together: model in CleanSight, execute in CleanTrade.");

  // 5 Customers
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "The business" });
  s.addText("Who buys from them", { placeholder: "title" });
  [[I.bldg, "Corporate buyers", "Companies buying clean power to hit climate goals, such as Meta"], [I.solar, "Developers and sellers", "Project owners pricing and hedging output, such as Invenergy"], [I.coins, "Investors", "Funds valuing projects and managing risk, such as HASI"], [I.build, "Traders", "Firms adding liquidity on CleanTrade, such as early adopters Cargill and Mercuria"]].forEach(([img, h, d], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 0.5 + col * 4.6, y = 1.35 + row * 1.75;
    card(s, x, y, 4.4, 1.55, h + " card");
    circle(s, x + 0.2, y + 0.42, 0.7, C.background1, img, h);
    txt(s, h, { x: x + 1.1, y: y + 0.25, w: 3.1, h: 0.4, fontSize: 17, bold: true, fontFace: "Cambria", color: C.text2, objectName: h + " heading" });
    txt(s, d, { x: x + 1.1, y: y + 0.65, w: 3.1, h: 0.75, fontSize: 13, valign: "top", objectName: h + " text" });
  });
  s.addNotes("Customer examples: Meta, Invenergy, HASI from the About page. Cargill and Mercuria executed the first transaction on CleanTrade as early adopters (REsurety blog).");

  // 6 Momentum
  pres.addSection({ title: "Momentum and people" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Momentum and people" });
  s.addText("2026 momentum", { placeholder: "title" });
  s.addShape(pres.shapes.LINE, { x: 0.8, y: 2.35, w: 8.4, h: 0, line: { color: C.accent5, width: 3 }, objectName: "Timeline line" });
  [["Mar 2026", "S&P Global Platts launches PPA price assessments built on CleanTrade data"], ["Q3 2026", "CleanTrade hosts the first exchange-executed virtual PPAs, including one by Akamai"], ["Oct 2026", "Publishes its Q3 State of the Clean Energy Offtake Market report"]].forEach(([d, t], i) => {
    const x = 0.8 + i * 2.9;
    s.addShape(pres.shapes.OVAL, { x: x - 0.12, y: 2.23, w: 0.24, h: 0.24, fill: { color: C.accent2 }, line: { color: C.accent2 }, objectName: "Milestone dot " + (i + 1) });
    txt(s, d, { x: x - 0.12, y: 1.55, w: 2.6, h: 0.5, fontSize: 20, bold: true, fontFace: "Cambria", color: C.accent1, objectName: "Milestone date " + (i + 1) });
    txt(s, t, { x: x - 0.12, y: 2.7, w: 2.6, h: 1.4, fontSize: 14, valign: "top", objectName: "Milestone text " + (i + 1) });
  });
  txt(s, "Why it matters: CleanTrade is becoming market infrastructure, the pricing reference for the US PPA market.", { x: 0.5, y: 4.3, w: 9.0, h: 0.6, fontSize: 14, italic: true, color: C.text2, objectName: "Momentum takeaway" });
  s.addNotes("Sources: S&P Global press release (Mar 3, 2026); REsurety intelligence posts on the first exchange-executed VPPAs and the Q3 offtake report (Oct 2026).");

  // 7 Leadership
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Momentum and people" });
  s.addText("Who runs it", { placeholder: "title" });
  const people = [["Lee Taylor", "Founder and CEO", "Founded REsurety in 2012. Tuck MBA."], ["Sinéad Barry-O'Brien", "COO (your call)", "COO since 2021. Ex-Head of Global Ops at Soroco, an automation company."], ["Chris Prince", "CTO", "Leads engineering, research and product. Joined 2022."], ["Raul Dary", "VP, Customer Experience", "Runs the commercial team. Ex-S&P Global."], ["Owen Glubiak", "VP, Market Development", "Leads CleanTrade's commercial side."]];
  people.forEach(([n, r, d], i) => {
    const col = i < 3 ? i : i - 3, row = i < 3 ? 0 : 1;
    const x = row === 0 ? 0.5 + col * 3.05 : 2.05 + col * 3.05, y = 1.3 + row * 1.85;
    const hi = i === 1;
    card(s, x, y, 2.85, 1.65, n + " card", hi ? C.accent1 : C.background2);
    circle(s, x + 0.15, y + 0.15, 0.5, hi ? C.background1 : C.background1, I.user, n);
    txt(s, n, { x: x + 0.75, y: y + 0.15, w: 2.0, h: 0.3, fontSize: 14, bold: true, color: hi ? C.background1 : C.text2, objectName: n + " name" });
    txt(s, r, { x: x + 0.75, y: y + 0.45, w: 2.0, h: 0.3, fontSize: 11, italic: true, color: hi ? C.background2 : C.accent4, objectName: n + " role" });
    txt(s, d, { x: x + 0.15, y: y + 0.8, w: 2.55, h: 0.75, fontSize: 12, color: hi ? C.background1 : C.text1, valign: "top", objectName: n + " bio" });
  });
  s.addNotes("Also relevant: Andrea Black, COO of Matrix VC, is Lee Taylor's wife. Amy Villeneuve introduced Justin to both; Andrea knows about this call. Don't raise it first.");

  // 8 Finance angle
  pres.addSection({ title: "For your call" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "For your call" });
  s.addText("Where finance and AI fit", { placeholder: "title" });
  const fits = [["75 people, no finance team", "Finance likely sits with the COO and outside accountants. A fractional, AI-first finance lead fills the gap without a team of five."], ["A regulated subsidiary", "CleanTrade runs as a CFTC-registered SEF. Ask who owns its financial reporting and controls."], ["Data-heavy operations", "Settlement and invoice auditing work is the same shape as a close: pull, reconcile, flag exceptions, approve."], ["AI is already in the product", "Agentic search and AI-assisted settlement data. Sinéad wants the same leverage inside operations and finance."]];
  fits.forEach(([h, d], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 0.5 + col * 4.6, y = 1.3 + row * 1.8;
    card(s, x, y, 4.4, 1.6, h + " card");
    circle(s, x + 0.2, y + 0.2, 0.5, C.accent1, I.check, h);
    txt(s, h, { x: x + 0.85, y: y + 0.22, w: 3.4, h: 0.45, fontSize: 16, bold: true, fontFace: "Cambria", color: C.text2, objectName: h + " heading" });
    txt(s, d, { x: x + 0.2, y: y + 0.8, w: 4.0, h: 0.75, fontSize: 13, valign: "top", objectName: h + " text" });
  });
  s.addNotes("These are hypotheses to test with questions, not facts to state. Do not assert their CFTC reporting obligations; ask who handles them.");

  // 9 Closing
  s = pres.addSlide({ masterName: "DARK_TITLE", sectionTitle: "For your call" });
  s.addImage({ data: I.q, x: 0.6, y: 0.75, w: 0.55, h: 0.55, objectName: "Question icon" });
  s.addText("Questions to ask Sinéad", { placeholder: "title" });
  s.addText([
    { text: "Who owns finance today, and how long does the close take?", options: { bullet: true, breakLine: true } },
    { text: "Who builds the budget, forecast and board numbers?", options: { bullet: true, breakLine: true } },
    { text: "Where would AI agents save the most time first?", options: { bullet: true, breakLine: true } },
    { text: "Is a raise, debt or audit coming in the next year?", options: { bullet: true } },
  ], { isTextBox: true, x: 0.6, y: 2.95, w: 8.8, h: 2.0, fontSize: 17, color: C.background1, paraSpaceAfter: 6, valign: "top", margin: 0, objectName: "Question list" });
  s.addNotes("Close the call by proposing a follow-up where Sinead walks you through how finance runs today, then send a one-page proposal: a 2 to 3 week paid diagnostic, then a fractional Head of Finance retainer.");

  const out = "/home/user/Training/deliverables/REsurety Briefing.pptx";
  await pres.writeFile({ fileName: out });
  await applyTheme(out, THEME);
  console.log("written");
})();
