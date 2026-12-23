// Small time lines for tenses, without words: the grey line is time, the yellow face is NOW.
// A blue bar is something that goes on; dots are times it happened. A word row names one as ':t-still'.
const X = 76; // where NOW stands
const axis = '<path d="M6 58H94" stroke="#D5DCE3" stroke-width="4" stroke-linecap="round"/><path d="M89 52L95 58L89 64" fill="none" stroke="#D5DCE3" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
const now = `<path d="M${X} 34V58" stroke="#F2B632" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 6"/><circle cx="${X}" cy="22" r="12" fill="#FFD447"/><circle cx="${X - 4}" cy="20" r="1.8" fill="#4B4B4B"/><circle cx="${X + 4}" cy="20" r="1.8" fill="#4B4B4B"/><path d="M${X - 4} 26Q${X} 29.5 ${X + 4} 26" fill="none" stroke="#4B4B4B" stroke-width="1.8" stroke-linecap="round"/>`;
const bar = (a, b, col = '#56A3C4') => `<path d="M${a} 58H${b}" stroke="${col}" stroke-width="13" stroke-linecap="round"/>`;
const dot = (x, col = '#56A3C4', r = 6.5) => `<circle cx="${x}" cy="58" r="${r}" fill="${col}"/>`;
const stop = (x) => `<path d="M${x} 45V71" stroke="#E0697A" stroke-width="4.5" stroke-linecap="round"/>`;
const star = (x) => `<path d="M${x} 74L${x - 7} 86H${x + 7}Z" fill="#E0697A"/><path d="M${x} 44V72" stroke="#E0697A" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 5.5"/>`;
const gap = (a, b) => `<path d="M${a} 58H${b}" stroke="#E0697A" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 8"/>`;
const TIME = {
  't-done': bar(16, 44) + stop(53), // went on for a while and ended
  't-still': bar(16, X) + '<path d="M84 50L92 58L84 66" fill="none" stroke="#56A3C4" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>', // began then, goes on now
  't-used': [14, 26, 38, 50].map((x) => dot(x, '#56A3C4', 5)).join('') + stop(60), // again and again, not any more
  't-now': bar(X - 9, X + 9), // now, these days
  't-off': dot(18) + gap(30, 66), // the last time was long ago, nothing since
  't-back': bar(14, 32) + gap(42, 56) + bar(66, X + 4), // did it, stopped, does it again
  't-gap': bar(14, 44) + gap(56, 94), // it ended, nothing new yet
  't-before': bar(12, 40) + star(48), // went on up to a moment in the past
  't-during': bar(20, 56) + star(38), // was going on when something happened
  't-once': dot(40), // one moment in the past
  't-ever': [16, 34, 54].map((x) => dot(x, '#A9D2E4', 5.5)).join('') + '<path d="M10 78H76M10 74V82M76 74V82" stroke="#A9D2E4" stroke-width="3" stroke-linecap="round" fill="none"/>', // some time in life up to now
  't-never': '<path d="M10 78H76M10 74V82M76 74V82" stroke="#E0697A" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M36 51L50 65M50 51L36 65" stroke="#E0697A" stroke-width="5" stroke-linecap="round"/>', // not once up to now
  't-just': dot(X - 12), // a moment ago
  't-soon': dot(90, '#56A3C4', 5.5), // a moment from now
};
export const timeSvg = (name, cls = '') => (TIME[name] ? `<svg class="emo ${cls}" viewBox="0 0 100 100" aria-hidden="true">${axis}${TIME[name]}${now}</svg>` : '');
