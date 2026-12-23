// All units of the English course (for Russian and Chinese speakers), in order inside each field.
// The format is described in tools/en-spec.md.
import * as EDU1 from './en-edu-1.js';
import * as EDU2 from './en-edu-2.js';
import * as EDU3 from './en-edu-3.js';
import * as ECO1 from './en-eco-1.js';
import * as ECO2 from './en-eco-2.js';
import * as ECO3 from './en-eco-3.js';
import * as ECO4 from './en-eco-4.js';
import * as ECO5 from './en-eco-5.js';
import * as SWEAR from './en-swear.js';
import * as SWEAR2 from './en-swear-2.js';
import * as SWEAR3 from './en-swear-3.js';
import * as TALK1 from './en-talk-1.js';
import * as TALK2 from './en-talk-2.js';
import * as TENSES from './en-tenses.js';
import * as PHR1 from './en-phrasal-1.js';
import * as PHR2 from './en-phrasal-2.js';
import * as PHR3 from './en-phrasal-3.js';
import * as PHR4 from './en-phrasal-4.js';
import * as DAILY1 from './en-daily-1.js';
import * as DAILY2 from './en-daily-2.js';
import * as FIXED1 from './en-fixed-1.js';
import * as FIXED2 from './en-fixed-2.js';
import * as WRITING1 from './en-writing-1.js';
import * as WRITING2 from './en-writing-2.js';
import * as WRITING3 from './en-writing-3.js';
import * as SENSE1 from './en-sense-1.js';
import * as TIME1 from './en-time-1.js';
import * as GAP1 from './en-gap-1.js';
import * as GAP2 from './en-gap-2.js';
import * as VERBS1 from './en-verbs-1.js';
import * as VERBS2 from './en-verbs-2.js';
import * as FAVOR1 from './en-favor-1.js';
import * as EVERY1 from './en-everyday-1.js';
import * as EVERY2 from './en-everyday-2.js';
import * as EVERY3 from './en-everyday-3.js';
import * as EVERY4 from './en-everyday-4.js';
import * as WRITING4 from './en-writing-4.js';
import * as RULES1 from './en-rules-1.js';
import * as RULES2 from './en-rules-2.js';
import * as ROAD1 from './en-road-1.js';
import * as FIELD1 from './en-field-1.js';
import * as HAVE1 from './en-have-1.js';
import * as FINE1 from './en-fine-1.js';
import * as FINE2 from './en-fine-2.js';
import * as IDIOMS1 from './en-idioms-1.js';
import * as MORE1 from './en-more-1.js';
import * as MORE2 from './en-more-2.js';
import * as MORE3 from './en-more-3.js';
import * as FOOD1 from './en-food-1.js';
import * as DIFF1 from './en-diff-1.js';
import * as DIFF2 from './en-diff-2.js';
import * as NEWS1 from './en-news-1.js';
import * as NEWS2 from './en-news-2.js';
import * as NEWS3 from './en-news-3.js';
import * as NEWS4 from './en-news-4.js';
import { UNIT_MARKS } from './en-marks.js';
export { EN_MARKS } from './en-marks.js';

// lists taken in turn: one unit of each, then the next of each, and so on
const zip = (...lists) => Array.from({ length: Math.max(...lists.map((l) => l.length)) }, (_, i) => lists.map((l) => l[i])).flat().filter(Boolean);
for (const u of TALK1.UNITS) u.mark ||= UNIT_MARKS[u.id];

// words the learners looked up themselves: household and B1 first, then B2 and C1
const MORE = [...MORE2.UNITS, ...MORE1.UNITS, ...MORE3.UNITS.filter((u) => u.field === 'talk')];
// everyday English: words and phrases, a particle or phrasal verb, tenses, "just / already / have been", daily life,
// fine differences (wipe, spill, soak), fixed expressions, idioms and linking words,
// vegetables and fruit with pictures, exact differences (scare / startle / intimidate), looked-up words
const TALK = zip([...TALK1.UNITS, ...TALK2.UNITS], [...RULES1.UNITS, ...RULES2.UNITS], [...TIME1.UNITS, ...HAVE1.UNITS], [...PHR1.UNITS, ...PHR2.UNITS, ...PHR3.UNITS, ...PHR4.UNITS], [VERBS1.UNITS[0], ...zip([...EVERY1.UNITS, ...EVERY2.UNITS, ...EVERY3.UNITS, ...EVERY4.UNITS], [...FAVOR1.UNITS, ...VERBS1.UNITS.slice(1), ...VERBS2.UNITS])], [...FINE1.UNITS, ...FINE2.UNITS], TENSES.UNITS, IDIOMS1.UNITS, FOOD1.UNITS, [...ROAD1.UNITS.filter((u) => u.field === 'talk'), ...SENSE1.UNITS], [...DIFF1.UNITS, ...DIFF2.UNITS], [...GAP1.UNITS, ...GAP2.UNITS], [...DAILY1.UNITS, ...DAILY2.UNITS], MORE, [...FIXED1.UNITS, ...FIXED2.UNITS]);

// ecology: the basics first, then the words of the learner's own papers in turn with the older units
const ECO = zip([...ECO1.UNITS, ...ECO2.UNITS], [...FIELD1.UNITS, ...ECO3.UNITS, ...ECO4.UNITS, ...ECO5.UNITS, ...MORE3.UNITS.filter((u) => u.field === 'eco')]);
// swearing: the basics, then the body, sex and strong insults, then the rest
const SWEARING = [...SWEAR.UNITS.slice(0, 4), ...SWEAR3.UNITS, ...SWEAR.UNITS.slice(4), ...SWEAR2.UNITS];

// news and law: B1 first, then B2, C1 and C2; inside a level police, news and strong words take turns
const NEWS_ORDER = [1, 9, 2, 16, 3, 13, 4, 10, 17, 5, 11, 14, 6, 12, 8, 15, 18, 7, 19, 20, 21];
const NEWS_ALL = [...NEWS1.UNITS, ...NEWS2.UNITS, ...NEWS3.UNITS, ...NEWS4.UNITS];
const NEWS = NEWS_ORDER.map((n) => NEWS_ALL.find((u) => u.id === 'nw' + n)).filter(Boolean);
// explaining yourself after a traffic stop comes right after the police stop itself (nw2)
NEWS.splice(NEWS.findIndex((u) => u.id === 'nw2') + 1, 0, ...ROAD1.UNITS.filter((u) => u.field === 'news'));

// writing: the professor's words take turns with the older units
const WRITING = zip([...WRITING1.UNITS, ...WRITING2.UNITS], [...WRITING3.UNITS, ...WRITING4.UNITS]);

export const EN_UNITS = [...EDU1.UNITS.flatMap((u, i) => (EDU3.UNITS[i - 1] && i <= 3 ? [u, EDU3.UNITS[i - 1]] : [u])), ...EDU2.UNITS, ...ECO, ...SWEARING, ...TALK, ...WRITING, ...NEWS];
// field -> the native languages it is written for
export const EN_FIELDS = { edu: ['zh'], eco: ['ru'], swear: ['ru', 'zh'], talk: ['ru', 'zh'], writing: ['ru', 'zh'], news: ['ru', 'zh'] };
export const EN_FIELD_ICONS = { edu: '🎓', eco: '🌿', swear: '🤬', talk: '💬', writing: '✍️', news: '📰' };
