// All units of the English course (for Russian and Chinese speakers), in order inside each field.
// The format is described in tools/en-spec.md.
import * as EDU1 from './en-edu-1.js';
import * as EDU2 from './en-edu-2.js';
import * as ECO1 from './en-eco-1.js';
import * as ECO2 from './en-eco-2.js';
import * as SWEAR from './en-swear.js';
import * as TALK1 from './en-talk-1.js';
import * as TALK2 from './en-talk-2.js';
import * as TENSES from './en-tenses.js';

// everyday English: a unit of phrasal verbs or phrases, then a unit of tenses, and so on
const zip = (a, b) => Array.from({ length: Math.max(a.length, b.length) }, (_, i) => [a[i], b[i]]).flat().filter(Boolean);

export const EN_UNITS = [...EDU1.UNITS, ...EDU2.UNITS, ...ECO1.UNITS, ...ECO2.UNITS, ...SWEAR.UNITS, ...zip([...TALK1.UNITS, ...TALK2.UNITS], TENSES.UNITS)];
// field -> the native languages it is written for
export const EN_FIELDS = { edu: ['zh'], eco: ['ru'], swear: ['ru', 'zh'], talk: ['ru', 'zh'] };
export const EN_FIELD_ICONS = { edu: '🎓', eco: '🌿', swear: '🤬', talk: '💬' };
