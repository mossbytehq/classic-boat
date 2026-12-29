// Concept demo. Parts and part numbers are samples; catalog pages are the real ones on classicboatconnection.com.
const $ = id => document.getElementById(id);
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const SITE = 'https://www.classicboatconnection.com/';

/* ---------- Data ---------- */
// spot: position on the deck photo in %, flip: label sits left of the point
const CATS = [
  { id: 'deck', name: 'Deck hardware', spot: [63.9, 10], flip: true },
  { id: 'hatch', name: 'Hatches and trim', spot: [55.5, 28], flip: true },
  { id: 'seams', name: 'Caulk, epoxy and bungs', spot: [15, 47] },
  { id: 'lights', name: 'Lights and electrical', spot: [43.4, 46] },
  { id: 'finish', name: 'Varnish, stain and paint', spot: [86, 52], flip: true },
  { id: 'glass', name: 'Windshields', spot: [66, 72.4], flip: true },
  { id: 'inside', name: 'Flooring and interior', spot: [22, 87.5] },
  { id: 'dash', name: 'Dash and controls', spot: [60.5, 95], flip: true },
  { id: 'engine', name: 'Engine and fuel' },
  { id: 'under', name: 'Props and shafts' },
  { id: 'fast', name: 'Screws and bolts' },
  { id: 'flags', name: 'Flags, decals and hats' }
];
// Demo IDs are invented. Their first two digits are the real catalog page
const PARTS = [
  ['S-1501', 'deck', 'Bow and stern flag poles', 'staff flagpole'],
  ['S-1502', 'deck', 'Bow chocks', 'fairlead rope line'],
  ['S-1503', 'deck', 'Deck cleats', 'mooring tie'],
  ['S-1504', 'deck', 'Stern deck sockets', 'pole base'],
  ['S-1505', 'deck', 'Braided dock lines', 'rope mooring'],
  ['S-1701', 'deck', 'Lifting rings', 'liftrings hoist'],
  ['S-1601', 'deck', 'Step pads and frames', 'tread'],
  ['S-1506', 'hatch', 'Hatch supports', 'engine box lid stay'],
  ['S-2001', 'hatch', 'Hatch binding', 'edge trim'],
  ['S-2002', 'hatch', 'Piano hinge', 'engine cover lid'],
  ['S-2003', 'hatch', 'Stem bead', 'bow cutwater trim'],
  ['S-1507', 'lights', 'Bow light and lens', 'navigation running red green'],
  ['S-1508', 'lights', 'Stern light fixture', 'navigation running pole'],
  ['S-1509', 'lights', 'Replacement light bulbs', 'lamp 6 volt 12 volt'],
  ['S-1602', 'lights', 'Classic-style wire', 'wiring cable harness'],
  ['S-2004', 'lights', 'Bilge pump, 6 or 12 volt', 'water drain'],
  ['S-2005', 'lights', 'Bilge blower', 'vent fan fumes'],
  ['S-0801', 'finish', 'Epifanes gloss varnish', 'clear coat brightwork'],
  ['S-0802', 'finish', 'Epifanes Wood Finish Gloss', 'varnish brightwork'],
  ['S-0803', 'finish', 'Natural bristle varnish brush', 'epifanes'],
  ['S-0401', 'finish', 'Chris-Craft mahogany filler stain', 'interlux color wood'],
  ['S-0402', 'finish', 'Hard racing bronze bottom paint', 'copper antifouling pettit'],
  ['S-0403', 'finish', 'Bootstripe paint', 'waterline boot stripe'],
  ['S-0404', 'finish', 'Bilge paint, mahogany or gray', 'grey'],
  ['S-0501', 'seams', 'Mahogany bungs', 'plug screw hole wood'],
  ['S-0502', 'seams', 'Deck seam caulk', 'sikaflex caulking sealant white line'],
  ['S-0503', 'seams', 'Wood putty', 'famowood filler'],
  ['S-0601', 'seams', 'Clear penetrating epoxy sealer', 'cpes smiths rot'],
  ['S-1603', 'glass', 'Windshield brackets', 'windscreen frame'],
  ['S-1604', 'glass', 'Windshield rubber and gasket', 'windscreen seal weatherstrip'],
  ['S-0101', 'inside', 'Classic-style flooring', 'linoleum floor mat'],
  ['S-0102', 'inside', 'Crash pad', 'dash cushion'],
  ['S-1605', 'inside', 'Black alligator vinyl', 'upholstery seat'],
  ['S-1606', 'dash', 'Push-pull switch', 'knob light'],
  ['S-1702', 'dash', 'Starter button', 'ignition push'],
  ['S-1703', 'dash', 'Steering wheel horn button', 'center cap'],
  ['S-2201', 'dash', 'Steering wheel', 'helm'],
  ['S-1402', 'dash', 'Tachometer cable', 'tach gauge'],
  ['S-1403', 'dash', 'Choke cable', 'control'],
  ['S-1401', 'engine', 'Water pump and impeller', 'impellor cooling raw'],
  ['S-1201', 'engine', 'Mechanical fuel pump', 'gas gasoline ac'],
  ['S-1202', 'engine', 'Fuel sending unit', 'gas tank sender gauge'],
  ['S-1203', 'engine', 'Engine gasket set', 'head seal'],
  ['S-1204', 'engine', 'Exhaust elbow', 'riser manifold'],
  ['S-1205', 'engine', '12 volt generator', 'charging upgrade'],
  ['S-1301', 'engine', 'Zenith carburetor kit', 'carb rebuild carburettor'],
  ['S-1302', 'engine', 'Electronic ignition kit', 'pertronix points distributor'],
  ['S-1303', 'engine', 'Ignition coil', 'spark tune-up'],
  ['S-1607', 'engine', 'Gas cap and chain', 'fuel filler'],
  ['S-1801', 'under', 'Propeller', 'prop wheel'],
  ['S-1802', 'under', 'Prop shaft and coupler', 'propeller driveshaft'],
  ['S-1803', 'under', 'Strut bearing', 'cutless cutlass'],
  ['S-1804', 'under', 'Flax packing', 'stuffing box shaft seal'],
  ['S-0201', 'fast', 'Silicon bronze wood screws', 'frearson fastener plank'],
  ['S-0202', 'fast', 'Chrome screws', 'trim fastener'],
  ['S-0301', 'fast', 'Silicon bronze carriage bolts', 'fastener nut washer'],
  ['S-0302', 'fast', 'Finishing washers', 'fastener'],
  ['S-0103', 'flags', 'Yacht ensign', 'flag american'],
  ['S-0104', 'flags', 'Pennants and burgees', 'flag chris-craft'],
  ['S-0105', 'flags', 'Hull decals', 'sticker lettering chris-craft'],
  ['S-2202', 'flags', 'Classic runabout hat', 'cap gift']
].map(([no, cat, name, words]) => ({ no, cat, name, words, page: +no.slice(2, 4) }));

const PAGES = [
  [1, 'Flooring, decals, pennants and ensigns', 'flooring_flags_pennants.pdf', 'crash pad burgees'],
  [2, 'Screws and driver bits', 'screws_driver_bits.pdf', 'silicon bronze chrome statuary frearson drill'],
  [3, 'Bolts, nuts, washers and nails', 'bolts_washers_nut_nails_fasteners.pdf', 'silicon bronze carriage strut cylinder head studs'],
  [4, 'Stains, bottom paint and enamels', 'paint_stain_stripper.pdf', 'interlux sandusky pettit primer bilge sealer tape bootstripe stripper century garwood'],
  [5, 'Bungs, caulk and wood putty', 'caulk_famowood_bungs.pdf', 'mahogany countersink sikaflex famowood life git-rot'],
  [6, 'Epoxy sealers and fillers', "Smith's_CPES%20Clear%20Penetrating%20Epoxy%20Sealer_3M5200_Interprotect.pdf", 'smiths cpes 3m 5200 respirator barrier coat solvent'],
  [7, 'Sanding and varnishing directions', 'sandpaper_tips.pdf', 'sandpaper sanding boards staining'],
  [8, 'Epifanes varnish and brushes', 'Epifanes_varnish_wood_finish.pdf', 'thinner accelerator easy-flow bristle'],
  [9, 'Epifanes rollers and yacht enamel', 'Epifanes_paint_rapidcoat_matt.pdf', 'matte rubbed effect rapidclear rapid coat tray'],
  [11, 'Chris-Craft manuals', 'Chris%20Craft%20Manuals.pdf', 'book'],
  [12, 'Fuel pumps, gaskets and generators', 'fuel_pumps_gaskets_elbows_generators_starters_spark_plug_wire_sets_engine_parts.pdf', 'sending unit exhaust elbow rope starter spark plug wire'],
  [13, 'Tune-up parts and carburetor kits', 'tune_up_parts_distributors.pdf', 'zenith carter rochester distributor pertronix ignition coil'],
  [14, 'Water pumps and cables', 'water_pumps_tach_&_choke_cables_Chris_Craft_chrome_logos_motor_mounts.pdf', 'impeller grease tach reverse adaptor choke fuel water separator transmission oil seal motor mounts valve cover'],
  [15, 'Poles, lights, chocks and cleats', 'bow_stern_poles_fixtures_lights_deck_sockets_cleats_chocks.pdf', 'bow stern bulb socket dock line hatch support lens'],
  [16, 'Windshield parts, step pads and trim', 'windshield_brackets_gasket_rubber_step_pads_frames_Continental_letters_trim.pdf', 'rubber gasket arrows alligator vinyl switch gas cap chain wire continental capri'],
  [17, 'Manifolds, switches and hull tags', 'manifolds_switches_stanchions_engine_tags_lift_rings.pdf', 'exhaust horn button starter wave emblem lens liftring engine'],
  [18, 'Props, shafts and bearings', 'underwater_gear_props_rudders_couplers.pdf', 'propeller coupler puller strut flax packing rudder'],
  [19, 'West System products', 'west_system_trailers.pdf', 'epoxy'],
  [20, 'Hatch binding, bilge pumps and thru-hulls', 'bilge_pumps_hatch_binding_stem_bead_stainless_steel_trim_boat_dolly.pdf', 'piano hinge stem bead blower dock lines dolly'],
  [22, 'Hats, steering wheels and registration letters', 'slippers_hats_caps_license_numbers_boat_prints_steering_wheels.pdf', 'license numbers slippers prints'],
  [23, 'Index, returns and warranty policy', 'index_return_policy.pdf', 'buying selling']
  // Page 25 (engine manuals) is left out: its link on the current site returns "not found"
].map(([no, title, file, words]) => ({ no, title, url: SITE + file, words }));
const pageUrl = n => PAGES.find(p => p.no === n).url;
const catName = id => CATS.find(c => c.id === id).name;

/* ---------- Search: forgives plurals, spacing in numbers and small typos ---------- */
const words = s => s.toLowerCase().replace(/['’]/g, '').split(/[^a-z0-9]+/).filter(Boolean);
const stem = w => w.length > 3 ? w.replace(/(?<=[^s])s$/, '') : w;
function near(a, b, max) { // edit distance, stops early
  if (Math.abs(a.length - b.length) > max) return false;
  let row = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] !== b[j - 1]));
    if (Math.min(...next) > max) return false;
    row = next;
  }
  return row[b.length] <= max;
}
const STOP = new Set(['for', 'the', 'a', 'an', 'my', 'of', 'and', 'or', 'to', 'part', 'parts', 'boat']);
function wordScore(q, list) {
  let best = 0;
  for (const w of list) {
    if (w === q) return 4;
    if (w.startsWith(q)) best = Math.max(best, 3);
    else if (q.length >= 4 && w.includes(q)) best = Math.max(best, 2);
    else if (q.length >= 5 && near(q, w, q.length >= 8 ? 2 : 1)) best = Math.max(best, 1);
  }
  return best;
}
function score(query, name, extra, number) {
  query = query.replace(/\bdemo\s*id\b/i, '');
  const digits = query.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (number && /^s?\d{2,4}$/.test(digits)) return number.replace(/\D/g, '').startsWith(digits.replace('s', '')) ? 50 : 0;
  let qs = words(query).map(stem);
  const useful = qs.filter(w => !STOP.has(w));
  if (useful.length) qs = useful;
  if (!qs.length) return 0;
  const n = words(name).map(stem), x = words(extra).map(stem);
  let total = 0;
  for (const q of qs) {
    const s = Math.max(wordScore(q, n) * 3, wordScore(q, x));
    if (!s) return 0;
    total += s;
  }
  return total;
}
const searchParts = (query, cat = '') => PARTS
  .filter(p => !cat || p.cat === cat)
  .map(p => ({ p, s: query.trim() ? score(query, p.name, p.words + ' ' + catName(p.cat), p.no) : 1 }))
  .filter(r => r.s).sort((a, b) => b.s - a.s).map(r => r.p);
const searchPages = query => PAGES.map(p => ({ p, s: score(query, p.title, p.words) })).filter(r => r.s).sort((a, b) => b.s - a.s).slice(0, 3).map(r => r.p);
function highlight(text, query) {
  const qs = words(query).map(stem).filter(w => w.length > 1 && !STOP.has(w));
  if (!qs.length) return esc(text);
  return text.split(new RegExp(`(${qs.join('|')})`, 'i')).map((t, i) => i % 2 ? `<mark>${esc(t)}</mark>` : esc(t)).join('');
}

/* ---------- Finder ---------- */
const state = { q: '', cat: '', all: false };
const FIRST = 7;
$('spots').innerHTML = CATS.filter(c => c.spot).map(c =>
  `<button type="button" class="spot${c.flip ? ' flip' : ''}" data-cat="${c.id}" style="left:${c.spot[0]}%;top:${c.spot[1]}%" aria-label="${c.name}"><i></i><b>${c.name}</b></button>`).join('');
$('cats').innerHTML = CATS.map(c => `<button type="button" class="cat min-h-12 bg-paper px-3.5 py-2 text-left text-base font-medium leading-tight transition-colors" data-cat="${c.id}">${c.name}</button>`).join('');

function render() {
  const found = searchParts(state.q, state.cat);
  const q = state.q.trim();
  const shown = state.all ? found : found.slice(0, FIRST);
  document.querySelectorAll('[data-cat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cat === state.cat));
  $('clear').hidden = !q && !state.cat;
  $('count').textContent = `${found.length} sample ${found.length === 1 ? 'part' : 'parts'}${state.cat ? ' in ' + catName(state.cat).toLowerCase() : ''}${q ? ` for “${q}”` : ''}`;
  $('list').innerHTML = shown.map(p => `
    <li class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 border-b border-rule py-4">
      <div>
        <h3 class="text-xl leading-snug">${highlight(p.name, state.q)}</h3>
        <p class="mt-1 flex flex-wrap gap-x-5 text-base"><span>Demo ID ${highlight(p.no, state.q)}</span><a class="inline-flex items-center gap-1.5 text-navy underline underline-offset-4" href="${esc(pageUrl(p.page))}"><svg class="icon" aria-hidden="true"><use href="#i-page"/></svg>Catalog page ${p.page}</a></p>
      </div>
      <button type="button" class="btn min-h-11 border border-mahogany px-4 text-base text-mahogany hover:bg-mahogany hover:text-paper" data-ask="${p.no}" aria-label="Ask about ${esc(p.name)}">Ask about it</button>
    </li>`).join('');
  $('more').hidden = found.length <= shown.length;
  $('more').textContent = `Show all ${found.length} parts`;

  // Nothing found: offer the real catalog page, then the staff
  const pages = !found.length && q ? searchPages(q) : [];
  $('pages').innerHTML = found.length ? '' : `
    <div class="py-7">
      <p class="font-display text-2xl font-medium">${state.cat && searchParts(q).length ? `Nothing in ${catName(state.cat).toLowerCase()}` : 'No sample part matches that'}</p>
      ${state.cat && searchParts(q).length ? `<button type="button" id="anyCat" class="mt-2 min-h-11 underline underline-offset-4">Search all categories for “${esc(q)}”</button>` : ''}
      ${pages.length ? `<p class="mt-3">These catalog pages mention it:</p><ul>${pages.map(p => `<li><a class="inline-flex min-h-11 items-center gap-2 text-navy underline underline-offset-4" href="${esc(p.url)}"><svg class="icon" aria-hidden="true"><use href="#i-page"/></svg>Page ${p.no}: ${esc(p.title)}</a></li>`).join('')}</ul>` : ''}
      <p class="mt-3 max-w-[48ch] leading-relaxed">Our staff find parts that aren't listed. Tell them about your boat and what you need.</p>
      <button type="button" id="askNone" class="btn mt-5 bg-mahogany text-paper hover:bg-deep">Ask our staff to find it</button>
    </div>`;
}
const setCat = id => { state.cat = state.cat === id ? '' : id; state.all = false; render(); };
$('spots').addEventListener('click', e => {
  const b = e.target.closest('[data-cat]'); if (!b) return;
  state.q = $('q').value = '';
  setCat(b.dataset.cat);
  if (state.cat && innerWidth < 1024) $('count').parentElement.scrollIntoView();
});
$('cats').addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (b) setCat(b.dataset.cat); });
$('q').addEventListener('input', e => { state.q = e.target.value; state.all = false; render(); });
$('clear').addEventListener('click', () => { Object.assign(state, { q: '', cat: '', all: false }); $('q').value = ''; render(); $('q').focus(); });
$('more').addEventListener('click', () => { state.all = true; render(); $('list').children[FIRST].querySelector('a').focus({ preventScroll: true }); });
$('list').addEventListener('click', e => { const b = e.target.closest('[data-ask]'); if (b) askAbout(PARTS.find(p => p.no === b.dataset.ask)); });
$('pages').addEventListener('click', e => {
  if (e.target.id === 'anyCat') { state.cat = ''; render(); $('q').focus(); }
  if (e.target.id === 'askNone') { if (state.q.trim() && !$('part').value.trim()) $('part').value = state.q.trim(); askAbout(null); }
});

/* ---------- Hero search with suggestions ---------- */
let active = -1;
const hero = $('heroQ'), box = $('suggest');
const closeSuggest = () => { box.classList.remove('open'); hero.setAttribute('aria-expanded', 'false'); hero.removeAttribute('aria-activedescendant'); active = -1; };
function openSuggest() {
  const hits = hero.value.trim() ? searchParts(hero.value).slice(0, 5) : [];
  if (!hits.length) return closeSuggest();
  active = -1; hero.removeAttribute('aria-activedescendant');
  box.innerHTML = hits.map((p, i) => `<li id="s${i}" role="option" aria-selected="false" data-no="${p.no}" class="flex min-h-12 cursor-pointer items-center justify-between gap-4 border-b border-rule px-4 py-2 last:border-0 hover:bg-[#F1E4C4]"><span>${highlight(p.name, hero.value)}</span><span class="shrink-0 text-base">Demo ID ${p.no}</span></li>`).join('');
  box.classList.add('open'); hero.setAttribute('aria-expanded', 'true');
}
function goSearch(q) {
  closeSuggest();
  Object.assign(state, { q, cat: '', all: false }); $('q').value = q; render();
  $('results').scrollIntoView(); $('q').focus({ preventScroll: true });
}
hero.addEventListener('input', openSuggest);
hero.addEventListener('focus', openSuggest);
hero.addEventListener('blur', closeSuggest);
hero.addEventListener('keydown', e => {
  const items = box.classList.contains('open') ? [...box.children] : [];
  if (e.key === 'Escape' && items.length) { e.preventDefault(); return closeSuggest(); }
  if (!items.length || !['ArrowDown', 'ArrowUp'].includes(e.key)) return;
  e.preventDefault();
  active = (active + (e.key === 'ArrowDown' ? 1 : -1) + items.length + (active < 0 && e.key === 'ArrowUp' ? 1 : 0)) % items.length;
  items.forEach((li, i) => li.setAttribute('aria-selected', i === active));
  hero.setAttribute('aria-activedescendant', 's' + active);
});
box.addEventListener('mousedown', e => { e.preventDefault(); const li = e.target.closest('[data-no]'); if (li) goSearch(li.dataset.no); });
$('heroSearch').addEventListener('submit', e => { e.preventDefault(); goSearch(active >= 0 ? box.children[active].dataset.no : hero.value.trim()); });

/* ---------- Request to staff ---------- */
let about = null;
function setAbout(p) { about = p; $('about').hidden = !p; $('aboutText').innerHTML = p ? `${esc(p.name)}, <span class="whitespace-nowrap">Demo ID ${p.no}</span>` : ''; }
function askAbout(p) { setAbout(p); check('part', true); (innerWidth < 1024 ? $('askForm') : $('ask').querySelector('h2')).scrollIntoView(); $('make').focus({ preventScroll: true }); }
$('aboutClear').addEventListener('click', () => { setAbout(null); $('part').focus(); });

const THIS_YEAR = new Date().getFullYear();
const RULES = {
  make: v => v ? '' : 'Enter the make, or “not sure”.',
  year: v => !v || (/^\d{4}$/.test(v) && +v >= 1880 && +v <= THIS_YEAR) ? '' : 'Enter four digits, like 1956, or leave it blank.',
  contact: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || (/^[\d\s().+-]+$/.test(v) && v.replace(/\D/g, '').length >= 10) ? '' : 'Enter an email address, or a phone number with area code.',
  part: v => v || about ? '' : 'Describe the part so staff know what to look for.'
};
function check(id, clearOnly) {
  const msg = RULES[id]($(id).value.trim());
  if (msg && clearOnly) return false;
  $(id + 'Err').textContent = msg;
  $(id).setAttribute('aria-invalid', !!msg);
  return !msg;
}
for (const id in RULES) {
  $(id).addEventListener('blur', () => { if ($(id).value.trim()) check(id); });
  $(id).addEventListener('input', () => check(id, true));
}
const summary = () => [
  ['Boat', [$('year').value, $('make').value, $('model').value].map(s => s.trim()).filter(Boolean).join(' ')],
  ['Part', about ? `${about.name}, Demo ID ${about.no} (catalog page ${about.page})` : ''],
  ['Description', $('part').value.trim()],
  ['Reply to', $('contact').value.trim()],
  ['Fit', 'Staff to confirm before any order'],
  ['Price and availability', 'Staff to confirm']
].filter(r => r[1]);
$('askForm').addEventListener('submit', e => {
  e.preventDefault();
  const bad = Object.keys(RULES).filter(id => !check(id));
  if (bad.length) return $(bad[0]).focus();
  $('summary').innerHTML = summary().map(([k, v]) => `<div class="grid gap-x-5 border-b border-rule py-3 sm:grid-cols-[11rem_minmax(0,1fr)]"><dt class="font-semibold">${k}</dt><dd class="whitespace-pre-line break-words">${esc(v)}</dd></div>`).join('');
  $('copy').querySelector('span').textContent = 'Copy request';
  $('review').showModal();
});
$('example').addEventListener('click', () => {
  setAbout(null);
  Object.assign($('make'), { value: 'Chris-Craft' }); $('model').value = 'Sportsman 17'; $('year').value = '1956';
  $('contact').value = 'owner@example.com';
  $('part').value = 'Chrome vent for the foredeck, about 4 inches long with two screw holes. The old one is cracked.';
  for (const id in RULES) check(id);
});
$('edit').addEventListener('click', () => $('review').close());
$('review').addEventListener('click', e => { if (e.target === $('review')) $('review').close(); });
$('copy').addEventListener('click', async () => {
  const label = $('copy').querySelector('span');
  try { await navigator.clipboard.writeText(summary().map(r => r.join(': ')).join('\n')); label.textContent = 'Copied'; }
  catch { label.textContent = "Couldn't copy. Select the text above."; }
});

/* ---------- Catalog pages ---------- */
$('pageList').innerHTML = PAGES.map(p => `<li class="border-b border-rule"><a class="grid min-h-12 grid-cols-[2rem_minmax(0,1fr)] items-center gap-2 py-2 underline-offset-4 hover:underline" href="${esc(p.url)}"><span class="font-display font-medium text-brass-dark">${p.no}</span><span>${esc(p.title)}</span></a></li>`).join('');

/* ---------- Mobile menu ---------- */
const menuOpen = () => $('menu').classList.contains('open');
const toggleMenu = open => {
  $('menu').classList.toggle('open', open);
  $('menuBtn').setAttribute('aria-expanded', open);
  $('menuBtn').ariaLabel = $('menuBtn').title = open ? 'Close menu' : 'Open menu';
};
$('menuBtn').addEventListener('click', () => toggleMenu(!menuOpen()));
document.addEventListener('click', e => { if (menuOpen() && !e.target.closest('#menuBtn') && (e.target.closest('a') || !e.target.closest('#menu'))) toggleMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menuOpen()) { toggleMenu(false); $('menuBtn').focus(); } });

render();
