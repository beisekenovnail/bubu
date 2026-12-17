// Kazakh endings: which form of a case or plural ending a word takes (vowel harmony + the last sound).
// Used by the "choose the ending" and "find the mistake" tasks. A word is used only when it is a known
// course word + an ending AND these rules give exactly the form written in the course, so the right
// answer is always the course's own spelling and every other option is a form Kazakh does not use.

const BACK = 'аоұы';
const FRONT = 'әөүіе';
const VOICELESS = 'птқксшщфхһцчбвгд'; // б в г д at the end of a word sound voiceless too
const NASAL = 'мнң';
const SON = 'лруйзж'; // other voiced consonants
const VOWEL = 'аәеиоөұүыіэюяё';

// last vowel that decides harmony (и, у, ю, э, ё are skipped; no clear vowel -> null)
function harmony(stem) {
  for (let i = stem.length - 1; i >= 0; i--) {
    const ch = stem[i];
    if (BACK.includes(ch) || ch === 'я') return 'b';
    if (FRONT.includes(ch)) return 'f';
  }
  return null;
}
function sound(stem) {
  const ch = stem[stem.length - 1];
  if (ch === 'у' || ch === 'и') return 'vowel'; // су, ту, такси end like vowels for these endings
  if (VOWEL.includes(ch)) return 'vowel';
  if (NASAL.includes(ch)) return 'nasal';
  if (SON.includes(ch)) return ch === 'р' || ch === 'й' ? 'ry' : 'son';
  if (VOICELESS.includes(ch)) return 'voiceless';
  return null;
}
// back forms of every ending, by the last sound
const FAMS = {
  pl: { vowel: 'лар', ry: 'лар', son: 'дар', nasal: 'дар', voiceless: 'тар', all: ['лар', 'дар', 'тар'] },
  loc: { vowel: 'да', ry: 'да', son: 'да', nasal: 'да', voiceless: 'та', all: ['да', 'та'] },
  dat: { vowel: 'ға', ry: 'ға', son: 'ға', nasal: 'ға', voiceless: 'қа', all: ['ға', 'қа'] },
  abl: { vowel: 'дан', ry: 'дан', son: 'дан', nasal: 'нан', voiceless: 'тан', all: ['дан', 'нан', 'тан'] },
  gen: { vowel: 'ның', ry: 'дың', son: 'дың', nasal: 'ның', voiceless: 'тың', all: ['ның', 'дың', 'тың'] },
  acc: { vowel: 'ны', ry: 'ды', son: 'ды', nasal: 'ды', voiceless: 'ты', all: ['ны', 'ды', 'ты'] },
};
const front = (s) => s.replace(/а/g, 'е').replace(/ы/g, 'і').replace(/ғ/g, 'г').replace(/қ/g, 'к');
const flip = (s) => (/[аығқ]/.test(s) ? front(s) : s.replace(/е/g, 'а').replace(/і/g, 'ы').replace(/г/g, 'ғ').replace(/к/g, 'қ'));

export function expected(stem, fam) {
  const h = harmony(stem);
  const s = sound(stem);
  if (!h || !s) return null;
  const back = FAMS[fam][s];
  return h === 'b' ? back : front(back);
}

// word -> { stem, fam, sfx } when it is a course word + an ending the rules agree with
export function segment(word, isWord) {
  const low = word.toLowerCase();
  let best = null;
  for (const fam of Object.keys(FAMS)) {
    for (const b of FAMS[fam].all) {
      for (const sfx of [b, front(b)]) {
        if (!low.endsWith(sfx) || low.length - sfx.length < 2) continue;
        const stem = low.slice(0, -sfx.length);
        if (!isWord(stem) || expected(stem, fam) !== sfx) continue;
        if (!best || sfx.length > best.sfx.length) best = { stem: word.slice(0, stem.length), fam, sfx };
      }
    }
  }
  return best;
}

// wrong forms of the same ending: the other harmony first, then the other consonants
export function wrongSfx(seg) {
  const all = FAMS[seg.fam].all.flatMap((b) => [b, front(b)]);
  const same = (x) => (/[аығқ]/.test(x) ? 'b' : 'f') === (/[аығқ]/.test(seg.sfx) ? 'b' : 'f');
  const harm = flip(seg.sfx);
  const cons = all.filter((x) => x !== seg.sfx && x !== harm && same(x));
  const both = all.filter((x) => x !== seg.sfx && x !== harm && !same(x));
  return { harm, cons, both };
}

// what decided the ending: the last clear vowel and the last letter of the word
export function reason(seg) {
  const low = seg.stem.toLowerCase();
  let v = '';
  for (let i = low.length - 1; i >= 0 && !v; i--) if (BACK.includes(low[i]) || FRONT.includes(low[i]) || low[i] === 'я') v = low[i];
  return { v, c: low[low.length - 1], back: /[аығқ]/.test(seg.sfx) };
}
