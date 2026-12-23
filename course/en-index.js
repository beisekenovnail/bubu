// All units of the English course (for Russian and Chinese speakers), in order inside each field.
// The format is described in tools/en-spec.md.
import * as EDU1 from './en-edu-1.js';
import * as EDU2 from './en-edu-2.js';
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
import * as NEWS1 from './en-news-1.js';
import * as NEWS2 from './en-news-2.js';
import * as NEWS3 from './en-news-3.js';
import * as NEWS4 from './en-news-4.js';
import { UNIT_MARKS } from './en-marks.js';
export { EN_MARKS } from './en-marks.js';

// lists taken in turn: one unit of each, then the next of each, and so on
const zip = (...lists) => Array.from({ length: Math.max(...lists.map((l) => l.length)) }, (_, i) => lists.map((l) => l[i])).flat().filter(Boolean);
for (const u of TALK1.UNITS) u.mark ||= UNIT_MARKS[u.id];

// everyday English: words and phrases, a particle or phrasal verb, tenses, daily life, fixed expressions
const TALK = zip([...TALK1.UNITS, ...TALK2.UNITS], [...PHR1.UNITS, ...PHR2.UNITS, ...PHR3.UNITS, ...PHR4.UNITS], TENSES.UNITS, [...DAILY1.UNITS, ...DAILY2.UNITS], [...FIXED1.UNITS, ...FIXED2.UNITS]);

// ecology: the basics first, then the words of the learner's own papers in turn with the older units
const ECO = zip([...ECO1.UNITS, ...ECO2.UNITS], [...ECO3.UNITS, ...ECO4.UNITS, ...ECO5.UNITS]);
// swearing: the basics, then the body, sex and strong insults, then the rest
const SWEARING = [...SWEAR.UNITS.slice(0, 4), ...SWEAR3.UNITS, ...SWEAR.UNITS.slice(4), ...SWEAR2.UNITS];

// news and law: B1 first, then B2, C1 and C2; inside a level police, news and strong words take turns
const NEWS_ORDER = [1, 9, 2, 16, 3, 13, 4, 10, 17, 5, 11, 14, 6, 12, 8, 15, 18, 7, 19, 20, 21];
const NEWS_ALL = [...NEWS1.UNITS, ...NEWS2.UNITS, ...NEWS3.UNITS, ...NEWS4.UNITS];
const NEWS = NEWS_ORDER.map((n) => NEWS_ALL.find((u) => u.id === 'nw' + n)).filter(Boolean);

export const EN_UNITS = [...EDU1.UNITS, ...EDU2.UNITS, ...ECO, ...SWEARING, ...TALK, ...WRITING1.UNITS, ...WRITING2.UNITS, ...NEWS];
// field -> the native languages it is written for
export const EN_FIELDS = { edu: ['zh'], eco: ['ru'], swear: ['ru', 'zh'], talk: ['ru', 'zh'], writing: ['ru', 'zh'], news: ['ru', 'zh'] };
export const EN_FIELD_ICONS = { edu: '🎓', eco: '🌿', swear: '🤬', talk: '💬', writing: '✍️', news: '📰' };
