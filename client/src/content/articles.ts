import type { Article } from '../lib/types';

/**
 * Ohmbook articles — plain English, written for apprentices.
 * NEC article numbers are cited as references; summaries are our own words.
 */
const REVIEWED = '2026-12-23';

export const ARTICLES: Article[] = [
  {
    id: 'ohms-law-and-power',
    title: "Ohm's Law & Power: The Two Formulas Behind Everything",
    section: 'ohmbook',
    summary:
      'V = I × R and P = V × I. Master these two and you can reason about almost any circuit you will ever touch.',
    tags: ['fundamentals', 'formulas'],
    difficulty: 'apprentice',
    lastReviewed: REVIEWED,
    relatedTerms: ['ohms-law', 'voltage', 'current', 'power'],
    relatedCalculators: ['ohms-law'],
    body: `Every electrician, from first-year apprentice to master, runs on two formulas:

- **Ohm's Law: V = I × R** — volts = amps × ohms
- **Power: P = V × I** — watts = volts × amps

## The water analogy (it actually helps)

Think of a garden hose:

- **Voltage** is water *pressure*
- **Current (amps)** is *flow rate* — gallons per minute
- **Resistance** is a *kink* in the hose, or a narrow nozzle

More pressure pushes more flow. More kink means less flow for the same pressure. That is Ohm's Law in one sentence.

## Using the formulas

Know any two values, get the rest. Rearranged:

| You want | Formula | Example |
|---|---|---|
| Amps | I = V ÷ R | 120 V ÷ 12 Ω = 10 A |
| Ohms | R = V ÷ I | 120 V ÷ 10 A = 12 Ω |
| Watts | P = V × I | 120 V × 10 A = 1,200 W |
| Amps from watts | I = P ÷ V | 1,500 W ÷ 120 V = 12.5 A |

That last one is the most useful on the job: a 1,500 W space heater on a 120 V circuit draws 12.5 A. Put two on one 20 A circuit and you are at 25 A — the breaker trips, and now you know why before you even open the panel.

## Power also equals I²R (and why connections matter)

Substituting Ohm's Law into the power formula gives **P = I² × R**: heat produced grows with the *square* of current. Double the amps through a loose connection and you get four times the heat at that spot. This is why a slightly loose lug on a heavily loaded circuit can glow, melt insulation, and start fires — and why torque specs exist.

> Rule of thumb: heat is the enemy, and current squared is how fast it shows up.

## Try it

Open the **Ohm's Law & Power Wheel** in Load Calc and plug in a real load from your house — a microwave (1,200 W), a hair dryer (1,875 W), a phone charger (20 W). Seeing the amps makes breaker sizes stop being abstract numbers.`,
  },
  {
    id: 'ac-vs-dc',
    title: 'AC vs DC: Why Your Walls Run on Alternating Current',
    section: 'ohmbook',
    summary:
      'Batteries give DC, walls give AC. The reason comes down to transformers, distance, and a famous 1880s rivalry.',
    tags: ['fundamentals', 'theory'],
    difficulty: 'apprentice',
    lastReviewed: REVIEWED,
    relatedTerms: ['ac', 'dc', 'frequency', 'transformer'],
    body: `**DC (direct current)** flows one way, like water from a tank. Batteries, solar panels, and phone chargers (on the USB side) are DC.

**AC (alternating current)** reverses direction constantly — in North America, 60 full cycles per second (**60 Hz**). The voltage at your outlet swings from +170 V to −170 V and back, 60 times a second. The "120 V" we quote is the RMS (effective) value — the DC voltage that would deliver the same heating power.

## Why AC won

One word: **transformers**. A transformer can step AC voltage up or down easily, but does nothing with steady DC.

That matters because of voltage drop. Sending power across town at 120 V would lose most of it as heat in the wires. Step it up to 12,000 V (or 500,000 V for cross-country lines) and the same power needs far less current — and losses grow with current squared. Near your house, a pole transformer steps it back down to 120/240 V.

## What this means on the job

- **Frequency matters for motors.** Motor speed is tied to Hz. A 60 Hz motor on 50 Hz power (Europe) runs slower and hotter.
- **AC can be "chopped"** by dimmers and drives to control lights and motor speed.
- **DC is coming back** inside buildings: LED lighting, electronics, EVs, and solar all run on DC internally, converted from AC at the device.
- **Shock behavior differs**, but both can kill. Never treat low voltage as no voltage.

## The 120/240 V split

Your house gets one transformer winding with a center tap. End-to-end is 240 V (dryer, range, AC condenser). Either end to the center tap — the **neutral** — is 120 V (lights and outlets). That center tap is grounded at the service, which is why neutral sits near 0 V to earth and each hot leg is 120 V to ground.`,
  },
  {
    id: 'series-and-parallel',
    title: 'Series vs Parallel: How Circuits Are Actually Wired',
    section: 'ohmbook',
    summary:
      'Christmas lights vs house wiring. The two ways to connect loads, and the rules that fall out of each.',
    tags: ['fundamentals', 'circuits'],
    difficulty: 'apprentice',
    lastReviewed: REVIEWED,
    relatedTerms: ['series', 'parallel', 'voltage', 'current'],
    body: `There are only two ways to connect loads, and everything else is a mix of them.

## Series: one path

Components in a line, end to end. Old Christmas lights were series — one bulb dies, the string goes dark.

Rules:
- **Current is the same everywhere** in the loop
- **Voltage divides** across the loads (two equal loads on 120 V get 60 V each)
- **Resistances add**: R total = R1 + R2 + …
- One open anywhere stops everything

Where you still see series: a switch in series with a light (that is the point — it breaks the one path), voltage dividers in electronics, battery cells stacked for higher voltage.

## Parallel: many paths

Each load connects across the same two points. This is how buildings are wired: every outlet gets the full 120 V, independent of the others.

Rules:
- **Voltage is the same** across every branch
- **Current divides** — each load takes what it needs, and the breaker sees the sum
- **Total resistance goes down** as you add branches
- One branch can fail (or be switched off) and the rest keep working

## Why the breaker cares

Parallel is why loads add up. A 20 A circuit feeding a 12.5 A heater and a 10 A microwave is carrying 22.5 A at the breaker, even though each outlet only sees its own load. When a breaker trips "for no reason," the reason is almost always parallel loads quietly summing past the rating.

## A quick sanity check you can do anywhere

Two 60 W bulbs in parallel on 120 V: each draws 0.5 A, total 1 A, each at full brightness.
The same two bulbs in series: total resistance doubles, current halves, each bulb gets 60 V and glows dim orange at quarter power.

Same bulbs, same source — topology is destiny.`,
  },
  {
    id: 'grounding-vs-bonding',
    title: 'Grounding vs Bonding: The Most Confused Topic in the Trade',
    section: 'ohmbook',
    summary:
      'Grounding connects to earth. Bonding connects metal together so breakers trip. Mixing them up is how people get hurt.',
    tags: ['grounding', 'safety', 'code'],
    difficulty: 'apprentice',
    necEdition: '2023',
    lastReviewed: REVIEWED,
    relatedTerms: ['grounding', 'bonding', 'egc', 'gec', 'main-bonding-jumper'],
    body: `Ask ten people what the ground wire does and nine will say "sends electricity into the earth." That is mostly wrong, and the distinction matters.

## Grounding: connection to earth

**Grounding** connects the electrical system to the earth itself — ground rods, the water pipe, concrete-encased rebar (UFER). Its jobs:

- Stabilize system voltage relative to earth
- Give lightning and utility surges somewhere to go
- Limit voltage from accidental contact with higher-voltage lines

Earth is actually a *poor* conductor. A ground rod at 25 Ω with a 120 V fault passes under 5 A — nowhere near enough to trip a 20 A breaker.

## Bonding: connection to each other

**Bonding** connects all the metal parts — boxes, conduit, equipment frames, the panel enclosure — together and back to the neutral at the service, through the **equipment grounding conductor (EGC)**, the bare/green wire.

Now picture a hot wire rubbing through and touching a metal box:

- **Bonded properly:** fault current rushes back through the EGC (a fraction of an ohm) → hundreds of amps → breaker trips instantly. The box never sits energized.
- **Not bonded:** the box sits at 120 V, waiting. The next person to touch it becomes the path.

> The ground wire's real job is not to reach the earth. It is to reach the panel, fast, so the breaker trips. That is bonding doing the work.

## The one place neutral meets ground

Neutral and ground are bonded **only at the service** (main panel), via the main bonding jumper. In a subpanel they stay separate: neutrals on an isolated bar, grounds on a bar bonded to the enclosure.

Why? If they were bonded in two places, normal neutral return current would split onto ground wires and metal parts — energizing things that should never carry current, and defeating GFCI protection.

## Field checks

- Green bonding screw present in the main panel, **removed** in subpanels
- Grounds and neutrals on separate bars in subpanels
- Metal boxes bonded with a ground screw and pigtail, not just "the device screws will get it"
- Ground rods: two, unless one tests 25 Ω or less (NEC 250.53)

Reference: NEC Article 250 covers grounding and bonding. It is dense — read it in pieces, with this mental model in hand.`,
  },
  {
    id: 'wire-gauges-and-ampacity',
    title: 'Wire Gauges & Ampacity: How Much Current Can This Wire Carry?',
    section: 'ohmbook',
    summary:
      'AWG numbers run backwards, ampacity comes from a table, and the small-conductor rule caps your breaker.',
    tags: ['conductors', 'code', 'sizing'],
    difficulty: 'apprentice',
    necEdition: '2023',
    lastReviewed: REVIEWED,
    relatedTerms: ['awg', 'ampacity', 'derating'],
    relatedCalculators: ['wire-sizing'],
    body: `## AWG runs backwards

American Wire Gauge: **smaller number = thicker wire**. 14 AWG is the thin stuff for lighting circuits; 4/0 ("four aught") is thumb-thick service cable. Each step down in gauge number is about 26% more copper area. Above 4/0, sizes switch to kcmil (250, 300, 350…).

## Ampacity: the table decides

**Ampacity** is how much current a conductor can carry continuously without cooking its insulation. It comes from **NEC Table 310.16**, and it depends on:

- Conductor size and material (copper carries more than aluminum, same size)
- Temperature rating of the insulation *and* the terminations (60/75/90 °C columns)
- Conditions: ambient temperature and how many current-carrying conductors share the conduit (**derating**)

Common copper values at 75 °C:

| Size | Ampacity | Typical use |
|---|---|---|
| 14 AWG | 20 A (15 A breaker max) | Lighting |
| 12 AWG | 25 A (20 A breaker max) | Receptacles, kitchen |
| 10 AWG | 35 A (30 A breaker max) | Dryer, water heater |
| 8 AWG | 50 A | Range, EV charger |
| 6 AWG | 65 A | Subpanel feeder, big EV |
| 4 AWG | 85 A | 100 A-class feeders |

## The small-conductor rule

Notice 14 AWG shows 20 A ampacity but a 15 A breaker limit. That is **NEC 240.4(D)**: for small conductors the breaker caps are 15 A (14 AWG Cu), 20 A (12 AWG Cu), 30 A (10 AWG Cu) — no matter what the table says. This is the rule that stops someone putting a 30 A breaker on 12 AWG "because the wire can take 25."

## Temperature columns, without the headache

Wire like THHN is rated 90 °C, but the breaker and device terminals it lands on are usually rated 75 °C (older/small gear: 60 °C). NEC 110.14(C) says the *lowest* rating in the chain limits you — so you size from the 75 °C column, and use the 90 °C column only as the starting point for derating calculations.

## Continuous loads: the 125% rule

A load running 3+ hours (lighting, EV charging, heaters) is **continuous**, and the wire and breaker must be sized at **125% of the load** (NEC 210.20(A)). A 40 A EV charger needs a 50 A circuit: 40 × 1.25 = 50.

Try it in the **Wire & Breaker Sizing** calculator — it shows each of these rules as it applies them.`,
  },
  {
    id: 'us-color-codes',
    title: 'US Wire Color Codes: What Each Color Means',
    section: 'ohmbook',
    summary:
      'Black/red/blue for 120/208 V, brown/orange/yellow for 480 V, white is neutral, green is ground — and the exceptions that bite.',
    tags: ['conductors', 'field'],
    difficulty: 'apprentice',
    necEdition: '2023',
    lastReviewed: REVIEWED,
    relatedTerms: ['hot', 'neutral', 'egc'],
    body: `Colors are a language. Learn to read them and a panel tells you its story at a glance. But remember: **color is a clue, never proof** — always test before you touch.

## The reserved colors (code-required)

- **White or gray = neutral** (grounded conductor). Never use it as a hot unless re-identified with tape/paint at both ends where allowed.
- **Green, green/yellow, or bare = equipment ground.** Never use it for anything else. Ever.

## 120/240 V and 208Y/120 V systems

| Color | Meaning |
|---|---|
| Black | Phase A hot |
| Red | Phase B hot |
| Blue | Phase C hot (three-phase) |
| White | Neutral |
| Green / bare | Ground |

In a house (single-phase) you will mostly see black and red hots. Blue shows up in three-phase commercial work.

## 480Y/277 V systems

| Color | Meaning |
|---|---|
| Brown | Phase A hot |
| Orange | Phase B hot |
| Yellow | Phase C hot |
| Gray | Neutral |
| Green / bare | Ground |

"BOY" — Brown, Orange, Yellow. If you open a panel and see BOY colors, you are looking at 480 V-class power and 277 V to ground. Respect it accordingly.

## The exceptions that bite

- **Switch loops:** in older wiring, a white wire in a switch box may be a hot (the feed down to the switch). Modern code generally requires a neutral at switch boxes, but old work is full of white-as-hot. Test it.
- **Orange in a 120/208 panel** often marks the **high leg** of a 240 V delta system (208 V to ground!) — or a switched leg. The NEC requires orange identification for the high leg (110.15).
- **Travelers and switch legs** are often red, blue, or whatever was on the truck. In conduit work, color discipline is a crew convention, not always code.
- **DC and low-voltage** have their own conventions (red positive, black negative in many systems — the opposite instinct from AC work).

> Read the colors, then prove it with a meter. Live-dead-live, every time.`,
  },
  {
    id: 'how-breakers-work',
    title: 'How Circuit Breakers Work (and Why They Trip)',
    section: 'ohmbook',
    summary:
      'A bimetal strip for overloads, a magnet for short circuits. Two mechanisms, one handle, and a trip curve.',
    tags: ['protection', 'panels'],
    difficulty: 'apprentice',
    lastReviewed: REVIEWED,
    relatedTerms: ['breaker', 'overcurrent', 'short-circuit', 'panelboard'],
    body: `A breaker has one job: open the circuit before the wire overheats. It does it with two separate mechanisms, because there are two very different kinds of trouble.

## Overload: the bimetal strip (slow)

Run 25 A through a 20 A breaker and nothing dramatic happens — at first. Inside, current heats a **bimetal strip** (two metals bonded together that expand at different rates). It slowly bends until it releases the latch and trips.

This is deliberate: motors draw 5–7× their running current for a split second at startup, and you do not want a trip every time the fridge kicks on. So the breaker tolerates a little extra for a little while, and more extra for less while. That relationship is the **trip curve**.

## Short circuit: the magnet (instant)

A dead short can draw thousands of amps. A **magnetic trip** — a coil that becomes an electromagnet — yanks the mechanism open in a fraction of a cycle. No waiting, no heating.

## Reading a tripped breaker

- **Handle in the middle / orange flag showing:** tripped. Turn it fully OFF, then ON to reset.
- **Trips instantly on reset:** short circuit or ground fault still present. Stop resetting it and find the fault.
- **Trips after minutes/hours of use:** overload — too much load, or a failing connection heating the breaker.
- **Trips when a motor starts:** inrush vs breaker curve, or a motor going bad.

## What breakers do NOT protect

- **People.** A 20 A breaker happily lets 0.1 A flow through a person — lethal — without noticing. That is what **GFCI** protection (trips at 0.005 A of leakage) is for.
- **Arcing faults.** A loose connection can arc and smolder at normal current. That is what **AFCI** protection detects.
- **The equipment itself**, mostly. Breakers protect the *wire*. Motors and electronics need their own protection.

## Ratings that matter

- **Amps** (15, 20, 30…): the trip rating — matched to the wire, per the small-conductor rule.
- **Voltage** (120/240 V, 277 V…): must meet or exceed system voltage.
- **AIC / interrupting rating** (10 kA typical residential): the biggest fault current it can safely interrupt. Must meet or exceed the available fault current at the panel.`,
  },
  {
    id: 'gfci-afci-basics',
    title: 'GFCI & AFCI: The Two Protections That Save Lives and Houses',
    section: 'ohmbook',
    summary:
      'GFCI watches for current leaking to ground. AFCI listens for dangerous arcing. Where each is required and how they fail.',
    tags: ['protection', 'safety', 'code'],
    difficulty: 'apprentice',
    necEdition: '2023',
    lastReviewed: REVIEWED,
    relatedTerms: ['gfci', 'afci', 'ground-fault'],
    body: `Breakers protect wire from overcurrent. These two protect against the faults a breaker cannot see.

## GFCI: shock protection

A **ground-fault circuit interrupter** compares current going out on the hot with current returning on the neutral. If they differ by about **5 milliamps** — current leaking somewhere it should not, possibly through a person — it trips in a fraction of a second.

5 mA is below the threshold where muscles lock up and you cannot let go. That is the whole point.

Required (NEC 210.8) in dwellings for receptacles in: bathrooms, kitchens (countertop), garages, outdoors, crawl spaces, unfinished basements, laundry areas, and near sinks/tubs — the list grows most code cycles. Protection can be at the receptacle, an upstream receptacle, or a GFCI breaker.

**Field notes:**
- A GFCI receptacle protects downstream outlets wired from its **LOAD** terminals. Dead outlets with no tripped breaker? Find the GFCI upstream and press RESET.
- Test monthly with the TEST button. A GFCI that will not trip on test is done — replace it.
- Nuisance trips usually mean a real leakage: wet outdoor box, failing appliance, nicked wire. Believe it first, blame it second.

## AFCI: fire protection

An **arc-fault circuit interrupter** electronically listens to the current waveform for the signature of dangerous arcing — a damaged cord, a nail through a cable, a loose terminal sparking under load. Normal current, abnormal pattern, real fire risk.

Required (NEC 210.12) for most 120 V, 15/20 A branch circuits in dwelling living areas: bedrooms, living rooms, kitchens, hallways, and more.

**Field notes:**
- AFCIs are usually breakers (or listed receptacle-type in some cases). The test button is on the breaker.
- Shared-neutral (multiwire) circuits need a 2-pole AFCI or special handling — a classic gotcha.
- Vacuum cleaners and some tools have brushed motors that can look arc-like to older AFCIs. Modern ones are much better at telling the difference.

## Dual-function

**DFCI** breakers combine AFCI + GFCI in one device — handy where both are required, like kitchen and laundry circuits.

> Memory hook: GFCI = Ground Fault = protects **people**. AFCI = Arc Fault = protects the **building**.`,
  },
  {
    id: 'tape-measure-fractions',
    title: 'Tape Measure Fractions: Reading a Tape Like a Tradesperson',
    section: 'ohmbook',
    summary:
      'Sixteenths, eighths, quarters — how the marks work, the common fractions worth memorizing, and conduit-bending math hooks.',
    tags: ['field', 'math', 'tools'],
    difficulty: 'apprentice',
    lastReviewed: REVIEWED,
    relatedTerms: ['offset-bend', 'saddle-bend'],
    body: `Half of field math is fractions of an inch. The tape is not hard — it is just unlabeled past the inch marks.

## How the marks work

Between inch marks, lines divide the inch into **16ths**. Line length tells you the fraction:

- **Longest line** (middle): 1/2"
- **Next longest**: 1/4" and 3/4"
- **Next**: 1/8", 3/8", 5/8", 7/8"
- **Shortest**: odd 16ths — 1/16, 3/16, 5/16…

Count small marks from the last inch: each is 1/16". Seven marks past 5" is 5-7/16".

## Fractions worth memorizing as decimals

| Fraction | Decimal | Fraction | Decimal |
|---|---|---|---|
| 1/16 | 0.0625 | 9/16 | 0.5625 |
| 1/8 | 0.125 | 5/8 | 0.625 |
| 3/16 | 0.1875 | 11/16 | 0.6875 |
| 1/4 | 0.25 | 3/4 | 0.75 |
| 5/16 | 0.3125 | 13/16 | 0.8125 |
| 3/8 | 0.375 | 7/8 | 0.875 |
| 7/16 | 0.4375 | 15/16 | 0.9375 |
| 1/2 | 0.5 | | |

Decimals are how you add and subtract measurements on a calculator; fractions are how you mark them. Fluency both ways is the goal.

## Adding fractions in the field

Convert to 16ths, add, simplify: 3/8 + 5/16 = 6/16 + 5/16 = 11/16. Or go decimal: 0.375 + 0.3125 = 0.6875 = 11/16. Either way, same answer.

## Where this shows up in electrical work

- **Box heights and device layout** — center of box at 48" to center, receptacles 12–18" to center, and matching existing heights exactly.
- **Conduit bending** — offset multipliers: 30° offset × 2.0, 45° × 1.414, 60° × 1.155. A 6" offset at 30° means 12" between bend marks, and the shrink is about 1-1/4" (6 × 0.21). Fractions everywhere.
- **Stud layout** — 16" on center, and knowing 3-1/2" stud depth plus 1/2" drywall when you set box depth.

## Habits that save rework

- Read the tape at eye level — angle creates parallax error.
- Burn an inch (start at the 1" mark and subtract) for inside measurements where the hook slop matters.
- Say measurements out loud in fractions: "forty-seven and five-sixteenths." It sticks better than decimals.`,
  },
  {
    id: 'safety-basics-loto',
    title: 'Safety Basics & Lockout/Tagout: Going Home the Same Way You Arrived',
    section: 'ohmbook',
    summary:
      'De-energize, lock, tag, test. The habits that separate a long career from a short one.',
    tags: ['safety', 'loto'],
    difficulty: 'apprentice',
    lastReviewed: REVIEWED,
    relatedTerms: ['loto', 'live-dead-live', 'ppe', 'arc-flash'],
    body: `Electricity does not care how experienced you are. The habits below are the whole game.

## The golden rule: work it dead

Treat every conductor as live until **you** have proven it dead. Turn it off, lock it off, test it, then work.

## Lockout/Tagout (LOTO)

1. **Identify** every energy source — including the second feed, the generator, the UPS, the other panel nobody mentioned.
2. **Shut down** equipment properly.
3. **Isolate**: open the disconnect/breaker.
4. **Lock** it in the off position with your personal lock. Your lock, your key, your life.
5. **Tag** it: who, when, why, how to reach you.
6. **Release stored energy**: capacitors, pressure, gravity, springs.
7. **Verify**: test for absence of voltage — live-dead-live.

If you did not lock it, you do not trust it. A breaker someone else "promised" to leave off is not protection.

## Live-Dead-Live

Your tester can lie if it is dead, damaged, or on the wrong setting. So:

1. Test a **known live** source — tester works.
2. Test the circuit — reads dead.
3. Test the known live source **again** — tester still works.

Only then is "dead" a fact. A non-contact pen is a hint, never proof.

## Shock: the numbers

Current through the body is what injures, and wet skin drops your resistance dramatically:

- **1 mA** — tingle
- **10 mA** — muscles contract; may not be able to let go
- **30 mA** — breathing difficulty
- **100 mA** — ventricular fibrillation territory

120 V across wet hands can drive well past 100 mA. "It's only 120" has killed plenty of people. GFCI protection, insulated tools, and working dead are how you stay out of the statistics.

## Arc flash: the other killer

A fault in a panel can vaporize metal and release a fireball — burns at several feet, molten metal, blast pressure. Risk scales with available fault current and clearing time. The defenses: de-energize before opening, stand to the side when switching, wear the PPE the label calls for, and never reach into a panel you have not assessed.

## Everyday habits

- One hand in your pocket when probing live panels (keeps current path out of your chest) — better yet, do not probe live at all without a reason and training.
- No jewelry, no loose sleeves, insulated tools for panel work.
- Dry boots, dry floor, dry hands. Water plus electricity is the classic accident.
- If it feels wrong, stop. The schedule is never worth it, and every journeyman worth learning from will back you for stopping.`,
  },
  {
    id: 'voltage-drop-explained',
    title: 'Voltage Drop: Why the Far End of a Long Run Gets Weak',
    section: 'ohmbook',
    summary:
      'Wire has resistance, resistance eats voltage, and the load at the end suffers. The 3%/5% guidance and how to fix a long run.',
    tags: ['fundamentals', 'sizing', 'field'],
    difficulty: 'apprentice',
    necEdition: '2023',
    lastReviewed: REVIEWED,
    relatedTerms: ['voltage-drop', 'resistance'],
    relatedCalculators: ['voltage-drop'],
    body: `Every foot of wire has resistance. Push current through it and some voltage is spent as heat along the way — so the load at the far end sees less than the panel sends. That lost voltage is **voltage drop**.

## Symptoms

- Lights dim when a big load starts
- Motors run hot and weak, hard starting
- Tools feel gutless at the end of a long extension cord
- Electronics misbehave on long branch circuits

## The formula

For single-phase: **VD = 2 × K × I × L ÷ CM**

- **2** — out and back (hot + neutral)
- **K** — resistivity constant: 12.9 copper, 21.2 aluminum (at 75 °C)
- **I** — load amps
- **L** — one-way length in feet
- **CM** — conductor area in circular mils

For three-phase, replace the 2 with √3 (1.732).

Example: 20 A load, 100 ft of 12 AWG copper (6,530 CM) on 120 V:
VD = 2 × 12.9 × 20 × 100 ÷ 6,530 ≈ **7.9 V**, which is **6.6%** — the load sees about 112 V. That is too much.

## The 3% / 5% guidance

The NEC informational notes (210.19(A), 215.2(A)) recommend:

- **≤3%** drop on a branch circuit or a feeder
- **≤5%** total from service to load

It is guidance, not a hard rule in most cases — but it is the difference between an installation that works well and one that generates callbacks.

## Fixes, in order of preference

1. **Upsize the wire.** Going 12 AWG → 10 AWG cuts drop by about 37%; 12 → 8 cuts it by about 60%. The calculator's "minimum size for 3%" does this math for you.
2. **Shorten the run** — move the panel/subpanel closer to the load.
3. **Raise the voltage** — a 240 V load drops half the percentage of the same load at 120 V (half the current, same wire).
4. **Split the load** across circuits.

## Remember

Voltage drop is calculated on **actual load amps**, not breaker size. And ampacity and voltage drop are separate checks: a wire can be perfectly safe from overheating and still deliver sad voltage at the end of a long run. Check both.`,
  },
];

export const articleById = (id: string) => ARTICLES.find((a) => a.id === id);
