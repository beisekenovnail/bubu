// Bubu's own look: the chick Bubu and the round cats (flat, soft, drawn in SVG so they can pose),
// small line icons, and soft 3D pictures for words in place of the phone's emoji.
import { FLUENT } from './art/fluent.js';
import { foodSvg } from './art/food.js';
import { timeSvg } from './art/time.js';

// ---------- pictures ----------
const CDN = 'https://cdn.jsdelivr.net/npm/@lobehub/fluent-emoji-3d@1.1.0/assets/';
const code = (e) => [...e].map((ch) => ch.codePointAt(0).toString(16).padStart(4, '0')).join('-');
// The picture file for an emoji (with or without the variation selector), or '' when there is none.
function fileFor(e) {
  const c = code(e);
  if (FLUENT.has(c)) return c;
  const bare = c.split('-').filter((x) => x !== 'fe0f').join('-');
  if (FLUENT.has(bare)) return bare;
  if (FLUENT.has(bare + '-fe0f')) return bare + '-fe0f';
  return '';
}
const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
// A word picture: the soft 3D image when there is one (the emoji itself while offline or missing).
export function emo(e, cls = '') {
  if (!e) return '';
  if (e[0] === ':') return foodSvg(e.slice(1), cls) || timeSvg(e.slice(1), cls); // our own drawing: ':cilantro', ':t-still'
  const f = fileFor(e);
  return f ? `<img class="emo ${cls}" src="${CDN}${f}.webp" alt="${esc(e)}" draggable="false" decoding="async" crossorigin="anonymous">` : `<span class="emo-txt ${cls}">${esc(e)}</span>`;
}
// A broken picture (no network) falls back to the emoji text.
if (typeof document !== 'undefined') document.addEventListener(
  'error',
  (ev) => {
    const img = ev.target;
    if (img?.classList?.contains('emo')) {
      const s = document.createElement('span');
      s.className = 'emo-txt ' + img.className.replace('emo', '');
      s.textContent = img.alt;
      img.replaceWith(s);
    }
  },
  true,
);

// ---------- icons (24×24 line icons in the current text colour) ----------
const P = {
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="currentColor"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="M5 12.5l4.2 4.2L19 7"/>',
  star: '<path d="M12 3.6l2.5 5.3 5.8.7-4.3 4 1.1 5.7L12 16.5l-5.1 2.8 1.1-5.7-4.3-4 5.8-.7z" fill="currentColor" stroke-width="1.2"/>',
  lock: '<rect x="5.5" y="10.5" width="13" height="9.5" rx="2.6"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  bubble: '<path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v6a2.5 2.5 0 0 1-2.5 2.5H11l-4 3.5V15h0a2.5 2.5 0 0 1-2-2.5z"/><path d="M9 9.5h6M9 12h3.5"/>',
  book: '<path d="M12 6.5C10.3 5.2 7.8 4.8 4.5 5v12.5c3.3-.2 5.8.2 7.5 1.5 1.7-1.3 4.2-1.7 7.5-1.5V5c-3.3-.2-5.8.2-7.5 1.5zM12 6.5V19"/>',
  ears: '<path d="M5 14v-2a7 7 0 0 1 14 0v2"/><rect x="4" y="13.5" width="4" height="6" rx="1.8"/><rect x="16" y="13.5" width="4" height="6" rx="1.8"/>',
  trophy: '<path d="M8 4.5h8v4.5a4 4 0 0 1-8 0zM8 6.5H5.5a2.5 2.5 0 0 0 2.6 3.4M16 6.5h2.5a2.5 2.5 0 0 1-2.6 3.4M12 13v3.5M8.5 19.5h7M9.5 19.5l.6-3h3.8l.6 3"/>',
  chev: '<path d="M8 10l4 4 4-4"/>',
  speaker: '<path d="M4.5 9.5H8l4.5-4v13L8 14.5H4.5z" fill="currentColor" stroke-width="1.6"/><path d="M15.5 9.2a4 4 0 0 1 0 5.6M18 6.8a7.4 7.4 0 0 1 0 10.4"/>',
  turtle: '<path d="M4.5 15.5a7 6.5 0 0 1 13.5 0z" fill="currentColor" fill-opacity=".18"/><path d="M4.5 15.5a7 6.5 0 0 1 13.5 0zM18 13.5c1.2-.2 2.5.2 3 1.5-.7.7-1.8 1-3 .5M7.5 15.5v2.5M15 15.5v2.5M8.5 11.5l2.7 4 2.7-4"/>',
  home: '<path d="M4 11.2L12 4.5l8 6.7V19a1.5 1.5 0 0 1-1.5 1.5h-3.5v-5.5h-6v5.5H5.5A1.5 1.5 0 0 1 4 19z"/>',
  cards: '<rect x="3.5" y="7" width="13" height="13" rx="2.5"/><path d="M8 4h10a2.5 2.5 0 0 1 2.5 2.5V16"/><path d="M7 13.5h6M7 16.5h4"/>',
  user: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.2-3.8 4-5.6 7.5-5.6s6.3 1.8 7.5 5.6"/>',
  flame: '<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.4 2.5-5.6 3.9-8.3.5 1.9 1.5 3 2.6 3.6.2-2.7 1.4-5.3 3.4-7.1-.2 3 1.6 4.9 2.6 6.7.9 1.6 1.4 3.2 1.4 4.9C19.4 18.3 16 21 12 21z" fill="#FF7A1A" stroke="#FF7A1A" stroke-width="1.4"/><path d="M12 21c-1.8 0-3-1.2-3-2.9 0-1.9 1.6-2.9 2.4-4.4.9 1.4 3.6 2.4 3.6 4.6 0 1.6-1.3 2.7-3 2.7z" fill="#FCD417" stroke="none"/>',
  moon: '<path d="M19.5 14.5A7.8 7.8 0 0 1 9.5 4.5a7.8 7.8 0 1 0 10 10z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  pen: '<path d="M4 20l1-4.5L16.5 4a2 2 0 0 1 2.8 0l.7.7a2 2 0 0 1 0 2.8L8.5 19z"/><path d="M14.5 6l3.5 3.5"/>',
  repeat: '<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',
  bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z"/>',
  snow: '<path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10"/><path d="M9 3.5l3 2 3-2M9 20.5l3-2 3 2"/>',
  cloud: '<path d="M7 19a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 11a4 4 0 0 1-1 8z"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  warn: '<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17.5v.1"/>',
  flask: '<path d="M9 3h6M10 3v6L4.3 18.5A2 2 0 0 0 6 21.5h12a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7 16h10"/>',
  sprout: '<path d="M12 22V11"/><path d="M12 11C12 7 9 4 4 4c0 4 3 7 8 7zM12 13c0-4 3-7 8-7 0 4-3 7-8 7z"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
  spark: '<path d="M12 4l1.6 4.6L18 10l-4.4 1.4L12 16l-1.6-4.6L6 10l4.4-1.4z" fill="currentColor" stroke-width="1"/>',
};
export const icon = (name, cls = '') =>
  `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ''}</svg>`;

// ---------- Bubu, the chick ----------
const C = {
  y: '#FCD417', ys: '#F0B20E', cream: '#FCE7AE', blue: '#29A3C1', blueD: '#1F88A3', orange: '#F7731B', beak: '#FD8C22',
  cheek: '#FA4C0E', eye: '#22153B', hl: '#FFF4D2', mouth: '#8E1B25', tongue: '#FA5763',
};
// One wing: drawn hanging down from its shoulder, then turned.
const wing = (x, y, deg, flip = false, k = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${deg}) scale(${flip ? -k : k} ${k})"><path d="M0 0C15 3 24 24 15 45c-3 7-9 6-11 1-3 6-10 5-11-1-6-1-8-9-5-15C-12 18-9 3 0 0z" fill="${C.y}"/><path d="M-2 30c4 6 10 8 17 6" stroke="${C.ys}" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
const WINGS = {
  rest: [wing(56, 148, 18), wing(144, 148, -18, true)],
  wave: [wing(56, 148, 18), `<g class="bb-wing">${wing(150, 140, -150, true)}</g>`],
  // raised wings come out of the sides of the body, behind the head, so they never cover the cheeks
  cheer: [`<g class="bb-flap l">${wing(60, 158, 132, false, 1.2)}</g>`, `<g class="bb-flap r">${wing(140, 158, -132, true, 1.2)}</g>`],
  point: [wing(56, 148, 18), wing(150, 146, -100, true)],
  hold: [wing(52, 148, 105), wing(148, 148, -105, true)],
  think: [wing(56, 148, 18), wing(146, 150, 160, true)],
};
export function bubu(pose = 'rest', cls = '', look = '') {
  const L = LOOKS[look];
  const sad = pose === 'sad';
  const shut = !sad && L?.eyes === 'closed';
  const glad = !sad && (L?.eyes === 'happy' || pose === 'cheer');
  const eyes = sad
    ? `<ellipse cx="68" cy="94" rx="12" ry="15" fill="${C.eye}"/><ellipse cx="132" cy="94" rx="12" ry="15" fill="${C.eye}"/><ellipse cx="71" cy="87" rx="4" ry="5" fill="${C.hl}"/><ellipse cx="135" cy="87" rx="4" ry="5" fill="${C.hl}"/><path d="M50 74q14-2 30-12M150 74q-14-2-30-12" stroke="${C.eye}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M58 112q-5 9 0 13q5-4 0-13z" fill="#8fd3ff"/>`
    : shut
      ? `<path d="M55 90q13 10 26 0M119 90q13 10 26 0" stroke="${C.eye}" stroke-width="7" fill="none" stroke-linecap="round"/>`
      : glad && L
        ? `<path d="M55 94q13-16 26 0M119 94q13-16 26 0" stroke="${C.eye}" stroke-width="7" fill="none" stroke-linecap="round"/>`
        : `<ellipse cx="68" cy="90" rx="13" ry="18" fill="${C.eye}"/><ellipse cx="132" cy="90" rx="13" ry="18" fill="${C.eye}"/><ellipse cx="72" cy="81" rx="5" ry="6" fill="${C.hl}"/><ellipse cx="136" cy="81" rx="5" ry="6" fill="${C.hl}"/>`;
  const mouth = sad || pose === 'think' || L?.mouth === false ? '' : `<path d="M87 108q13 38 26 0z" fill="${C.mouth}"/><path d="M92 123q8-9 16 0q-8 12-16 0z" fill="${C.tongue}"/>`;
  // a look keeps its props when Bubu is happy or sad; only a plain Bubu changes wings with the mood
  const wings = L?.wings ? L.wings() : pose === 'hold' ? '' : (WINGS[pose] || WINGS.rest).join('');
  const scarf = L?.noScarf ? '' : L?.scarf || `<path d="M50 136q50 24 100 0l-4 13q-46 30-92 0z" fill="${C.blue}"/><circle cx="58" cy="146" r="8" fill="${C.blueD}"/><path d="M54 146l-16-8 3 16zM56 150l-10 14 14-2z" fill="${C.blue}"/>`;
  const crest = L?.hat && !L.crest ? '' : `<path d="M84 36C76 12 98-2 128 3c-20 6-30 18-28 33z" fill="${C.y}"/><path d="M104 38c0-20 22-32 52-27-22 4-35 15-37 31z" fill="${C.y}"/>`;
  return `<svg class="bubu p-${pose} ${L ? `look lk-${look}${L.anim ? ' an-' + L.anim : ''}` : ''} ${cls}" viewBox="${L?.box || '0 0 200 230'}" aria-hidden="true">
    ${L?.back || ''}<g class="bb-me">${crest}
    <ellipse cx="78" cy="214" rx="17" ry="8" fill="${C.orange}"/><ellipse cx="122" cy="214" rx="17" ry="8" fill="${C.orange}"/>
    <ellipse cx="100" cy="176" rx="50" ry="40" fill="${C.ys}"/><ellipse cx="102" cy="173" rx="47" ry="38" fill="${C.y}"/>
    <ellipse cx="100" cy="182" rx="30" ry="27" fill="${C.cream}"/>
    ${L?.body || ''}${wings}${scarf}
    <ellipse cx="100" cy="92" rx="76" ry="66" fill="${C.ys}"/><ellipse cx="104" cy="88" rx="72" ry="63" fill="${C.y}"/>
    <circle cx="44" cy="114" r="15" fill="${C.cheek}"/><circle cx="156" cy="114" r="15" fill="${C.cheek}"/>
    <g class="bb-eyes">${eyes}</g>${mouth}
    <path d="M85 102q15-13 30 0q-7 9-15 10q-8-1-15-10z" fill="${C.beak}"/>
    ${L?.face || ''}${L?.hat ? `<g class="lk-hat">${L.hat}</g>` : ''}
    ${!L && pose === 'hold' ? WINGS.hold.join('') : ''}${L?.front || ''}</g>
    ${L?.fx ? `<g class="lk-fx">${L.fx}</g>` : ''}
  </svg>`;
}

// Bubu thinking (while the AI checks an answer): chin on wing, a thought cloud with a turning gear.
export function thinkBubu(cls = '') {
  return `<span class="think-bubu ${cls}" aria-hidden="true">${bubu('think')}<span class="tb-cloud"><i></i><i></i><span class="tb-puff"><svg class="tb-gear" viewBox="0 0 24 24" fill="currentColor"><rect x="9.6" y="1.6" width="4.8" height="5" rx="1.2" transform="rotate(0 12 12)"/><rect x="9.6" y="1.6" width="4.8" height="5" rx="1.2" transform="rotate(45 12 12)"/><rect x="9.6" y="1.6" width="4.8" height="5" rx="1.2" transform="rotate(90 12 12)"/><rect x="9.6" y="1.6" width="4.8" height="5" rx="1.2" transform="rotate(135 12 12)"/><rect x="9.6" y="1.6" width="4.8" height="5" rx="1.2" transform="rotate(180 12 12)"/><rect x="9.6" y="1.6" width="4.8" height="5" rx="1.2" transform="rotate(225 12 12)"/><rect x="9.6" y="1.6" width="4.8" height="5" rx="1.2" transform="rotate(270 12 12)"/><rect x="9.6" y="1.6" width="4.8" height="5" rx="1.2" transform="rotate(315 12 12)"/><circle cx="12" cy="12" r="7.4"/><circle cx="12" cy="12" r="2.8" fill="var(--card)"/></svg></span></span></span>`;
}

// ---------- the round cats (on four paws, never human) ----------
const COATS = {
  ginger: { main: '#F2A54E', shade: '#E38A35', belly: '#FFFDF9', line: '#D7843A', socks: true },
  calico: { main: '#FFFDF9', shade: '#EFE6DC', belly: '#FFFDF9', line: '#D9CBBE', patches: ['#F09A43', '#3B3338'] },
  tabby: { main: '#F8C482', shade: '#EFAE62', belly: '#FFF7EC', line: '#E19A4E', stripes: '#E8913F' },
  grey: { main: '#A9AEB6', shade: '#959AA3', belly: '#FAFAFB', line: '#7F848D', stripes: '#646A74', socks: true },
};
export const CAT_COATS = Object.keys(COATS);
export function cat(coat = 'ginger', pose = 'stand', cls = '') {
  const k = COATS[coat] || COATS.ginger;
  const sleep = pose === 'sleep';
  const loaf = pose === 'loaf' || pose === 'sleep';
  const o = `stroke="${k.line}" stroke-width="3.5" stroke-linejoin="round"`;
  const legTop = loaf ? 142 : 128;
  const legH = loaf ? 20 : 44;
  const leg = (x, front) =>
    `<rect x="${x}" y="${legTop}" width="26" height="${legH}" rx="13" fill="${front ? k.main : k.shade}" ${o}/><ellipse cx="${x + 13}" cy="${legTop + legH - 5}" rx="12" ry="6.5" fill="${k.socks || coat === 'calico' ? k.belly : front ? k.main : k.shade}"/>`;
  const by = loaf ? 108 : 100;
  const bry = loaf ? 56 : 64;
  const stripes = k.stripes
    ? `<g stroke="${k.stripes}" stroke-width="8" stroke-linecap="round" fill="none" opacity=".9"><path d="M136 ${by - bry + 8}q-5 20 2 36"/><path d="M162 ${by - bry + 6}q-3 22 4 38"/><path d="M188 ${by - bry + 14}q-1 18 6 32"/><path d="M210 ${by - 26}q1 12 7 20"/></g>`
    : '';
  const patches = k.patches
    ? `<path d="M126 ${by - bry + 6}c26-14 64-10 84 12 10 12 4 30-14 30-22 0-30-14-50-12-18 2-34-16-20-30z" fill="${k.patches[0]}"/><path d="M196 ${by + 4}c12-8 26-2 28 12 1 12-14 18-24 12-9-5-12-17-4-24z" fill="${k.patches[1]}"/>`
    : '';
  const happy = pose === 'happy';
  const sad = pose === 'sad';
  const eyes = sleep
    ? `<path d="M56 88q8 7 16 0M90 88q8 7 16 0" stroke="#2A2230" stroke-width="3.8" fill="none" stroke-linecap="round"/>`
    : happy
      ? `<path d="M56 89q8-9 16 0M90 89q8-9 16 0" stroke="#2A2230" stroke-width="4" fill="none" stroke-linecap="round"/>`
      : sad
        ? `<ellipse cx="64" cy="89" rx="7.5" ry="7" fill="#2A2230"/><ellipse cx="98" cy="89" rx="7.5" ry="7" fill="#2A2230"/><path d="M54 81l15-6M108 81l-15-6" stroke="#2A2230" stroke-width="3.4" stroke-linecap="round"/>`
    : `<ellipse cx="64" cy="86" rx="8" ry="9.5" fill="#2A2230"/><ellipse cx="98" cy="86" rx="8" ry="9.5" fill="#2A2230"/><circle cx="67" cy="82.5" r="3" fill="#FFFFFF"/><circle cx="101" cy="82.5" r="3" fill="#FFFFFF"/>`;
  const earFill = k.patches ? k.patches[1] : k.main;
  return `<svg class="cat p-${pose} ${sleep ? 'asleep' : ''} ${cls}" viewBox="0 0 250 ${loaf ? 170 : 180}" aria-hidden="true">
    <path class="ct-tail" d="M214 ${by - 4}c24-8 30-36 18-50-6-7-15-1-10 6 8 10 1 28-16 32z" fill="${k.patches ? k.patches[1] : k.shade}" ${o}/>
    ${leg(170, false)}${leg(198, false)}
    <ellipse cx="146" cy="${by}" rx="84" ry="${bry}" fill="${k.main}" ${o}/>
    <path d="M70 ${by + 22}a84 ${bry} 0 0 0 160 0c-30 ${bry - 14}-130 ${bry - 14}-160 0z" fill="${k.shade}" opacity=".45"/>
    ${patches}${stripes}
    <ellipse cx="132" cy="${by + bry - 26}" rx="62" ry="22" fill="${k.belly}"/>
    ${leg(70, true)}${leg(102, true)}
    <path d="M46 58l3-38 28 24z" fill="${earFill}" ${o}/><path d="M94 42l26-22 4 36z" fill="${coat === 'calico' ? k.patches[0] : k.main}" ${o}/>
    <path d="M52 50l2-18 13 12zM100 40l13-11 2 17z" fill="#F6AEB0"/>
    <circle cx="82" cy="84" r="46" fill="${k.main}" ${o}/>
    ${k.patches ? `<path d="M37 80c-2-30 24-46 46-42-6 12-24 18-28 34-3 10-12 14-18 8z" fill="${k.patches[1]}"/><path d="M96 40c18 4 31 20 32 40-14-2-28-16-32-40z" fill="${k.patches[0]}"/>` : ''}
    ${k.stripes ? `<g stroke="${k.stripes}" stroke-width="5" stroke-linecap="round"><path d="M74 44v13M82 42v15M90 44v13"/></g>` : ''}
    <ellipse cx="81" cy="104" rx="30" ry="21" fill="${k.belly}"/>
    <circle cx="50" cy="102" r="7.5" fill="#F7A1A1" opacity=".6"/><circle cx="112" cy="102" r="7.5" fill="#F7A1A1" opacity=".6"/>
    <g class="ct-eyes">${eyes}</g>
    <path d="M76 96h11l-5.5 6.5z" fill="#EE8A8E"/>${happy ? `<path d="M73 104q8.5 12 17 0z" fill="#B0404C"/>` : `<path d="M81.5 102.5q-3.5 6-10 3M81.5 102.5q3.5 6 10 3" stroke="#6B5560" stroke-width="2.4" fill="none" stroke-linecap="round"/>`}
    ${sleep ? '<text x="124" y="34" font-size="22" font-weight="800" fill="#9AA3B5" font-family="system-ui">z</text><text x="140" y="18" font-size="16" font-weight="800" fill="#B5BCCB" font-family="system-ui">z</text>' : ''}
  </svg>`;
}
// A different cat for different things, always the same cat for the same thing.
export const catFor = (key) => CAT_COATS[[...String(key)].reduce((a, ch) => (a * 31 + ch.codePointAt(0)) >>> 0, 7) % CAT_COATS.length];

// ---------- the foal Құлыншақ (Kazakh courses): round, on four legs, wearing a small ornamented blanket ----------
const HC = { coat: '#C98B55', shade: '#B4743F', line: '#9A6233', mane: '#5E3B26', muzzle: '#F6E0C2', belly: '#E3AC74', hoof: '#4A3326', red: '#D9443C', gold: '#FFC94A' };
export function horse(pose = 'stand', cls = '') {
  const o = `stroke="${HC.line}" stroke-width="3.5" stroke-linejoin="round"`;
  const happy = pose === 'happy';
  const sad = pose === 'sad';
  const leg = (x, fill, lift = false) =>
    `<g class="hs-leg${lift ? ' up' : ''}" style="transform-origin:${x + 12}px 130px"><rect x="${x}" y="126" width="24" height="50" rx="12" fill="${fill}" ${o}/><path d="M${x + 1} 164h22v6a6 6 0 0 1-6 6h-10a6 6 0 0 1-6-6z" fill="${HC.hoof}"/></g>`;
  const eyes = happy
    ? `<path d="M62 60q8-9 16 0M96 60q8-9 16 0" stroke="#2A1D16" stroke-width="4.2" fill="none" stroke-linecap="round"/>`
    : sad
      ? `<path d="M62 56q8 8 16 4M96 60q8 4 16-4" stroke="#2A1D16" stroke-width="4" fill="none" stroke-linecap="round"/>`
      : `<g class="hs-eyes"><ellipse cx="70" cy="58" rx="7.5" ry="9" fill="#2A1D16"/><ellipse cx="104" cy="58" rx="7.5" ry="9" fill="#2A1D16"/><circle cx="73" cy="54.5" r="2.8" fill="#fff"/><circle cx="107" cy="54.5" r="2.8" fill="#fff"/></g>`;
  const mouth = happy
    ? `<path d="M74 98q13 14 26 0z" fill="#8E3B2E"/>`
    : sad
      ? `<path d="M78 102q9-7 18 0" stroke="#7A4A30" stroke-width="3" fill="none" stroke-linecap="round"/>`
      : `<path d="M76 98q11 9 22 0" stroke="#7A4A30" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  return `<svg class="horse p-${pose} ${cls}" viewBox="0 0 260 190" aria-hidden="true">
    <path class="hs-tail" d="M218 84c26-6 40 18 32 44-4 13-16 20-21 11 10-14 6-32-11-38z" fill="${HC.mane}"/>
    ${leg(170, HC.shade)}${leg(196, HC.shade)}
    <ellipse cx="156" cy="106" rx="76" ry="48" fill="${HC.coat}" ${o}/>
    <ellipse cx="150" cy="132" rx="50" ry="15" fill="${HC.belly}" opacity=".7"/>
    <path d="M128 62q30-10 60 0l3 32q-33 10-66 0z" fill="${HC.red}" stroke="#A52F27" stroke-width="3" stroke-linejoin="round"/>
    <path d="M132 70q26-8 52 0M130 87q29 8 58 0" stroke="${HC.gold}" stroke-width="3" fill="none"/>
    <path d="M158 72c-6 0-8 7-3 8 4 1 5-4 3-5M158 72c6 0 8 7 3 8-4 1-5-4-3-5" stroke="${HC.gold}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    ${leg(96, HC.coat, happy)}${leg(124, HC.coat)}
    <path d="M90 62q14-34 46-22l10 44-52 14z" fill="${HC.coat}" ${o}/>
    <g fill="${HC.mane}"><circle cx="112" cy="30" r="11"/><circle cx="126" cy="40" r="10"/><circle cx="136" cy="54" r="9"/></g>
    <g class="hs-head">
      <g class="hs-ears${sad ? ' down' : ''}"><path d="M64 26l2-26 18 20z" fill="${HC.coat}" ${o}/><path d="M100 22l14-20 6 28z" fill="${HC.coat}" ${o}/><path d="M69 20l1-12 8 9zM104 18l7-9 2 13z" fill="#F2A8A0"/></g>
      <ellipse cx="87" cy="64" rx="44" ry="40" fill="${HC.coat}" ${o}/>
      <path d="M80 24c4 10 10 12 18 10" stroke="${HC.mane}" stroke-width="0" fill="none"/>
      <path d="M68 28c6-14 26-16 34-4-8-2-12 2-14 8-6-6-14-6-20-4z" fill="${HC.mane}"/>
      <path d="M84 38q3 20 0 36" stroke="#FFF6EA" stroke-width="9" stroke-linecap="round" fill="none"/>
      <ellipse cx="87" cy="92" rx="34" ry="21" fill="${HC.muzzle}" ${o}/>
      <ellipse cx="74" cy="88" rx="4" ry="3.2" fill="#7A4A30"/><ellipse cx="100" cy="88" rx="4" ry="3.2" fill="#7A4A30"/>
      ${mouth}
      <g class="hs-eyelids">${eyes}</g>
      <circle cx="50" cy="74" r="7" fill="#F28C7E" opacity=".5"/><circle cx="124" cy="74" r="7" fill="#F28C7E" opacity=".5"/>
    </g>
  </svg>`;
}

// ---------- a yurt (киіз үй) with a red ornamented band and smoke from the shanyrak ----------
export function yurt(cls = '') {
  const ribs = [-60, -40, -20, 0, 20, 40, 60].map((dx) => `<path d="M100 30Q${100 + dx * 1.05} 52 ${100 + dx * 1.27} 88" stroke="#EADCC4" stroke-width="2.5" fill="none"/>`).join('');
  const rhombs = [40, 62, 84, 116, 138, 160].map((x) => `<path d="M${x} 94l5 5-5 5-5-5z" fill="#FFC94A"/>`).join('');
  return `<svg class="yurt ${cls}" viewBox="0 0 200 172" aria-hidden="true">
    <g class="yr-smoke" fill="#D5DBE3"><circle cx="100" cy="16" r="6"/><circle cx="106" cy="8" r="5"/><circle cx="98" cy="2" r="4"/></g>
    <ellipse cx="100" cy="160" rx="90" ry="8" fill="#000" opacity=".07"/>
    <path d="M28 96h144v54q-72 14-144 0z" fill="#FFF6E6" stroke="#DCC7A4" stroke-width="3" stroke-linejoin="round"/>
    <path d="M36 104l20 40M56 104l-20 40M150 104l20 40M170 104l-20 40" stroke="#EEDFC6" stroke-width="2.5"/>
    <path d="M20 98Q28 42 100 28Q172 42 180 98Q100 86 20 98z" fill="#FFFDF8" stroke="#DCC7A4" stroke-width="3" stroke-linejoin="round"/>
    ${ribs}
    <path d="M24 92Q100 80 176 92v14Q100 94 24 106z" fill="#D9443C"/>
    ${rhombs}
    <ellipse cx="100" cy="29" rx="16" ry="5.5" fill="#C98B55" stroke="#9A6233" stroke-width="2.5"/>
    <path d="M90 29h20M100 25v8" stroke="#9A6233" stroke-width="2"/>
    <rect x="83" y="110" width="34" height="44" rx="4" fill="#E2533D" stroke="#B23A28" stroke-width="3"/>
    <rect x="89" y="116" width="22" height="32" rx="2" fill="none" stroke="#FFC94A" stroke-width="2.5"/>
    <path d="M100 124c-6 0-8 8-3 9 4 1 5-4 3-5M100 124c6 0 8 8 3 9-4 1-5-4-3-5" stroke="#FFC94A" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  </svg>`;
}

// ---------- the cast: who speaks in a task, and how they react ----------
export function castFor(target) {
  const list = ['bubu', 'bubu', 'cat:ginger', 'cat:calico', 'cat:tabby', 'cat:grey'];
  if (target === 'kk') list.push('horse', 'horse');
  return list;
}
// mood: idle | happy | sad.  Bubu's idle pose comes from `pose`.
export function buddy(who, mood = 'idle', pose = 'rest', look = '') {
  if (who === 'horse') return horse(mood === 'happy' ? 'happy' : mood === 'sad' ? 'sad' : 'stand');
  if (who.startsWith('cat:')) return cat(who.slice(4), mood === 'happy' ? 'happy' : mood === 'sad' ? 'sad' : 'stand');
  return bubu(mood === 'happy' ? 'cheer' : mood === 'sad' ? 'sad' : pose, '', look);
}

// ---------- flags: square, rounded, drawn (not emoji) ----------
const star = (cx, cy, r, rot = 0) => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = ((rot - 90 + i * 36) * Math.PI) / 180;
    const rr = i % 2 ? r * 0.4 : r;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="#FFDE00"/>`;
};
const FLAG = {
  kk: () => {
    const rays = Array.from({ length: 16 }, (_, i) => {
      const a = (i * 22.5 * Math.PI) / 180;
      return `<path d="M${(23 + 7.6 * Math.cos(a)).toFixed(2)} ${(16 + 7.6 * Math.sin(a)).toFixed(2)}L${(23 + 10 * Math.cos(a)).toFixed(2)} ${(16 + 10 * Math.sin(a)).toFixed(2)}"/>`;
    }).join('');
    const orn = [6, 16, 26].map((y) => `<path d="M4.5 ${y + 6}c0-4 3-5 3.5-2 .3 1.5-1.5 2-2 1M9.5 ${y + 6}c0-4-3-5-3.5-2-.3 1.5 1.5 2 2 1"/>`).join('');
    return `<rect width="40" height="40" fill="#00AFCA"/>
      <g stroke="#FEC50C" stroke-width="1.6" stroke-linecap="round" fill="none">${rays}</g><circle cx="23" cy="16" r="5.6" fill="#FEC50C"/>
      <path d="M11 29c5-4 9-4 12-1 3-3 7-3 12 1-4-1.5-8-.5-12 2.6-4-3.1-8-4.1-12-2.6z" fill="#FEC50C"/>
      <g stroke="#FEC50C" stroke-width="1.3" fill="none" stroke-linecap="round">${orn}</g>`;
  },
  ru: () => `<rect width="40" height="40" fill="#fff"/><rect y="13.3" width="40" height="13.4" fill="#0039A6"/><rect y="26.7" width="40" height="13.3" fill="#D52B1E"/>`,
  es: () => `<rect width="40" height="40" fill="#AA151B"/><rect y="10" width="40" height="20" fill="#F1BF00"/><rect x="9" y="15" width="7" height="9" rx="2.5" fill="#AA151B" stroke="#C8A600" stroke-width="1.2"/>`,
  zh: () => `<rect width="40" height="40" fill="#EE1C25"/>${star(11, 12, 6.5)}${star(20, 5, 2.2, 20)}${star(23.5, 9.5, 2.2, 45)}${star(23.5, 15, 2.2, 0)}${star(20, 19, 2.2, 20)}`,
  ja: () => `<rect width="40" height="40" fill="#fff"/><circle cx="20" cy="20" r="9.5" fill="#BC002D"/>`,
  // the United States: the course teaches American English
  en: () => `<rect width="40" height="40" fill="#fff"/>${[0, 2, 4, 6].map((k) => `<rect y="${(k * 5.72).toFixed(1)}" width="40" height="5.72" fill="#C8313E"/>`).join('')}<rect width="21" height="22.9" fill="#2E4374"/>${[[5.5, 5.5], [15.5, 5.5], [10.5, 11.4], [5.5, 17.3], [15.5, 17.3]].map(([x, y]) => star(x, y, 2.7).replace('#FFDE00', '#fff')).join('')}`,
};
export function flag(lang, cls = '') {
  const id = 'fc' + lang;
  return `<svg class="flag-ic ${cls}" viewBox="0 0 40 40" aria-hidden="true"><clipPath id="${id}"><rect width="40" height="40" rx="9"/></clipPath><g clip-path="url(#${id})">${(FLAG[lang] || FLAG.en)()}</g><rect x=".75" y=".75" width="38.5" height="38.5" rx="8.4" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="1.5"/></svg>`;
}

// ---------- the streak flame: a plump two-tone fire (grey when today is not done yet) ----------
export function fire(lit = true, cls = '') {
  const o = lit ? ['#FFB020', '#FF5A00'] : ['#D3D7DC', '#AEB4BC'];
  const i = lit ? ['#FFF6C2', '#FFC53D'] : ['#F2F4F6', '#D9DDE2'];
  const id = lit ? 'fl' : 'fd';
  return `<svg class="fire ${lit ? 'lit' : 'dim'} ${cls}" viewBox="0 0 24 28" aria-hidden="true">
    <defs><linearGradient id="${id}o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o[0]}"/><stop offset="1" stop-color="${o[1]}"/></linearGradient>
    <linearGradient id="${id}i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${i[0]}"/><stop offset="1" stop-color="${i[1]}"/></linearGradient></defs>
    <path d="M12 27c-5.4 0-9-3.6-9-8.6 0-4.4 3-7.2 4.8-10.6.6 2.3 1.8 3.6 3 4.3.3-3.7 2-7.1 4.7-9.6-.3 4 2.2 6.6 3.5 9 1.2 2.1 2 4.2 2 6.6C21 23.4 17.3 27 12 27z" fill="url(#${id}o)"/>
    <path d="M12.2 27c-2.8 0-4.6-1.8-4.6-4.3 0-2.8 2.3-4.3 3.5-6.5 1.3 2.1 4.8 3.7 4.8 6.8 0 2.3-1.6 4-3.7 4z" fill="url(#${id}i)"/>
    <path d="M6.6 18.4c.4-1.7 1.4-3 2.4-4.3" stroke="#fff" stroke-opacity=".55" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  </svg>`;
}

// ---------- Bubu's outfits and little scenes ----------
// A look adds layers to Bubu: back (behind), body (over the body), hat, face, front (props held in the wings) and fx
// (animated notes, snow, hearts). Looks with friends or a yurt are wider.
const G = '#F4C54A';
const nest = (svg, x, y, w, h) => svg.replace(/^\s*<svg class="[^"]*"/, `<svg class="nest" x="${x}" y="${y}" width="${w}" height="${h}"`);
const note = (x, y, c = '#3B2A6B', d = 0) =>
  `<g class="fx-up" style="animation-delay:${d}s"><g transform="translate(${x} ${y})"><path d="M0 0V-16l11-4v16" stroke="${c}" stroke-width="3" fill="none" stroke-linejoin="round"/><ellipse cx="-3" cy="0" rx="4.5" ry="3.5" fill="${c}"/><ellipse cx="8" cy="-4" rx="4.5" ry="3.5" fill="${c}"/></g></g>`;
const heart = (x, y, s = 1, d = 0) =>
  `<g class="fx-up" style="animation-delay:${d}s"><path transform="translate(${x} ${y}) scale(${s})" d="M0 5C-7-2-14 2-10 8l10 9 10-9c4-6-3-10-10-3z" fill="#FF5C8A"/></g>`;
const sparkle = (x, y, s = 1, d = 0, c = '#FFC400') =>
  `<g class="fx-tw" style="animation-delay:${d}s"><path transform="translate(${x} ${y}) scale(${s})" d="M0-10l2.6 7.4L10 0l-7.4 2.6L0 10l-2.6-7.4L-10 0l7.4-2.6z" fill="${c}"/></g>`;
const flakes = (pts) => pts.map(([x, y, d]) => `<g class="fx-fall" style="animation-delay:${d}s"><circle cx="${x}" cy="${y}" r="3.2" fill="#fff" stroke="#BFD9F2" stroke-width="1.5"/></g>`).join('');
const drops = (pts) => pts.map(([x, y, d]) => `<g class="fx-fall fast" style="animation-delay:${d}s"><path d="M${x} ${y}c-3 5-4 8 0 10 4-2 3-5 0-10z" fill="#5BB8F5"/></g>`).join('');
const steam = (x, y) => [0, 1, 2].map((i) => `<path class="fx-steam" style="animation-delay:${i * 0.6}s" d="M${x + (i - 1) * 12} ${y}c-6-8 6-12 0-20" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".85"/>`).join('');
const zz = `<g class="fx-up"><text x="150" y="30" font-size="24" font-weight="800" fill="#8F9BB3" font-family="system-ui">z</text></g><g class="fx-up" style="animation-delay:.9s"><text x="166" y="14" font-size="18" font-weight="800" fill="#AAB4C8" font-family="system-ui">z</text></g>`;
// wings that hug something held in front of the belly
const hug = () => wing(58, 150, -42, false, 0.8) + wing(142, 150, 42, true, 0.8);
const holdR = (x, y, deg, inner) => `<g transform="translate(${x} ${y}) rotate(${deg})">${inner}</g>`;
const POINT_R = () => WINGS.rest[0] + wing(144, 148, -100, true);
const RAISE_R = () => WINGS.rest[0] + `<g class="lk-raise">${wing(150, 140, -150, true)}</g>`;

// hats (drawn over the head)
const H = {
  takiya: `<path d="M50 46C52 14 76 2 104 2s52 12 54 44c-34 9-74 9-108 0z" fill="#B3202C"/><path d="M53 40c34 9 68 9 102 0" stroke="${G}" stroke-width="4" fill="none"/><path d="M88 32c-3-10 8-15 16-7 8-8 19-3 16 7M104 24V14M98 10l6-6 6 6-6 6z" stroke="${G}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="68" cy="28" r="3.2" fill="${G}"/><circle cx="140" cy="28" r="3.2" fill="${G}"/>`,
  borik: `<path d="M60 40C60 14 80 4 104 4s44 10 44 36z" fill="#C8303A"/><path d="M74 22c10-5 20-5 30 0s20 5 30 0" stroke="${G}" stroke-width="3" fill="none"/><rect x="46" y="32" width="116" height="20" rx="10" fill="#8B5A35"/><path d="M54 43q6-8 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0" stroke="#6E4528" stroke-width="2.5" fill="none" stroke-linecap="round"/><g class="lk-uki"><path d="M104 6c-14-4-24-16-22-28 10 4 18 16 22 28z" fill="#EFE9DC" stroke="#CFC7B6" stroke-width="2"/><path d="M104 6c14-4 24-16 22-28-10 4-18 16-22 28z" fill="#EFE9DC" stroke="#CFC7B6" stroke-width="2"/><path d="M104 6c-8-10-8-26 0-34 8 8 8 24 0 34z" fill="#FAF8F2" stroke="#CFC7B6" stroke-width="2"/></g><circle cx="104" cy="6" r="5" fill="${G}"/>`,
  turban: `<path d="M48 50c-2-28 22-46 56-46s58 18 56 46c-32 10-80 10-112 0z" fill="#FBFBF7" stroke="#D8D2C4" stroke-width="2.5"/><path d="M54 36c32 10 70 8 100-8M60 24c26 8 56 6 84-10M74 12c18 4 34 2 50-8" stroke="#D8D2C4" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="104" cy="34" r="7" fill="#2BB673" stroke="${G}" stroke-width="2.5"/>`,
  tymaq: `<path d="M48 50C50 18 76 4 104 4s54 14 56 46z" fill="#2F4A8A"/><path d="M78 20c16-4 36-4 52 0" stroke="${G}" stroke-width="3" fill="none"/><path d="M38 56c-6 24-2 46 10 56 10-4 14-24 12-50z" fill="#D9B48A" stroke="#A9825A" stroke-width="2"/><path d="M170 56c6 24 2 46-10 56-10-4-14-24-12-50z" fill="#D9B48A" stroke="#A9825A" stroke-width="2"/><path d="M42 54c4-14 30-22 62-22s58 8 62 22c-2 8-8 10-14 8-14-6-30-8-48-8s-34 2-48 8c-6 2-12 0-14-8z" fill="#E6C49A" stroke="#A9825A" stroke-width="2"/><circle cx="104" cy="2" r="6" fill="${G}"/>`,
  saukele: `<path d="M66 42L95-58h18l29 100z" fill="#D7263D"/><path d="M72 30h64M80 6h48M88-18h32M94-42h20" stroke="${G}" stroke-width="3"/><g fill="${G}"><circle cx="84" cy="18" r="3"/><circle cx="104" cy="18" r="3"/><circle cx="124" cy="18" r="3"/><circle cx="94" cy="-6" r="2.6"/><circle cx="114" cy="-6" r="2.6"/><circle cx="104" cy="-30" r="2.6"/></g><g class="lk-uki"><path d="M104-58c-10-8-12-22-4-30 8 8 10 22 4 30z" fill="#FAF8F2" stroke="#CFC7B6" stroke-width="2"/></g><path d="M66 42c-8 18-12 40-10 62M142 42c8 18 12 40 10 62" stroke="${G}" stroke-width="2.5" fill="none"/><circle cx="56" cy="106" r="4" fill="#D7263D"/><circle cx="152" cy="106" r="4" fill="#D7263D"/><rect x="56" y="38" width="96" height="10" rx="5" fill="${G}"/>`,
  ushanka: `<path d="M50 48C50 16 76 2 104 2s54 14 54 46z" fill="#5E3F2C"/><path d="M36 52c-8 4-10 26-2 36 8-2 14-16 14-30zM172 52c8 4 10 26 2 36-8-2-14-16-14-30z" fill="#7B5640"/><path d="M44 52c2-18 28-28 60-28s58 10 60 28c0 10-8 14-16 10-12-6-28-8-44-8s-32 2-44 8c-8 4-16 0-16-10z" fill="#8A6349"/><path d="M58 40l4-4M76 34l3-4M96 31v-5M116 31v-5M134 34l-3-4M150 40l-4-4" stroke="#6B4A35" stroke-width="3" stroke-linecap="round"/>`,
  kokoshnik: `<path d="M50 52C50 4 78-16 104-16s54 20 54 68c-14-8-32-12-54-12s-40 4-54 12z" fill="#C8102E" stroke="${G}" stroke-width="3"/><path d="M104-4l9 13-9 13-9-13z" fill="${G}"/><path d="M70 26c6-14 16-20 22-16M138 26c-6-14-16-20-22-16" stroke="${G}" stroke-width="3" fill="none" stroke-linecap="round"/><g fill="#FFF8EC">${[60, 70, 82, 94, 104, 114, 126, 138, 148].map((x, i) => `<circle cx="${x}" cy="${[30, 14, 2, -8, -11, -8, 2, 14, 30][i]}" r="3.2"/>`).join('')}</g>`,
  grad: `<path d="M68 40v14c20 10 52 10 72 0V40l-36 12z" fill="#3A3350"/><path d="M104 8L34 30l70 22 70-22z" fill="#2A2438"/><g class="lk-tassel"><path d="M104 30h42v26" stroke="${G}" stroke-width="3" fill="none"/><path d="M142 56h8l-1 12h-6z" fill="${G}"/></g><circle cx="104" cy="30" r="4" fill="${G}"/>`,
  chef: `<path d="M64 48h80V32H64z" fill="#fff" stroke="#DCDCE4" stroke-width="2.5"/><path d="M66 34c-18-4-20-28-2-32 4-16 24-20 34-8 8-12 28-10 32 4 18-2 24 24 6 36z" fill="#fff" stroke="#DCDCE4" stroke-width="2.5"/>`,
  crown: `<path d="M60 46L56 4l24 20 24-28 24 28 24-20-4 42z" fill="#FFC400" stroke="#E09B00" stroke-width="3" stroke-linejoin="round"/><circle cx="104" cy="30" r="6" fill="#E23D4B"/><circle cx="78" cy="34" r="4.5" fill="#3DA5F4"/><circle cx="130" cy="34" r="4.5" fill="#3DA5F4"/><path d="M62 40h84" stroke="#E09B00" stroke-width="3"/>`,
  party: `<g transform="rotate(14 104 30)"><path d="M76 42L104-26l28 68z" fill="#7C4DFF"/><path d="M84 22l40 4M92 4l26 4M98-12l12 2" stroke="#FFC400" stroke-width="4"/><circle cx="104" cy="-28" r="8" fill="#FF5A8A"/></g>`,
  wizard: `<path d="M68 44c10-30 22-60 54-78-6 22-2 44 18 78z" fill="#4A35B0"/><path d="M52 46c12-5 28-8 52-8s40 3 52 8c-6 9-98 9-104 0z" fill="#3B2A8C"/><path d="M104 6l2.5 6 6 .8-4.5 4 1.2 6-5.2-3-5.2 3 1.2-6-4.5-4 6-.8z" fill="#FFD43B"/><path d="M122-14a7 7 0 1 0 6 10 6 6 0 1 1-6-10z" fill="#FFD43B"/>`,
  phones: `<path d="M36 100c-6-60 30-90 68-90s74 30 68 90" stroke="#2E2E3A" stroke-width="9" fill="none" stroke-linecap="round"/><rect x="22" y="84" width="24" height="40" rx="11" fill="#FF5A5F"/><rect x="162" y="84" width="24" height="40" rx="11" fill="#FF5A5F"/><rect x="28" y="92" width="10" height="24" rx="5" fill="#FF8A8D"/>`,
  beanie: `<path d="M50 50C50 14 76 0 104 0s54 14 54 50z" fill="#3DA5F4"/><path d="M60 24h88M68 10h72" stroke="#fff" stroke-width="4" stroke-dasharray="7 6"/><rect x="44" y="38" width="120" height="18" rx="9" fill="#fff"/><circle cx="104" cy="-6" r="13" fill="#fff"/>`,
  beret: `<g transform="rotate(-10 104 30)"><path d="M46 42c0-22 26-34 60-32s54 14 52 32c-22 8-90 8-112 0z" fill="#E5484D"/><path d="M104 12V2" stroke="#E5484D" stroke-width="5" stroke-linecap="round"/></g>`,
  safari: `<path d="M34 46c10-8 38-12 70-12s60 4 70 12c-8 9-132 9-140 0z" fill="#B8955C"/><path d="M62 42c0-28 18-38 42-38s42 10 42 38z" fill="#CBA86E"/><path d="M62 34c26 6 58 6 84 0" stroke="#7A5A30" stroke-width="5"/>`,
  nightcap: `<path d="M50 48C50 14 80 2 108 4c26 2 46 22 62 50l-14 4c-10-14-20-22-30-24l-2 14z" fill="#6C8CFF"/><path d="M90 20l6 4M120 14l4 6M146 30l6 2" stroke="#fff" stroke-width="3" stroke-linecap="round"/><rect x="44" y="38" width="100" height="16" rx="8" fill="#fff"/><circle class="lk-pom" cx="170" cy="62" r="10" fill="#fff"/>`,
  headband: `<path d="M40 58c30-14 98-14 128 0v13c-30-12-98-12-128 0z" fill="#E5484D"/><path d="M42 64c30-11 94-11 124 0" stroke="#fff" stroke-width="2.5" fill="none"/><path class="lk-band" d="M166 62c10 4 18 2 24-6M166 68c10 6 20 6 26 2" stroke="#E5484D" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  straw: `<ellipse cx="104" cy="42" rx="72" ry="13" fill="#E9C46A" stroke="#C9A042" stroke-width="2"/><path d="M68 42c0-28 16-38 36-38s36 10 36 38z" fill="#F0CE7A" stroke="#C9A042" stroke-width="2"/><path d="M68 34c24 6 48 6 72 0" stroke="#58CC02" stroke-width="6"/><circle cx="76" cy="34" r="6" fill="#FF7BA3"/><circle cx="76" cy="34" r="2.5" fill="#FFC400"/>`,
  helmet: `<circle cx="104" cy="88" r="86" fill="rgba(200,235,255,.12)" stroke="#D9E2EC" stroke-width="7"/><path d="M46 42q22-26 54-30" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".85"/><rect x="74" y="168" width="60" height="14" rx="7" fill="#D9E2EC"/>`,
  cap: `<path d="M56 46c0-28 20-40 48-40s48 12 48 40z" fill="#58CC02"/><path d="M140 42c18-2 36 2 42 10-10 5-32 3-44-3z" fill="#46A302"/><circle cx="104" cy="8" r="4" fill="#46A302"/><path d="M80 20q24-8 48 0" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>`,
  aviator: `<path d="M40 72C38 22 70 4 104 4s66 18 64 68c-6 2-10-2-12-8-8-24-28-34-52-34s-44 10-52 34c-2 6-6 10-12 8z" fill="#8B5A35"/><path d="M74 12q30-10 60 0" stroke="#6E4528" stroke-width="3" fill="none"/><circle cx="80" cy="46" r="13" fill="#9FD8FF" stroke="#C98A4B" stroke-width="5"/><circle cx="128" cy="46" r="13" fill="#9FD8FF" stroke="#C98A4B" stroke-width="5"/><path d="M93 46h22" stroke="#C98A4B" stroke-width="5"/><path d="M76 42l6-4" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
  wreath: `<path d="M44 52C48 18 74 6 104 6s56 12 60 46" stroke="#58A845" stroke-width="7" fill="none" stroke-linecap="round"/>${[[48, 40, '#FF7BA3'], [62, 22, '#FFC400'], [82, 11, '#B693FF'], [104, 7, '#FF7BA3'], [126, 11, '#FFC400'], [146, 22, '#B693FF'], [160, 40, '#FF7BA3']].map(([x, y, c]) => `<g transform="translate(${x} ${y})"><circle r="8" fill="${c}"/><circle r="3.2" fill="#fff"/></g>`).join('')}`,
};
// things worn on the face
const F = {
  glasses: `<g stroke="#3A2E2A" stroke-width="5" fill="rgba(255,255,255,.18)"><circle cx="68" cy="90" r="23"/><circle cx="132" cy="90" r="23"/></g><path d="M91 86q9-6 18 0" stroke="#3A2E2A" stroke-width="5" fill="none"/>`,
  shades: `<path d="M42 78h50v14c0 14-8 20-24 20s-26-6-26-20zM110 78h50v14c0 14-8 20-24 20s-26-6-26-20z" fill="#1E1E2A"/><path d="M92 84q10-6 18 0" stroke="#1E1E2A" stroke-width="4" fill="none"/><path d="M52 86h14M120 86h14" stroke="#fff" stroke-opacity=".55" stroke-width="3.5" stroke-linecap="round"/>`,
};
const CHAPAN = `<path d="M52 152c-8 22-4 46 12 60h28v-74c-18-2-30 4-40 14z" fill="#3D2A7A"/><path d="M152 152c8 22 4 46-12 60h-28v-74c18-2 30 4 40 14z" fill="#3D2A7A"/><path d="M92 138v74M112 138v74M56 208h36M112 208h36" stroke="${G}" stroke-width="4"/><path d="M64 192l7 7 7-7-7-7zM126 192l7 7 7-7-7-7z" fill="${G}"/>`;
const DOMBRA = holdR(92, 192, 48, `<rect x="-4" y="-106" width="8" height="84" rx="3" fill="#7A4A22"/><rect x="-6" y="-116" width="12" height="14" rx="3" fill="#5E3714"/><path d="M0-26c16 0 25 14 23 29-2 16-12 25-23 25s-21-9-23-25c-2-15 7-29 23-29z" fill="#D39556" stroke="#8A5A2B" stroke-width="3"/><circle cx="0" cy="6" r="5.5" fill="#5A3A1C"/><path d="M-6 20h12" stroke="#5A3A1C" stroke-width="3"/><path d="M-1.6-106V20M1.6-106V20" stroke="#FFF3D6" stroke-width=".9"/>`);
const BALALAIKA = holdR(92, 194, 42, `<rect x="-3.5" y="-104" width="7" height="80" rx="3" fill="#7A4A22"/><rect x="-6" y="-114" width="12" height="12" rx="3" fill="#5E3714"/><path d="M0-28L28 22H-28z" fill="#E0A458" stroke="#9A6227" stroke-width="3" stroke-linejoin="round"/><circle cx="0" cy="6" r="5" fill="#5A3A1C"/><path d="M-1.8-104V18M0-104V18M1.8-104V18" stroke="#FFF3D6" stroke-width=".7"/>`);
const STRUM = `<g class="lk-strum">${wing(58, 150, -38)}</g>`;
const bowl = (body, top, deco) => `<g transform="translate(100 168) scale(1.12)">${top}<path d="M-32-8h64c-2 22-14 32-32 32s-30-10-32-32z" fill="${body}" stroke="${deco}" stroke-width="3"/><path d="M-28 0h56" stroke="${deco}" stroke-width="3.5"/><g fill="${deco}"><circle cx="-16" cy="10" r="2.6"/><circle cx="0" cy="13" r="2.6"/><circle cx="16" cy="10" r="2.6"/></g></g>`;
const flagKZ = `<g class="lk-flag"><path d="M173-40C150-48 132-32 106-40V0c26 8 44-8 67 0z" fill="#00AFCA"/><circle cx="140" cy="-22" r="7" fill="#FEC50C"/><circle cx="140" cy="-22" r="11.5" stroke="#FEC50C" stroke-width="3" stroke-dasharray="2.2 2.6" fill="none"/><path d="M126-8q14 8 28 0q-14 3-28 0z" fill="#FEC50C"/><path d="M166-36v34" stroke="#FEC50C" stroke-width="3" stroke-dasharray="4 3"/></g>`;

export const LOOKS = {
  // Kazakh
  takiya: { lang: 'kk', hat: H.takiya, wings: () => WINGS.wave.join('') },
  borik: { lang: 'kk', box: '0 -34 200 264', hat: H.borik, body: CHAPAN, noScarf: true },
  chapan: { lang: 'kk', hat: H.takiya, body: CHAPAN, noScarf: true, wings: () => WINGS.wave.join('') },
  dombra: { lang: 'kk', box: '0 -4 200 234', hat: H.takiya, body: CHAPAN, noScarf: true, wings: () => wing(144, 148, -138, true), front: DOMBRA + STRUM, fx: note(30, 60, '#3B2A6B', 0) + note(176, 48, '#B3202C', 0.8), eyes: 'happy' },
  flag: { lang: 'kk', box: '0 -52 200 282', back: `<rect x="173" y="-44" width="6" height="256" rx="3" fill="#8A5A2B"/><circle cx="176" cy="-46" r="6" fill="${G}"/>${flagKZ}`, hat: H.takiya, wings: RAISE_R },
  yurt: { lang: 'kk', wide: true, box: '-104 -6 304 236', back: nest(yurt(), -104, 70, 168, 145), wings: () => WINGS.wave.join(''), hat: H.borik, anim: 'out' },
  horse: { lang: 'kk', wide: true, box: '0 0 282 230', back: nest(horse('happy'), 140, 92, 142, 104), wings: POINT_R, fx: heart(176, 50, 1, 0) + heart(196, 70, 0.8, 0.7) + heart(160, 30, 0.7, 1.4), eyes: 'happy' },
  tea: { lang: 'kk', wings: () => '', front: bowl('#fff', `<ellipse cx="0" cy="-8" rx="31" ry="5" fill="#C9772E"/>`, '#2F6FB5') + hug(), fx: steam(100, 158) },
  baursak: { lang: 'kk', wings: () => '', front: `<g transform="translate(100 186)"><ellipse cx="0" cy="8" rx="42" ry="10" fill="#fff" stroke="#D9C9A0" stroke-width="2.5"/>${[[-22, -6], [0, -8], [20, -4], [-10, -20], [12, -20]].map(([x, y]) => `<rect x="${x - 10}" y="${y - 8}" width="20" height="17" rx="7" fill="#E9A23B" stroke="#C47F22" stroke-width="2"/><path d="M${x - 4} ${y - 3}l5 -2" stroke="#F7CF7A" stroke-width="2.5" stroke-linecap="round"/>`).join('')}</g>${hug()}`, fx: steam(100, 152) + sparkle(54, 140, 0.8, 0.3), eyes: 'happy' },
  kymyz: { lang: 'kk', wings: () => '', front: bowl('#9B5E2E', `<ellipse cx="0" cy="-8" rx="31" ry="5" fill="#FFFDF5"/>`, G) + hug(), fx: sparkle(150, 140, 0.8, 0) + sparkle(50, 150, 0.6, 0.6) },
  turban: { lang: 'kk', hat: H.turban, wings: POINT_R },
  tymaq: { lang: 'kk', hat: H.tymaq, fx: flakes([[20, 30, 0], [180, 10, 0.8], [36, 120, 1.6], [186, 110, 2.2], [150, 0, 1.2]]) },
  saukele: { lang: 'kk', box: '0 -92 200 322', hat: H.saukele, eyes: 'happy', wings: () => WINGS.cheer.join('') },
  tulips: { lang: 'kk', wings: () => '', front: `<g transform="translate(100 178)">${[[-14, -30, '#E5484D', -14], [0, -38, '#FF7BA3', 0], [14, -30, '#FFC400', 14]].map(([x, y, c, r]) => `<path d="M0 26L${x} ${y + 10}" stroke="#4CAF50" stroke-width="4" stroke-linecap="round"/><g transform="translate(${x} ${y}) rotate(${r})"><path d="M-9 0c0 12 18 12 18 0l-3-12-6 6-6-6-3 12z" fill="${c}"/></g>`).join('')}<path d="M-12 16h24l-4 14h-16z" fill="#C9E7A8"/></g>${hug()}`, fx: heart(160, 60, 0.9, 0.3), eyes: 'happy' },
  // Russian
  ushanka: { lang: 'ru', hat: H.ushanka, fx: flakes([[20, 30, 0], [180, 10, 0.8], [36, 120, 1.6], [186, 110, 2.2], [150, 0, 1.2]]) },
  matryoshka: { lang: 'ru', wings: () => '', front: `<g transform="translate(100 172)"><path d="M0-34c12 0 16 10 14 18 10 6 14 18 12 30-2 10-12 16-26 16s-24-6-26-16c-2-12 2-24 12-30-2-8 2-18 14-18z" fill="#D7263D" stroke="#9E1B2C" stroke-width="2"/><ellipse cx="0" cy="-17" rx="10" ry="9.5" fill="#FFE2C4"/><circle cx="-3.6" cy="-18" r="1.6" fill="#333"/><circle cx="3.6" cy="-18" r="1.6" fill="#333"/><circle cx="-6" cy="-13.5" r="2.4" fill="#F48A8A"/><circle cx="6" cy="-13.5" r="2.4" fill="#F48A8A"/><ellipse cx="0" cy="12" rx="14" ry="12" fill="#FFF3D6"/><circle cx="0" cy="12" r="5" fill="#F4C54A"/>${[0, 72, 144, 216, 288].map((a) => `<circle cx="${(Math.cos((a * Math.PI) / 180) * 8).toFixed(1)}" cy="${(12 + Math.sin((a * Math.PI) / 180) * 8).toFixed(1)}" r="3.4" fill="#E5484D"/>`).join('')}</g>${hug()}`, eyes: 'happy' },
  balalaika: { lang: 'ru', box: '0 -4 200 234', wings: () => wing(144, 148, -138, true), front: BALALAIKA + STRUM, fx: note(30, 60, '#3B2A6B', 0) + note(176, 46, '#C8102E', 0.8), eyes: 'happy' },
  kokoshnik: { lang: 'ru', box: '0 -24 200 254', hat: H.kokoshnik, wings: () => WINGS.wave.join('') },
  bliny: { lang: 'ru', wings: () => '', front: `<g transform="translate(100 186)"><ellipse cx="0" cy="10" rx="42" ry="10" fill="#fff" stroke="#D9C9A0" stroke-width="2.5"/>${[6, 0, -6, -12, -18].map((y) => `<ellipse cx="0" cy="${y}" rx="30" ry="7" fill="#F2C26B" stroke="#D9A040" stroke-width="2"/>`).join('')}<rect x="-7" y="-30" width="14" height="10" rx="2" fill="#FFE98A"/></g>${hug()}`, fx: steam(100, 150), eyes: 'happy' },
  // everyone
  cat: { wide: true, box: '0 0 250 230', front: nest(cat('ginger', 'loaf'), 132, 150, 112, 76), wings: POINT_R, fx: `<g class="fx-pop"><rect x="196" y="108" width="40" height="30" rx="13" fill="#fff" stroke="#E6D9C8" stroke-width="2.5"/><path d="M204 136l-6 12 14-11z" fill="#fff" stroke="#E6D9C8" stroke-width="2.5" stroke-linejoin="round"/><path d="M216 117c-4-4-9-1-7 3l7 6 7-6c2-4-3-7-7-3z" fill="#FF5C8A"/></g>`, eyes: 'happy' },
  grad: { hat: H.grad, wings: POINT_R, front: holdR(176, 140, -24, `<rect x="-24" y="-7" width="48" height="14" rx="7" fill="#FFF8E6" stroke="#D9C9A0" stroke-width="2"/><rect x="-4" y="-8" width="8" height="16" fill="#D7263D"/>`), fx: sparkle(30, 40, 1, 0) + sparkle(186, 20, 0.8, 0.7) },
  chef: { hat: H.chef, wings: POINT_R, front: holdR(178, 146, -30, `<rect x="-2.5" y="-6" width="5" height="46" rx="2.5" fill="#B9773A"/><ellipse cx="0" cy="-15" rx="8" ry="11" fill="#C98A4B"/>`), fx: steam(40, 120) },
  crown: { hat: H.crown, wings: () => WINGS.cheer.join(''), fx: sparkle(30, 30, 1, 0) + sparkle(180, 14, 0.9, 0.5) + sparkle(20, 120, 0.7, 1) + sparkle(186, 120, 0.8, 1.4), eyes: 'happy' },
  party: { box: '0 -40 218 270', hat: H.party, wings: RAISE_R, back: `<path d="M172 100C176 60 194 40 192 8" stroke="#888" stroke-width="2" fill="none"/>`, front: `<g class="lk-balloon"><ellipse cx="192" cy="-14" rx="18" ry="22" fill="#FF5A8A"/><ellipse cx="186" cy="-22" rx="5" ry="7" fill="#fff" opacity=".5"/><path d="M189 8l3 4 3-4z" fill="#FF5A8A"/></g>`, fx: sparkle(24, 40, 0.8, 0, '#7C4DFF') + sparkle(30, 140, 0.7, 0.8, '#58CC02'), eyes: 'happy' },
  wizard: { box: '0 -40 210 270', hat: H.wizard, wings: POINT_R, front: holdR(180, 142, 40, `<rect x="-3" y="-34" width="6" height="40" rx="3" fill="#3A2E2A"/><path d="M0-48l3.5 8 8.5 1-6.4 5.6 2 8.4-7.6-4.4-7.6 4.4 2-8.4-6.4-5.6 8.5-1z" fill="#FFD43B"/>`), fx: sparkle(200, 96, 0.8, 0) + sparkle(186, 70, 0.6, 0.5, '#B693FF') + sparkle(206, 128, 0.5, 1) },
  music: { hat: H.phones, eyes: 'closed', fx: note(20, 50, '#3B2A6B', 0) + note(186, 40, '#FF5A5F', 0.7) + note(30, 150, '#3DA5F4', 1.4) },
  reading: { face: F.glasses, wings: () => '', front: `<g transform="translate(100 184)"><path d="M0-6C-12-14-30-14-40-8v30c10-6 28-6 40 2z" fill="#fff" stroke="#3D7BD9" stroke-width="3" stroke-linejoin="round"/><path d="M0-6c12-8 30-8 40-2v30c-10-6-28-6-40 2z" fill="#fff" stroke="#3D7BD9" stroke-width="3" stroke-linejoin="round"/><path d="M-32 2h22M-32 10h22M10 2h22M10 10h22" stroke="#B9C7DE" stroke-width="2.5"/></g>${hug()}` },
  summer: { face: F.shades, wings: POINT_R, front: holdR(176, 140, 15, `<path d="M-10 0L0 34 10 0z" fill="#E0A458"/><path d="M-6 6l8 8M-2 0l9 9" stroke="#C4863F" stroke-width="1.5"/><circle cx="0" cy="-6" r="11" fill="#FF9EC2"/><circle cx="-6" cy="-14" r="8" fill="#FFF3D6"/>`), fx: `<g class="fx-tw"><circle cx="28" cy="30" r="13" fill="#FFC400"/><path d="M28 8v-6M28 52v6M6 30H0M50 30h6M12 14l-4-4M44 14l4-4M12 46l-4 4M44 46l4 4" stroke="#FFC400" stroke-width="3" stroke-linecap="round"/></g>` },
  winter: { hat: H.beanie, scarf: `<path d="M50 136q50 24 100 0l-4 13q-46 30-92 0z" fill="#E5484D"/><path d="M60 146l-6 34h14l4-30z" fill="#E5484D"/><path d="M56 160h12M55 170h12" stroke="#fff" stroke-width="3"/>`, fx: flakes([[20, 30, 0], [180, 10, 0.8], [36, 120, 1.6], [186, 110, 2.2], [150, 0, 1.2], [70, 6, 2.6]]) },
  rain: { box: '0 -60 210 290', wings: RAISE_R, back: '', front: `<path d="M172 104L122-6" stroke="#555" stroke-width="4" stroke-linecap="round"/><path d="M172 104c4 8-4 14-10 8" stroke="#555" stroke-width="4" fill="none" stroke-linecap="round"/><g class="lk-umb"><path d="M34-2C42-58 202-58 210-2c-14-8-30-8-44 0-14-8-30-8-44 0-14-8-30-8-44 0-14-8-30-8-44 0z" fill="#FF5A5F"/><path d="M78-2c4-30 18-46 44-50M166-2c-4-30-18-46-44-50" stroke="#E23D4B" stroke-width="3" fill="none"/></g>`, fx: drops([[14, 40, 0], [10, 120, 0.5], [200, 60, 0.3], [196, 150, 0.9], [26, 190, 1.2]]) },
  painter: { hat: H.beret, wings: POINT_R, front: `<path d="M14 182c-6-22 18-38 40-30 14 5 10 16 2 18-8 2-4 12 4 14 6 2 2 14-14 14-14 0-28-6-32-16z" fill="#F2D3A6" stroke="#B98B53" stroke-width="2"/><circle cx="26" cy="168" r="5" fill="#E5484D"/><circle cx="40" cy="162" r="5" fill="#3DA5F4"/><circle cx="24" cy="184" r="5" fill="#58CC02"/><circle cx="38" cy="192" r="5" fill="#FFC400"/>${holdR(180, 146, -30, `<rect x="-2.5" y="-4" width="5" height="42" rx="2" fill="#7A4A22"/><path d="M-4-4h8l-1-14q-3-7-6 0z" fill="#3DA5F4"/>`)}`, fx: sparkle(196, 100, 0.7, 0.2, '#3DA5F4') },
  explorer: { hat: H.safari, wings: POINT_R, front: holdR(182, 136, 0, `<circle r="15" fill="rgba(180,220,255,.5)" stroke="#5B4636" stroke-width="5"/><path d="M-6-5a7 7 0 0 1 8-3" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M9 12l12 18" stroke="#5B4636" stroke-width="7" stroke-linecap="round"/>`) },
  sleepy: { hat: H.nightcap, eyes: 'closed', mouth: false, fx: zz },
  sport: { hat: H.headband, wings: () => WINGS.cheer.join(''), front: `<g class="lk-ball"><circle cx="34" cy="200" r="18" fill="#fff" stroke="#333" stroke-width="2.5"/><path d="M34 191l8 6-3 9h-10l-3-9z" fill="#333"/><path d="M34 191v-9M42 197l9-3M39 206l5 8M29 206l-5 8M26 197l-9-3" stroke="#333" stroke-width="2"/></g>`, eyes: 'happy' },
  garden: { box: '0 0 222 230', hat: H.straw, wings: POINT_R, front: `<g transform="translate(176 168)"><path d="M-16-14h26v24c0 4-4 7-13 7s-13-3-13-7z" fill="#3DA5F4"/><path d="M10-8l20-14" stroke="#3DA5F4" stroke-width="5" stroke-linecap="round"/><path d="M-16-8c-9 0-9 13 0 13" stroke="#2C86D1" stroke-width="3" fill="none"/></g><g transform="translate(206 206)"><path d="M-10 0h20l-3 16h-14z" fill="#C9773E"/><path d="M0 0v-12M0-8c-6 0-9-4-9-8 5 0 9 3 9 8zM0-10c5 0 8-4 8-8-5 0-8 3-8 8z" stroke="#4CAF50" stroke-width="3" fill="#4CAF50"/></g>`, fx: drops([[208, 158, 0], [212, 170, 0.4], [204, 180, 0.8]]) },
  space: { box: '-8 -8 216 246', hat: H.helmet, crest: true, fx: sparkle(14, 20, 0.8, 0, '#fff') + sparkle(196, 30, 0.7, 0.6, '#FFD43B') + sparkle(10, 150, 0.6, 1.2, '#B693FF') + `<g class="fx-tw" style="animation-delay:.4s"><circle cx="196" cy="160" r="9" fill="#FFB86B"/><ellipse cx="196" cy="160" rx="16" ry="4" fill="none" stroke="#C98A4B" stroke-width="2.5"/></g>` },
  photo: { wings: () => '', front: `<g transform="translate(100 178)"><rect x="-30" y="-17" width="60" height="36" rx="8" fill="#3A3A48"/><rect x="-18" y="-24" width="18" height="9" rx="2" fill="#3A3A48"/><circle r="12" fill="#9FB7D9" stroke="#24242E" stroke-width="4"/><circle cx="-3.5" cy="-3.5" r="3.5" fill="#fff"/><rect x="17" y="-12" width="8" height="5" rx="1" fill="#FFC400"/></g>${hug()}`, fx: `<g class="fx-flash"><circle cx="122" cy="166" r="16" fill="#fff"/></g>`, eyes: 'happy' },
  travel: { hat: H.cap, wings: () => '', front: `<g transform="translate(100 182)"><path d="M-38-16l25-6 25 6 25-6v34l-25 6-25-6-25 6z" fill="#FFF3D6" stroke="#C9A96E" stroke-width="2" stroke-linejoin="round"/><path d="M-13-22v34M12-16v34" stroke="#C9A96E" stroke-width="2"/><path d="M-28 6c10-14 22 2 32-8s16 4 22-4" stroke="#E5484D" stroke-width="2.5" stroke-dasharray="4 3" fill="none"/><path d="M26-8l-4-4m4 0l-4 4" stroke="#E5484D" stroke-width="2.5"/></g>${hug()}` },
  gift: { wings: () => '', front: `<g transform="translate(100 184)"><rect x="-28" y="-18" width="56" height="38" rx="5" fill="#FF5A8A"/><rect x="-5" y="-18" width="10" height="38" fill="#FFC400"/><g class="lk-lid"><rect x="-32" y="-28" width="64" height="12" rx="4" fill="#FF7BA3"/><rect x="-5" y="-28" width="10" height="12" fill="#FFC400"/><path d="M0-28c-14-16-28-6-16 0zM0-28c14-16 28-6 16 0z" fill="#FFC400"/></g></g>${hug()}`, fx: sparkle(150, 150, 0.8, 0) + sparkle(50, 140, 0.7, 0.6), eyes: 'happy' },
  pilot: { hat: H.aviator, scarf: `<path d="M50 136q50 24 100 0l-4 13q-46 30-92 0z" fill="#FFFFFF" stroke="#E2E2EA" stroke-width="2"/><path class="lk-tail" d="M60 144c-18 6-34 0-48 8 14 4 32 6 50 0z" fill="#FFFFFF" stroke="#E2E2EA" stroke-width="2"/>`, wings: () => WINGS.wave.join(''), fx: `<g class="fx-wind" stroke="#BFD9F2" stroke-width="3" stroke-linecap="round" fill="none"><path d="M8 60h26M2 76h20M12 190h22"/></g>` },
  flowers: { hat: H.wreath, fx: `<g class="lk-fly"><path d="M176 40c-10-10-18 0-10 6-8 6 2 14 10 4 8 10 18 2 10-4 8-6 0-16-10-6z" fill="#B693FF"/><path d="M176 38v14" stroke="#3A2E2A" stroke-width="2"/></g>`, eyes: 'happy' },
};
export const lookKeys = (target, { wide = true } = {}) =>
  Object.keys(LOOKS).filter((k) => (!LOOKS[k].lang || LOOKS[k].lang === target) && (wide || !LOOKS[k].wide));
// the same look for a whole day
export const lookOfDay = (target, salt = 0) => {
  const keys = lookKeys(target, { wide: false });
  const d = Math.floor(Date.now() / 864e5);
  return keys[(d * 7 + salt) % keys.length];
};
