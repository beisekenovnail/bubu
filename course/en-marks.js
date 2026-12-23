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
const TWINS = `right on time; in time for; on time
plenty of time to; plenty of; a lot of
the same … as; the same
mitigate; attenuate; impede
contend; posit; claim; assert
substantiate; corroborate
inherent; underlying; intrinsic
conversely; on the other hand; in contrast
nonetheless; nevertheless; however; notwithstanding; despite
subsequently; subsequent
constitute; comprise
pan out; pull off; work out
wind up; end up
settle for; go along with
be sold out; be backordered
frugal; cheap
embarrassed; ashamed
envious; jealous
grumpy; moody
laid-back; easygoing
stick up for; stand up for
fill out; fill in
downpour; thunderstorm; muggy; humid
You bet.; I'm down.; for real
have to; will have to; be required to do; must not
slippery; slimy; mucky; muck; squishy; spongy
smell of sulfur; rotten eggs; hydrogen sulfide
gritty; silty; peaty; crumbly
turbid; murky; tea-colored
sparse; patchy; barren
undercut; slump
fender bender; rear-end; sideswipe
speeding; over the speed limit
They were married for years.; They've been married for years.; have been married for
I used to box.; I did karate for ten years.; I used to
I've been doing karate for ten years.; I still box.
sniff; get a whiff of; smell
reek; stink; stink up; stench; stinky; body odor
odor; aroma; fragrance; scent; smell; musty; pungent
deodorant; air freshener
unscented; fragrance
creak; squeak; rattle; hum; thud
slippery; slimy; sticky
prickly; rough; coarse
stroke; rub; tap; poke; tickle; scratch your back
presume; assume; infer
diverge; deviate from
induce; trigger; touch off; set off
alter; transform; reverse
discrete; distinct
contiguous; adjacent to; proximity
magnitude; extent
onset; trigger
condense; consolidate; reword; restate
quibble; ruminate on
sustain; maintain
plunge; plummet; drop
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
beyond a reasonable doubt; burden of proof
wear; have on
as soon as I'm done; once I've finished
fall asleep; go to sleep
I was going to; meant to
damp; wet; soaked; soaking wet
damp; moist; humid
spill; splash; pour; drip; overflow
pour; sprinkle
a drop of; a puddle; stain; smear
crumbs; make a mess
wipe; wipe off; wipe up; wipe down; mop up; dry off
sweep; mop; scrub; vacuum; wipe
scrub; rinse; soak
rag; paper towel; sponge
crack; chip; shatter; snap; broken
dent; scratch; chip
tear; rip
crush; squash; crumple; mash; mince
bend; crumple; dent
worn; faded; broken; rusty
wobbly; broken
chilly; freezing; cool; lukewarm
bite; chew; nibble; swallow
sip; gulp; swallow
slice; dice; mince
stroll; wander
sneak; tiptoe; rush
limp; stumble; trip; slip
crouch; crawl; lean
grab; squeeze; pinch
toss; shove
hurt; ache; sore; throb; sting
sleepy; drowsy; worn out; lightheaded
stiff; sore; numb
whisper; mumble
stale; expired; rotten; moldy; sour; soggy
crispy; crunchy
chewy; tender
smell; stink; scent; stench
taste like; aftertaste
a bit; slightly; fairly; pretty; way too; not that
a few; quite a few; a handful of; a bunch of; plenty of; tons of
hardly any; a few; barely
a pinch of; a spoonful of; a handful of; a chunk of
naive; gullible; clueless
immature; spoiled; moody; clingy; jealous
sensible; down-to-earth
blunt; sincere; sarcastic
generous; thoughtful
to begin with; for one thing
on top of that; not to mention; moreover; furthermore
that said; in any case; nevertheless; regardless; albeit
frankly; as a matter of fact; technically; obviously; as usual
luckily; surprisingly; believe it or not; for some reason
speaking of; come to think of it
consequently; hence; thus; therefore; as a result
in short; to sum up; to put it simply; all in all; in a nutshell; in other words; by and large; overall
get to the point; cut to the chase
learn the ropes; up to speed
it is what it is; cry over spilled milk; easy come, easy go
no pain, no gain; practice makes perfect
add fuel to the fire; rub salt in the wound; open a can of worms
let the cat out of the bag; spill the beans
in the meantime; meanwhile
provided that; as long as
likewise; similarly
it's not rocket science; a piece of cake
reinforce; enforce; strengthen
savory; salty
filling; stuffed; full
concussion; sprain
vertigo; dizzy
wart; rash; birthmark
blink; wink
doable; provisional
broth; porridge
grasshopper; mantis
arrogant; condescending; obnoxious; sassy; ignorant; cynical
cranky; miserable; obnoxious
nonchalant; arrogant
delusional; unhinged; ignorant
ignorant; incompetent
assertive; sassy
meticulous; neat; flawless; impeccable; sophisticated
devastated; despondent; miserable; speechless
grief; loneliness; solitude
delightful; mesmerizing; soothing; exhilarating; wholesome
hideous; intimidating; gnarly
intimidating; frightened
peculiar; bizarre; goofy; awkward; sketchy; gnarly; unhinged; weird; odd
hollow; superficial
subtle; profound
tangible; explicit
betray; deceive; gaslight; manipulate
humiliate; mock; tease
hit it off; snuggle; click with; get along with
I'm stumped.; lose my train of thought; speechless
jinx; I spoke too soon.
snap out of it; wind down
retaliate; reciprocate; take revenge
disclose; confess
abduct; expel; interrogate
convince; bribe; persuade
speculate; anticipate
revenue; net worth
forgery; infraction
ominous; imminent; pathetic
notorious; pathetic; pervasive
unwavering; adamant
feckless; myopic; pathetic
incorporate; encompass; amend
redemption; salvation; serendipity
discrepancy; distinction
levee; embankment; berm
swale; trough; culvert
benthic; littoral
invertebrates; amphibians
homogeneous; heterogeneous
debunk; disprove
sluggish; lethargic
imminent; impending
a slice of; a wedge of
a stalk of; a sprig of
bell pepper; chili pepper
potato; sweet potato
green onion; leek; onion
green beans; peas
cabbage; bok choy; lettuce
orange; tangerine
overripe; bruised; wilted
roast; stir-fry; boil; steam
vivid; colorful; bright; vibrant; lively
magical; fairy-tale; fabulous
fabulous; gorgeous; breathtaking; picturesque
dull; monotonous; drab; gloomy; lifeless; plain
irritated; mad; furious; outraged; fed up; bitter; annoyed; upset
amazed; shocked; stunned; impressed; surprised
puzzled; confused
amusing; hilarious; silly; ridiculous
ridiculous; weird; odd
beg; urge; suggest
demand; request; insist
stare; gaze; peer; glare; glance; peek
the catch; a deal-breaker
the big picture; at the end of the day; the bottom line
lose touch; drift apart
scare; startle; frighten; terrify; panic
frighten; intimidate; threaten; warn; bully; pressure
afraid; nervous; anxious; worried; uneasy; frightened
bully; tease
pressure; persuade; manipulate
slip on; trip over; lose your balance; lose your footing; skid; slip; trip; stumble
fall out of; tumble; land on; tip over; fall over; fall down
knock down; bump into; tip over; knock over
bruise; bump; bump into
land on your feet; catch yourself
subjective; biased; one-sided; arbitrary
objective; fair; logical
inconsistent; contradictory; random; arbitrary
far-fetched; questionable; debatable
unclear; vague; misleading
logical; valid; fair; consistent
cunning; sly; clever; shrewd; sneaky; manipulative; two-faced
clever; brilliant; gifted; wise; witty; resourceful; street-smart; astute
honest; loyal; fair
selfish; greedy; stingy; cheapskate
parsley; cilantro; mint; basil; arugula; dill
spinach; arugula; lettuce; kale; cabbage; bok choy
cucumber; zucchini
peach; apricot; persimmon; orange; tangerine; grapefruit
raspberry; blackberry
cherry; cranberry
lemon; lime`;
export const EN_TWINS = new Map();
for (const row of TWINS.split('\n')) {
  const g = row.split(';').map((x) => x.trim());
  for (const w of g) EN_TWINS.set(w, new Set([...(EN_TWINS.get(w) || []), ...g]));
}
