// fx.js — small rewards on the screen: candy wrappers fly out of a right answer, every tap answers with a ring and sparks.
// Drawn over the page, never catches a touch, switched off when the phone asks for less motion.
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const COLS = ['#ffc800', '#4fc3e8', '#ce82ff', '#58cc02', '#ff8a65', '#ff7eb6'];
const EXTRA = ['★', '♥', '✦', '●', '✿'];
let turn = 0;
function layer() {
  let l = document.getElementById('fxLayer');
  if (!l) {
    l = document.createElement('div');
    l.id = 'fxLayer';
    l.setAttribute('aria-hidden', 'true');
    document.body.append(l);
  }
  return l;
}
const rnd = (a, b) => a + Math.random() * (b - a);
function fly(el, frames, ms, delay = 0, easing = 'linear') {
  layer().append(el);
  const a = el.animate(frames, { duration: ms, delay, easing, fill: 'both' });
  const gone = () => el.remove();
  a.onfinish = gone;
  a.oncancel = gone;
  setTimeout(gone, ms + delay + 400); // a hidden page may never report the end
}

// Wrappers fly out of a box on all sides, then fall. Each time a different small shape flies with them.
export function wrappers(box, n = 14) {
  if (!box || calm()) return;
  const r = box.getBoundingClientRect();
  if (!r.width) return;
  const extra = EXTRA[turn++ % EXTRA.length];
  const at = (x, y, rot, sc) => `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${rot}deg) scale(${sc})`;
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2 + rnd(-0.2, 0.2);
    const candy = k % 3 !== 2;
    const p = document.createElement('i');
    p.className = candy ? 'fx-candy' : 'fx-glyph';
    if (!candy) p.textContent = extra;
    p.style.setProperty('--c', COLS[(k + turn) % COLS.length]);
    // start near the edge of the box, not in its middle, so that the word stays readable
    p.style.left = r.left + r.width / 2 + Math.cos(a) * r.width * 0.42 + 'px';
    p.style.top = r.top + r.height / 2 + Math.sin(a) * r.height * 0.42 + 'px';
    const dx = Math.cos(a) * rnd(34, 78);
    const dy = Math.sin(a) * rnd(26, 58) - rnd(18, 46);
    const s = rnd(0.8, 1.25);
    const rot = rnd(-300, 300);
    fly(p, [
      { transform: at(0, 0, 0, 0.2), opacity: 1, easing: 'cubic-bezier(.15,.75,.4,1)' },
      { transform: at(dx, dy, rot * 0.6, s), opacity: 1, offset: 0.4, easing: 'cubic-bezier(.5,0,.9,.6)' },
      { transform: at(dx * 1.25, dy + rnd(90, 150), rot, s * 0.8), opacity: 0 },
    ], rnd(850, 1150), rnd(0, 50));
  }
}

// A tap: a ring that opens and five sparks.
export function tapSpark(x, y) {
  if (calm()) return;
  const c = COLS[turn++ % COLS.length];
  const ring = document.createElement('i');
  ring.className = 'fx-ring';
  ring.style.cssText = `left:${x}px;top:${y}px;--c:${c}`;
  fly(ring, [{ transform: 'translate(-50%,-50%) scale(.2)', opacity: 0.7 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 0 }], 380, 0, 'ease-out');
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2 + rnd(-0.3, 0.3);
    const d = document.createElement('i');
    d.className = 'fx-dot';
    d.style.cssText = `left:${x}px;top:${y}px;--c:${COLS[(turn + k) % COLS.length]}`;
    const go = (q, s) => `translate(-50%,-50%) translate(${Math.cos(a) * q}px, ${Math.sin(a) * q}px) scale(${s})`;
    fly(d, [{ transform: go(8, 1), opacity: 1 }, { transform: go(30, 0.3), opacity: 0 }], 420, 0, 'ease-out');
  }
}

// One listener for the whole app: every button answers to a tap.
export function tapEffects() {
  document.addEventListener('click', (e) => {
    const b = e.target.closest?.('button');
    if (!b || b.disabled) return;
    if (e.clientX || e.clientY) return tapSpark(e.clientX, e.clientY);
    const r = b.getBoundingClientRect(); // pressed with the keyboard
    if (r.width) tapSpark(r.left + r.width / 2, r.top + r.height / 2);
  }, true);
}
