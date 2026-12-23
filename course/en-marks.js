// Marks for words of the units written before marks existed (tools/en-spec.md, "Marks"):
// 'set' = fixed expression, 'pv' = phrasal verb. Newer units carry their own marks.
const SET = `by the way; to be honest; on the other hand; even though; after all; in fact; as far as I know; in my opinion; at least;
kind of; sort of; I mean; you know; No way!; Fair enough.; That makes sense.; My bad.; no wonder;
Would you mind…?; Could you possibly…?; I was wondering if…; Do you happen to…?; Is it okay if…?; Can I ask you a favor?; No worries.; Sounds good.; I'm afraid…; Sure thing.; Never mind.; Don't mention it.; Let me know.; Just to check…; Sorry to bother you.; Thanks anyway.; I'd rather…; Take your time.;
tell the truth; make a mistake; do homework; make a decision; do the dishes;
a piece of cake; hit the sack; under the weather; call it a day; in no time; take it easy; break the ice; on the same page; get the hang of; keep in touch; beat around the bush; speak of the devil; cost an arm and a leg; once in a blue moon; the last straw; a blessing in disguise; hit the nail on the head; cut corners;
right now; at the moment; these days; more and more; so far; out of breath; as soon as; as long as; in case; If I were you; if only; used to; be used to; get used to; ever since; by now; at the time; by the time;
it sucks; damn it; oh my God; bloody hell; go to hell; for God's sake; a pain in the ass; holy shit; no shit; shit happens; get pissed; take the piss; get lost; piece of shit; scared shitless;
what the fuck; holy fuck; fuck yeah; not give a fuck; fucking hell; for fuck's sake; as fuck; son of a bitch; screw it; be screwed; kiss my ass; up yours; bloody well; move your ass; talk shit; give a damn;
excuse my French; watch your language; uncalled for; out of line; no offense; sorry for my language; son of a gun; sense of belonging; take-home message`;
const PV = `piss off; pissed off; piss someone off; shut up; fuck off; fuck up; fuck around; screw up; screw someone over; mess with; bugger off; sod off; piss around; shut the fuck up; suck up to; tone it down; bitch about;
pay back; give back`;
const list = (s, m) => s.split(';').map((x) => [x.trim(), m]).filter(([x]) => x);
export const EN_MARKS = Object.fromEntries([...list(SET, 'set'), ...list(PV, 'pv')]);
// whole units of phrasal verbs (their single words stay unmarked)
export const UNIT_MARKS = { tk1: 'pv', tk2: 'pv', tk3: 'pv', tk4: 'pv' };

// Near-synonyms: never offered against each other as a right and a wrong answer.
const TWINS = `plunge; plummet; drop
skyrocket; surge
condemn; denounce; reprehensible
controversial; contentious
crucial; pivotal
allege; accuse; claim; assert
allegedly; reportedly; purportedly; supposedly; apparently; presumably
suspect; defendant
be charged with; be accused of; accuse
be acquitted; be cleared of; exonerate; vindicate
be convicted of; be sentenced to; guilty
jail; prison; detention center; lock up
parole; probation
theft; robbery; shoplifting; burglar; identity theft
murder; homicide; manslaughter
arrest; take into custody; lock up
implicate; accuse; embroil
accomplice; complicit; aid and abet
announce; statement
footage; live broadcast; coverage
anchor; correspondent; spokesperson
protest; rally; riot; clash
phase out; scale back
touch off; spark outrage; set off
unverified; baseless
rumor; speculation
downplay; gloss over; paper over; water down
undermine; jeopardize; hinder
bolster; ramp up; ratchet up
curb; quell
baseless; tenuous
egregious; reprehensible; nefarious
cast doubt on; call into question; raise concerns
come under fire; backlash
lawyer; attorney; public defender; immigration attorney; legal aid
undocumented; legal status
ceasefire; peace talks; treaty
beyond a reasonable doubt; burden of proof`;
export const EN_TWINS = new Map();
for (const row of TWINS.split('\n')) {
  const g = row.split(';').map((x) => x.trim());
  for (const w of g) EN_TWINS.set(w, new Set([...(EN_TWINS.get(w) || []), ...g]));
}
