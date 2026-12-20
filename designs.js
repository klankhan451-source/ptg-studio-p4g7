/*
 * ============================================================
 *  Party Games Studio Pro — design presets
 * ============================================================
 *  Each preset is a complete coordinated look: palette, border
 *  style and font pairing. One preset applies across the whole
 *  pack — front cover, every game card, host guide, award
 *  certificates and back cover ("one-click theme sync").
 *  Field shape intentionally matches the Songlap design-system
 *  convention used across our tools.
 * ============================================================
 */
'use strict';

var PTG_DESIGNS = [
  {
    id: 'boho', name: 'Boho Chic',
    blurb: 'Terracotta, sand & sage — showers, Galentine’s, garden parties',
    pageBg: '#f7efe4', cardBg: '#fffaf1', headerBg: '#b4622d', headerText: '#fdf3e3',
    cellBg: '#ffffff', cellAlt: '#f5ead8', cellText: '#5a4030', cellBorder: '#d3ab84',
    accent: '#a3a380', freeBg: '#f0dfc2', borderStyle: 'double', radius: 12,
    headerFont: '"Palatino Linotype", "Book Antiqua", Georgia, serif',
    cellFont: 'Georgia, "Times New Roman", serif'
  },
  {
    id: 'goldluxe', name: 'Gold Luxe',
    blurb: 'Black, ivory & gold — bridal, milestone birthdays, New Year',
    pageBg: '#f5efe2', cardBg: '#fffdf6', headerBg: '#191919', headerText: '#f3d27a',
    cellBg: '#ffffff', cellAlt: '#f7efdb', cellText: '#2b2b2b', cellBorder: '#c9a227',
    accent: '#b98a1d', freeBg: '#f7e7bd', borderStyle: 'double', radius: 6,
    headerFont: 'Georgia, "Times New Roman", serif',
    cellFont: 'Georgia, "Times New Roman", serif'
  },
  {
    id: 'minimal', name: 'Minimal Modern',
    blurb: 'White, charcoal & one clean accent — modern hosts, office parties',
    pageBg: '#f4f4f5', cardBg: '#ffffff', headerBg: '#23272e', headerText: '#ffffff',
    cellBg: '#ffffff', cellAlt: '#f1f2f4', cellText: '#23272e', cellBorder: '#c8ccd2',
    accent: '#e4572e', freeBg: '#fdeee7', borderStyle: 'solid', radius: 4,
    headerFont: '"Segoe UI", Arial, sans-serif',
    cellFont: '"Segoe UI", Arial, sans-serif'
  },
  {
    id: 'retro', name: 'Retro Party',
    blurb: 'Warm cream, rust & teal — Christmas, reunions, 70s nights',
    pageBg: '#f6e8d4', cardBg: '#fff8ea', headerBg: '#8c3b1d', headerText: '#ffe9c9',
    cellBg: '#fffdf4', cellAlt: '#fbeed3', cellText: '#5e2c14', cellBorder: '#c98d5f',
    accent: '#1f6f6b', freeBg: '#ffd98a', borderStyle: 'double', radius: 8,
    headerFont: '"Courier New", ui-monospace, monospace',
    cellFont: 'Georgia, serif'
  },
  {
    id: 'floral', name: 'Floral Garden',
    blurb: 'Sage & muted gold with delicate frames — showers, spring weddings',
    pageBg: '#f4f1ea', cardBg: '#fffefb', headerBg: '#5d7052', headerText: '#f7efdc',
    cellBg: '#ffffff', cellAlt: '#f3efe4', cellText: '#44503e', cellBorder: '#b3bfa5',
    accent: '#a8873a', freeBg: '#efe6cd', borderStyle: 'floral', radius: 10,
    headerFont: '"Palatino Linotype", "Book Antiqua", Georgia, serif',
    cellFont: '"Palatino Linotype", "Book Antiqua", Georgia, serif'
  },
  {
    id: 'rustic', name: 'Rustic Kraft',
    blurb: 'Kraft paper, twine browns — barn weddings, Thanksgiving, reunions',
    pageBg: '#efe3cd', cardBg: '#f8efdb', headerBg: '#6d4c2f', headerText: '#f8efdb',
    cellBg: '#fdf6e3', cellAlt: '#f1e2c4', cellText: '#4c3320', cellBorder: '#b08c5a',
    accent: '#8a3324', freeBg: '#ecd9ae', borderStyle: 'dashed', radius: 4,
    headerFont: 'Georgia, "Times New Roman", serif',
    cellFont: '"Segoe UI", Arial, sans-serif'
  },
  {
    id: 'pastelbaby', name: 'Pastel Baby',
    blurb: 'Soft rainbow pastels, rounded & gentle — baby showers, kids’ birthdays',
    pageBg: '#fdf3f8', cardBg: '#ffffff', headerBg: '#7d9dbd', headerText: '#ffffff',
    cellBg: '#fff7fb', cellAlt: '#eef7ff', cellText: '#5b4a5e', cellBorder: '#f2b8d0',
    accent: '#e56aa0', freeBg: '#ffe98a', borderStyle: 'rounded', radius: 14,
    headerFont: '"Comic Sans MS", "Segoe UI Rounded", "Trebuchet MS", sans-serif',
    cellFont: '"Comic Sans MS", "Trebuchet MS", sans-serif'
  },
  {
    id: 'royalnavy', name: 'Royal Navy',
    blurb: 'Navy, white & silver — graduations, formal dinners, corporate',
    pageBg: '#edf1f7', cardBg: '#ffffff', headerBg: '#16283f', headerText: '#e8eef7',
    cellBg: '#ffffff', cellAlt: '#e8eef7', cellText: '#16283f', cellBorder: '#7f9cc4',
    accent: '#b08d2f', freeBg: '#d7e9ff', borderStyle: 'solid', radius: 4,
    headerFont: '"Segoe UI", Arial, sans-serif',
    cellFont: '"Segoe UI", Arial, sans-serif'
  },
  {
    id: 'tropical', name: 'Tropical',
    blurb: 'Palm greens & sunset coral — summer birthdays, bachelorettes',
    pageBg: '#e9f6ef', cardBg: '#fffef7', headerBg: '#0e7a5f', headerText: '#eafff5',
    cellBg: '#ffffff', cellAlt: '#e2f2e4', cellText: '#173f35', cellBorder: '#8fc9a8',
    accent: '#ff6f59', freeBg: '#ffe3a3', borderStyle: 'solid', radius: 12,
    headerFont: '"Trebuchet MS", "Segoe UI", sans-serif',
    cellFont: '"Segoe UI", Arial, sans-serif'
  },
  {
    id: 'circus', name: 'Vintage Circus',
    blurb: 'Big-top red & cream, poster type — kids’ birthdays, carnivals, fairs',
    pageBg: '#f9efdc', cardBg: '#fffaf0', headerBg: '#a31621', headerText: '#ffedb8',
    cellBg: '#fffdf6', cellAlt: '#fbeed3', cellText: '#4a1f1f', cellBorder: '#c98d5f',
    accent: '#1d5c99', freeBg: '#ffd23e', borderStyle: 'double', radius: 8,
    headerFont: 'Georgia, "Times New Roman", serif',
    cellFont: '"Segoe UI", Arial, sans-serif'
  },
  {
    id: 'roseblush', name: 'Rose Blush',
    blurb: 'Blush pink & rose gold — bridal showers, Valentine’s, Galentine’s',
    pageBg: '#fdf0f3', cardBg: '#fffafd', headerBg: '#b0526b', headerText: '#fff3f6',
    cellBg: '#ffffff', cellAlt: '#fbe9ee', cellText: '#5e2a38', cellBorder: '#e3a8b8',
    accent: '#c48b3a', freeBg: '#ffe3ec', borderStyle: 'double', radius: 14,
    headerFont: '"Palatino Linotype", "Book Antiqua", Georgia, serif',
    cellFont: 'Georgia, "Times New Roman", serif'
  },
  {
    id: 'inksaver', name: 'Ink Saver',
    blurb: 'White background, crisp outlines — bulk printing, classrooms, churches',
    pageBg: '#ffffff', cardBg: '#ffffff', headerBg: '#ffffff', headerText: '#111111',
    cellBg: '#ffffff', cellAlt: '#ffffff', cellText: '#111111', cellBorder: '#555555',
    accent: '#111111', freeBg: '#eeeeee', borderStyle: 'solid', radius: 2,
    headerFont: 'Arial, Helvetica, sans-serif',
    cellFont: 'Arial, Helvetica, sans-serif'
  },
  {
    id: 'halloween', name: 'Halloween Spooktacular',
    blurb: 'Cute-spooky pumpkins & ghosts — Halloween parties & get-togethers',
    pageBg: '#fff8ec', cardBg: '#fffdf6', headerBg: '#e88932', headerText: '#fff8ec',
    cellBg: '#ffffff', cellAlt: '#fdeeda', cellText: '#2b2b2b', cellBorder: '#d9b48f',
    accent: '#9b7ede', freeBg: '#dcebd9', borderStyle: 'dotted', radius: 12,
    headerFont: '"Trebuchet MS", "Segoe UI", sans-serif',
    cellFont: '"Segoe UI", Arial, sans-serif'
  },
  {
    id: 'valentine', name: 'Valentine\u2019s Sweetheart',
    blurb: 'Cherry red & blush hearts — Valentine\u2019s & Galentine\u2019s parties, showers',
    pageBg: '#fff9f4', cardBg: '#fffdfb', headerBg: '#c94b59', headerText: '#fff5f6',
    cellBg: '#ffffff', cellAlt: '#fdeef1', cellText: '#57222b', cellBorder: '#d99ba8',
    accent: '#c94b59', freeBg: '#f6d6dc', borderStyle: 'double', radius: 12,
    headerFont: '"Palatino Linotype", "Book Antiqua", Georgia, serif',
    cellFont: 'Georgia, "Times New Roman", serif'
  },
  {
    id: 'coquette', name: 'Coquette Pink Bow',
    blurb: 'Satin bows & ballet pink — bridal & baby showers, birthdays',
    pageBg: '#ffffff', cardBg: '#ffffff', headerBg: '#f4c2d7', headerText: '#3a3537',
    cellBg: '#ffffff', cellAlt: '#fdf0f5', cellText: '#3a3537', cellBorder: '#e89eb8',
    accent: '#d87a9e', freeBg: '#fbe3ee', borderStyle: 'double', radius: 14,
    headerFont: '"Palatino Linotype", "Book Antiqua", Georgia, serif',
    cellFont: 'Georgia, "Times New Roman", serif'
  },
  {
    id: 'holidayplaid', name: 'Holiday Plaid Christmas',
    blurb: 'Cranberry, pine & gold plaid cheer — Christmas & holiday parties',
    pageBg: '#ffffff', cardBg: '#ffffff', headerBg: '#c83e3b', headerText: '#fff7ea',
    cellBg: '#ffffff', cellAlt: '#f2f6f1', cellText: '#2e4438', cellBorder: '#b9cdbd',
    accent: '#2e5a44', freeBg: '#f3e3b3', borderStyle: 'double', radius: 8,
    headerFont: 'Georgia, "Times New Roman", serif',
    cellFont: '"Segoe UI", Arial, sans-serif'
  }
];

function ptgDesignById(id) {
  for (var i = 0; i < PTG_DESIGNS.length; i++) {
    if (PTG_DESIGNS[i].id === id) return PTG_DESIGNS[i];
  }
  return PTG_DESIGNS[0];
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PTG_DESIGNS: PTG_DESIGNS, ptgDesignById: ptgDesignById };
}

/* ---------- Category design system: unlimited shuffle / regenerate ----------
   12 categories x continuous hues x saturation/lightness x accent shifts
   x fonts x motifs x borders x radii x names = effectively unlimited
   combinations. Every Build can shuffle a fresh design (toggle in UI).
   A seed reproduces the exact same design in the same category. */
var PTG_DESIGN_CATEGORIES = [
  { id:'royal-gold-emerald', name:'Royal Gold Emerald', icon:'👑', hue:[142,168], sat:[55,85], light:[24,36], shift:[78,112], paper:[42,52], gradient:'linear-gradient(120deg,#043f2e,#10b981 55%,#c9a227)', motifs:['👑','✿','❀','♛','🌿'], borders:['double','solid'], radius:[14,24], fonts:['Georgia, "Times New Roman", serif','"Palatino Linotype", "Book Antiqua", Georgia, serif'] },
  { id:'floral-garden', name:'Floral Garden', icon:'🌸', hue:[300,350], sat:[45,80], light:[34,48], shift:[95,150], paper:[330,350], gradient:'linear-gradient(120deg,#ec4899,#f9a8d4 55%,#22c55e)', motifs:['🌸','🌷','🌺','✿','🦋'], borders:['double','dotted','solid'], radius:[16,28], fonts:['"Palatino Linotype", "Book Antiqua", Georgia, serif','Georgia, "Times New Roman", serif'] },
  { id:'rainbow-party', name:'Rainbow Party', icon:'🌈', hue:[0,360], sat:[65,95], light:[32,48], shift:[110,190], paper:[0,360], gradient:'linear-gradient(90deg,#ef4444,#f59e0b,#facc15,#22c55e,#06b6d4,#8b5cf6,#ec4899)', motifs:['🌈','🎉','🎈','⭐','🎊'], borders:['solid','dashed','double'], radius:[12,28], fonts:['"Trebuchet MS", "Segoe UI", sans-serif','Verdana, Geneva, sans-serif'] },
  { id:'pastel-chatgpt', name:'Pastel ChatGPT', icon:'💬', hue:[190,300], sat:[35,65], light:[38,52], shift:[55,110], paper:[200,300], gradient:'linear-gradient(120deg,#a5b4fc,#f9a8d4 55%,#6ee7b7)', motifs:['💬','✨','🫧','☁️','💡'], borders:['solid'], radius:[20,32], fonts:['"Segoe UI", Arial, sans-serif','"Trebuchet MS", "Segoe UI", sans-serif'] },
  { id:'jewel-tones', name:'Jewel Tones', icon:'💎', hue:[250,340], sat:[55,90], light:[26,40], shift:[70,140], paper:[260,320], gradient:'linear-gradient(120deg,#581c87,#be123c 55%,#0f766e)', motifs:['💎','🔮','✦','👑','🌙'], borders:['double','solid'], radius:[10,22], fonts:['Georgia, "Times New Roman", serif','"Palatino Linotype", Georgia, serif'] },
  { id:'ocean-breeze', name:'Ocean Breeze', icon:'🌊', hue:[185,225], sat:[55,90], light:[30,45], shift:[35,85], paper:[190,215], gradient:'linear-gradient(120deg,#075985,#06b6d4 55%,#6ee7b7)', motifs:['🌊','🐚','⛵','🫧','🐠'], borders:['solid','dotted'], radius:[14,28], fonts:['"Trebuchet MS", "Segoe UI", sans-serif','"Segoe UI", Arial, sans-serif'] },
  { id:'sunset-glow', name:'Sunset Glow', icon:'🌅', hue:[8,45], sat:[65,95], light:[34,48], shift:[280,330], paper:[25,45], gradient:'linear-gradient(120deg,#9a3412,#f97316 55%,#facc15)', motifs:['🌅','☀️','🌻','🧡','✨'], borders:['solid','dashed'], radius:[14,26], fonts:['"Trebuchet MS", "Segoe UI", sans-serif','Georgia, "Times New Roman", serif'] },
  { id:'candy-pop', name:'Candy Pop', icon:'🍭', hue:[300,355], sat:[65,95], light:[40,55], shift:[90,170], paper:[315,345], gradient:'linear-gradient(120deg,#db2777,#f472b6 55%,#38bdf8)', motifs:['🍭','🍬','🧁','🎀','💖'], borders:['dotted','dashed','double'], radius:[18,32], fonts:['"Trebuchet MS", "Segoe UI", sans-serif','Verdana, Geneva, sans-serif'] },
  { id:'vintage-paper', name:'Vintage Paper', icon:'📜', hue:[25,48], sat:[30,60], light:[30,42], shift:[300,340], paper:[35,48], gradient:'linear-gradient(120deg,#78350f,#d97706 55%,#fde68a)', motifs:['📜','🕰️','✒️','❦','🌾'], borders:['double','solid'], radius:[4,14], fonts:['Georgia, "Times New Roman", serif','"Courier New", Courier, monospace'] },
  { id:'neon-night', name:'Neon Night', icon:'🌃', hue:[250,320], sat:[75,100], light:[34,50], shift:[110,180], paper:[260,300], gradient:'linear-gradient(120deg,#312e81,#d946ef 55%,#22d3ee)', motifs:['🌃','⚡','🎧','✨','🌙'], borders:['solid','dashed'], radius:[10,24], fonts:['Verdana, Geneva, sans-serif','"Segoe UI", Arial, sans-serif'] },
  { id:'monochrome-luxe', name:'Monochrome Luxe', icon:'🖤', hue:[0,360], sat:[4,18], light:[18,34], shift:[35,55], paper:[40,50], gradient:'linear-gradient(120deg,#111827,#6b7280 55%,#c9a227)', motifs:['🖤','🤍','✦','◆','♛'], borders:['solid','double'], radius:[2,16], fonts:['Georgia, "Times New Roman", serif','Arial, Helvetica, sans-serif'] },
  { id:'seasonal-festive', name:'Seasonal Festive', icon:'🎄', hue:[0,25], sat:[55,85], light:[30,44], shift:[110,155], paper:[35,50], gradient:'linear-gradient(120deg,#991b1b,#dc2626 45%,#15803d 80%,#c9a227)', motifs:['🎄','🎃','💝','🐣','🎆'], borders:['double','dotted','solid'], radius:[10,24], fonts:['Georgia, "Times New Roman", serif','"Trebuchet MS", "Segoe UI", sans-serif'] }
];
var PTG_GENERATED_DESIGNS = [];
try { PTG_GENERATED_DESIGNS = JSON.parse(localStorage.getItem('party_generated_designs_v1') || '[]') || []; } catch (e) { PTG_GENERATED_DESIGNS = []; }
function ptgHashSeed(str) { var h = 2166136261; str = String(str); for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function ptgRng(seed) { var a = ptgHashSeed(seed); return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function ptgHslHex(h, s, l) {
  h = ((h % 360) + 360) % 360; s = Math.max(0, Math.min(100, s)) / 100; l = Math.max(0, Math.min(100, l)) / 100;
  var c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2, r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; } else if (h < 120) { r = x; g = c; } else if (h < 180) { g = c; b = x; }
  else if (h < 240) { g = x; b = c; } else if (h < 300) { r = x; b = c; } else { r = c; b = x; }
  function part(v) { var n = Math.round((v + m) * 255).toString(16); return n.length < 2 ? '0' + n : n; }
  return '#' + part(r) + part(g) + part(b);
}
function ptgCategoryById(id) { for (var i = 0; i < PTG_DESIGN_CATEGORIES.length; i++) if (PTG_DESIGN_CATEGORIES[i].id === id) return PTG_DESIGN_CATEGORIES[i]; return null; }
function ptgGenerateDesign(categoryId, seedInput) {
  var seed = seedInput ? String(seedInput) : (Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10));
  var cat = ptgCategoryById(categoryId);
  var rng = ptgRng((cat ? cat.id : 'surprise') + '|' + seed);
  if (!cat) cat = PTG_DESIGN_CATEGORIES[Math.floor(rng() * PTG_DESIGN_CATEGORIES.length)];
  function between(range) { return range[0] + rng() * (range[1] - range[0]); }
  function pick(list) { return list[Math.floor(rng() * list.length)]; }
  var hue = between(cat.hue), sat = between(cat.sat), light = between(cat.light);
  var accentHue = hue + between(cat.shift), paperHue = between(cat.paper);
  var motif = pick(cat.motifs);
  var adjectives = ['Radiant','Velvet','Golden','Blossom','Crystal','Regal','Dreamy','Luminous','Enchanted','Majestic','Serene','Vivid'];
  var nouns = ['Bloom','Crown','Garden','Rainbow','Aurora','Jewel','Meadow','Palace','Festival','Glow','Harmony','Celebration'];
  var design = {
    id: 'generated-' + cat.id + '-' + ptgHashSeed(cat.id + '|' + seed).toString(36),
    name: cat.icon + ' ' + cat.name + ' · ' + pick(adjectives) + ' ' + pick(nouns) + ' #' + seed.slice(-6),
    blurb: 'Generated ' + cat.name + ' design · seed ' + seed + ' · motif ' + motif + ' — Shuffle / Regenerate for a new one. Effectively unlimited combinations.',
    category: cat.id, categoryName: cat.name, seed: seed, motif: motif, generated: true,
    pageBg: ptgHslHex(paperHue, Math.min(70, sat), 96),
    cardBg: ptgHslHex(paperHue, Math.min(55, sat), 99),
    headerBg: ptgHslHex(hue, sat, light),
    headerText: '#ffffff',
    cellBg: '#ffffff',
    cellAlt: ptgHslHex(hue, Math.min(80, sat), 93),
    cellText: ptgHslHex(hue, Math.min(70, sat), 18),
    cellBorder: ptgHslHex(accentHue, Math.min(85, sat + 10), 68),
    accent: ptgHslHex(accentHue, Math.min(95, sat + 15), 42),
    freeBg: ptgHslHex(accentHue, Math.min(90, sat + 10), 88),
    borderStyle: pick(cat.borders),
    radius: Math.round(between(cat.radius)),
    headerFont: pick(cat.fonts),
    cellFont: pick(['"Segoe UI", Arial, sans-serif','Georgia, "Times New Roman", serif','"Trebuchet MS", "Segoe UI", sans-serif'])
  };
  PTG_GENERATED_DESIGNS = PTG_GENERATED_DESIGNS.filter(function (d) { return d.id !== design.id; });
  PTG_GENERATED_DESIGNS.unshift(design);
  PTG_GENERATED_DESIGNS = PTG_GENERATED_DESIGNS.slice(0, 60);
  try { localStorage.setItem('party_generated_designs_v1', JSON.stringify(PTG_GENERATED_DESIGNS)); } catch (e) {}
  return design;
}
function ptgDesignById(id) {
  for (var i = 0; i < PTG_GENERATED_DESIGNS.length; i++) if (PTG_GENERATED_DESIGNS[i].id === id) return PTG_GENERATED_DESIGNS[i];
  for (var j = 0; j < PTG_DESIGNS.length; j++) if (PTG_DESIGNS[j].id === id) return PTG_DESIGNS[j];
  return PTG_DESIGNS[0];
}
function ptgInitDesignSystem() {
  if (typeof document === 'undefined' || document.getElementById('design-system')) return;
  var select = document.getElementById('design-select');
  if (!select) return;
  var currentCategory = 'royal-gold-emerald';
  try { currentCategory = localStorage.getItem('party_design_category') || currentCategory; } catch (e) {}
  var box = document.createElement('div');
  box.id = 'design-system'; box.className = 'design-system';
  var chips = '<button type="button" class="design-chip" data-cat="surprise" style="background:linear-gradient(90deg,#ef4444,#f59e0b,#22c55e,#06b6d4,#8b5cf6)">🎲 Surprise me</button>';
  PTG_DESIGN_CATEGORIES.forEach(function (cat) { chips += '<button type="button" class="design-chip" data-cat="' + cat.id + '" style="background:' + cat.gradient + '">' + cat.icon + ' ' + cat.name + '</button>'; });
  box.innerHTML = '<div class="design-system-head"><strong>✨ Category Design System — unlimited designs</strong><span>12 categories × continuous colors × fonts × motifs × borders = effectively unlimited combinations.</span></div>'
    + '<div class="design-chips">' + chips + '</div>'
    + '<div class="design-controls"><button type="button" id="design-shuffle" class="btn btn-gold">🔀 Shuffle design</button>'
    + '<button type="button" id="design-regenerate" class="btn btn-primary">♻️ Regenerate</button>'
    + '<label class="check"><input type="checkbox" id="design-shuffle-build" checked> Shuffle a new design on every Build</label>'
    + '<input type="text" id="design-seed" class="design-seed" placeholder="Seed (optional — same seed = same design)"></div>'
    + '<p id="design-system-status" class="design-system-status">Pick a category, Shuffle or Regenerate — or just press Build and a fresh design is generated each time.</p>';
  var blurb = document.getElementById('design-blurb');
  if (blurb && blurb.parentNode) blurb.parentNode.insertBefore(box, blurb.nextSibling);
  else if (select.parentNode) select.parentNode.appendChild(box);
  var status = document.getElementById('design-system-status');
  var seedInput = document.getElementById('design-seed');
  var shuffleBuild = document.getElementById('design-shuffle-build');
  try { if (localStorage.getItem('party_design_shuffle_build') === '0') shuffleBuild.checked = false; } catch (e) {}
  function markChips() { box.querySelectorAll('.design-chip').forEach(function (chip) { chip.classList.toggle('on', chip.getAttribute('data-cat') === currentCategory); }); }
  function ensureGeneratedOptions() {
    var group = select.querySelector('optgroup[data-generated]');
    if (!group) { group = document.createElement('optgroup'); group.label = '✨ Generated — unlimited'; group.setAttribute('data-generated', '1'); select.appendChild(group); }
    PTG_GENERATED_DESIGNS.forEach(function (d) {
      if (!select.querySelector('option[value="' + d.id + '"]')) { var o = document.createElement('option'); o.value = d.id; o.textContent = d.name; group.appendChild(o); }
    });
  }
  function applyGenerated(seed) {
    var design = ptgGenerateDesign(currentCategory === 'surprise' ? null : currentCategory, seed || null);
    ensureGeneratedOptions();
    select.value = design.id;
    select.dispatchEvent(new Event('change', { bubbles: true }));
    status.textContent = design.motif + ' ' + design.name + ' · category: ' + design.categoryName + ' · seed: ' + design.seed + ' · Regenerate for another — combinations are effectively unlimited.';
    return design;
  }
  box.querySelectorAll('.design-chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      currentCategory = chip.getAttribute('data-cat');
      try { localStorage.setItem('party_design_category', currentCategory); } catch (e) {}
      markChips(); seedInput.value = ''; applyGenerated(null);
    });
  });
  document.getElementById('design-shuffle').addEventListener('click', function () { seedInput.value = ''; applyGenerated(null); });
  document.getElementById('design-regenerate').addEventListener('click', function () { applyGenerated(seedInput.value.trim() || null); });
  shuffleBuild.addEventListener('change', function () { try { localStorage.setItem('party_design_shuffle_build', shuffleBuild.checked ? '1' : '0'); } catch (e) {} });
  document.addEventListener('click', function (event) {
    var target = event.target && event.target.closest ? event.target.closest('#build-btn') : null;
    if (target && shuffleBuild.checked) { seedInput.value = ''; applyGenerated(null); }
  }, true);
  if (typeof MutationObserver !== 'undefined') {
    new MutationObserver(function () { if (PTG_GENERATED_DESIGNS.length && !select.querySelector('optgroup[data-generated]')) ensureGeneratedOptions(); }).observe(select, { childList: true });
  }
  ensureGeneratedOptions(); markChips();
}
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ptgInitDesignSystem);
  else ptgInitDesignSystem();
}
if (typeof module !== 'undefined' && module.exports) { module.exports.PTG_DESIGN_CATEGORIES = PTG_DESIGN_CATEGORIES; module.exports.ptgGenerateDesign = ptgGenerateDesign; }
