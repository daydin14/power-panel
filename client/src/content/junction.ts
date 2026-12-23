import type { BlueprintSymbol, DiagramMeta, Scenario } from '../lib/types';

/**
 * Junction content — wiring diagrams, decision scenarios, blueprint symbols.
 * Plain English, safety-first. NEC references are to the 2023 edition and are
 * pointers for further reading, not a substitute for the adopted code, local
 * amendments, manufacturer instructions, or supervision by a licensed
 * electrician. Wire colors below follow common U.S. residential practice;
 * colors in real cable vary, so always verify with a tester — never trust
 * color alone.
 */
const REVIEWED = '2026-12-23';

const HOT = '#111827';
const NEUTRAL = '#f9fafb';
const RED = '#dc2626';
const BLUE = '#2563eb';
const GROUND = '#16a34a';
const ORANGE = '#ea580c';

export const DIAGRAMS: DiagramMeta[] = [
  {
    id: 'single-pole-switch',
    title: 'Single-Pole Switch',
    summary:
      'One switch controlling one light: hot in, switched hot out, neutral passing through to the fixture.',
    difficulty: 'apprentice',
    body: `A single-pole switch is the simplest control in the house: one switch, one location, ON or OFF. It has two brass terminals and a green ground screw. The switch only interrupts the **hot** conductor — never the neutral. Power arrives on the always-hot wire, and leaves on the **switched leg** to the light. The neutral runs straight through the box to the fixture, spliced together and not connected to the switch at all (a plain mechanical switch does not need a neutral to work).

Modern code generally wants a neutral present in switch boxes that control lighting, even if today's switch does not use it, so a future smart switch or dimmer has one available (NEC 404.2(C), with exceptions). In newer work you will usually find that neutral capped in the back of the box.

Colors vary in real cable. In a modern run the feed hot is black, the switched leg may be black or red, and the neutral is white. In older **switch loops**, power went to the light first and a two-wire cable dropped down to the switch — there the white wire was used as a hot and was supposed to be re-identified with black or red tape or paint (see NEC 200.7(C)). If you open a switch box and find only a black and a white on the switch with no neutral bundle, that is probably a switch loop, and that white may be energized. Test before you touch, every time.`,
    legend: [
      { color: HOT, label: 'Black', meaning: 'Always-hot feed from the panel' },
      { color: RED, label: 'Red (or black)', meaning: 'Switched leg — hot only when the switch is ON, running to the light' },
      { color: NEUTRAL, label: 'White', meaning: 'Neutral — spliced through the box to the fixture, not on the switch' },
      { color: GROUND, label: 'Green / bare', meaning: 'Equipment grounding conductor — bonded to the box and the switch ground screw' },
    ],
    mistakes: [
      'Switching the neutral instead of the hot — the fixture stays energized with the switch OFF, which is a shock hazard when changing a bulb or fixture.',
      'Trusting a white wire to be a neutral in an old switch loop without testing it first.',
      'Leaving the ground off the switch or the metal box, so a fault has no low-resistance path back to trip the breaker.',
      'Using the push-in backstab holes on a heavily loaded circuit instead of the screw or screw-clamp terminals, which make a more reliable connection.',
    ],
    relatedProcedure: 'replace-single-pole-switch',
    relatedTerms: ['single-pole-switch', 'hot', 'neutral', 'junction-box', 'egc'],
    keywords: 'light switch one location switch loop switched leg',
    lastReviewed: REVIEWED,
  },
  {
    id: 'three-way-switches',
    title: 'Three-Way Switches (Two Locations)',
    summary:
      'Two switches controlling one light — top and bottom of the stairs. One common terminal and two travelers on each switch.',
    difficulty: 'apprentice',
    body: `A pair of three-way switches lets you control one light from two places. Neither switch has a true ON or OFF position — flipping either one changes the light's state. Each switch has three terminals: one **common** (usually a darker screw) and two **travelers**. Power lands on the common of the first switch. The two travelers run between the switches, and each switch picks which traveler is connected to its common. The common of the second switch sends the switched leg out to the light. The neutral does not connect to either switch; it runs to the fixture.

The whole game is identifying the common. If the common and a traveler get swapped, the circuit still sort of works — one switch only works when the other is in a certain position — which is the classic symptom of a miswired three-way.

Colors vary in real cable. In a three-wire cable between the switches, black and red are commonly the two travelers and white is the neutral passing through. But in older switch-loop style wiring, the white may be a traveler or a hot and should have been re-identified. Do not guess from color: with the circuit de-energized and verified, use continuity, or identify the common by its darker screw and the device markings before you remove any wire. Tag wires before disconnecting an existing switch.`,
    legend: [
      { color: HOT, label: 'Black', meaning: 'Always-hot feed to the first common — or one of the two travelers, depending on the run' },
      { color: RED, label: 'Red', meaning: 'Traveler between the switches (the other traveler is usually black)' },
      { color: ORANGE, label: 'Orange (diagram only)', meaning: 'Switched leg from the second common to the light — in real cable this is usually black or red' },
      { color: NEUTRAL, label: 'White', meaning: 'Neutral — passes through to the fixture; in old switch loops it may be re-identified and used as a hot or traveler' },
      { color: GROUND, label: 'Green / bare', meaning: 'Equipment grounding conductor to each switch and box' },
    ],
    mistakes: [
      'Swapping the common with a traveler, so one switch only works when the other is flipped a certain way.',
      'Assuming the wire on the darker screw can go anywhere — the common must land on the common terminal.',
      'Removing all the wires from an old switch before tagging which one was the common.',
      'Expecting ON/OFF markings — three-way switches do not have them, and a switch installed upside down is cosmetic, not a wiring fault.',
    ],
    relatedProcedure: 'wire-three-way-switch',
    relatedTerms: ['three-way-switch', 'traveler', 'hot', 'neutral', 'single-pole-switch'],
    keywords: 'stairs hallway two locations travelers common terminal',
    lastReviewed: REVIEWED,
  },
  {
    id: 'four-way-switch',
    title: 'Four-Way Switch (Three or More Locations)',
    summary:
      'A four-way switch sits between two three-ways and swaps the travelers, adding a third (or fourth) control point.',
    difficulty: 'journeyman',
    body: `When a light needs control from three or more places — both ends of a long hallway plus the middle, for example — you keep a three-way switch at each end and put one or more **four-way** switches in between. A four-way has four terminals and no common. Inside, it either connects the two incoming travelers straight through to the two outgoing travelers, or crosses them over. Either way, flipping it changes which traveler path is complete, so the light toggles.

Think of the travelers as two lanes of a road. The three-way at each end chooses a lane, and each four-way either keeps the lanes straight or swaps them. The light is on whenever the choices line up into one continuous path from the feed common to the load common.

Wiring one is mostly about keeping the pairs straight: the two travelers arriving from one side land on one pair of terminals, and the two leaving to the other side land on the other pair, following the markings on the device — manufacturers do not all lay the terminals out the same way, so read the diagram on the switch or its instructions. Colors vary in real cable: travelers are commonly black and red in each three-wire run, with white as the neutral passing through, but older work may re-identify the white. Verify with the circuit de-energized rather than trusting color.`,
    legend: [
      { color: HOT, label: 'Black', meaning: 'One traveler in each run between switches (and the hot feed at the first three-way)' },
      { color: RED, label: 'Red', meaning: 'The other traveler in each run' },
      { color: ORANGE, label: 'Orange (diagram only)', meaning: 'Switched leg from the far three-way common to the light — usually black or red in real cable' },
      { color: NEUTRAL, label: 'White', meaning: 'Neutral passing through the boxes to the fixture' },
      { color: GROUND, label: 'Green / bare', meaning: 'Equipment grounding conductor to each switch and box' },
    ],
    mistakes: [
      'Mixing the traveler pairs — landing one wire from each side on the same pair — so the light only works in some switch combinations.',
      'Assuming every brand of four-way has the same terminal layout; check the device markings.',
      'Trying to use a four-way as an end switch; the ends of the run must be three-ways with a common.',
      'Forgetting that the neutral still has to reach the fixture even though no switch in the chain connects to it.',
    ],
    relatedProcedure: 'wire-three-way-switch',
    relatedTerms: ['four-way-switch', 'three-way-switch', 'traveler', 'hot', 'neutral'],
    keywords: 'three locations hallway travelers crossover',
    lastReviewed: REVIEWED,
  },
  {
    id: 'gfci-line-load',
    title: 'GFCI Receptacle: LINE vs LOAD',
    summary:
      'LINE is power in, LOAD feeds downstream receptacles with the same ground-fault protection. Mixing them up is the classic GFCI mistake.',
    difficulty: 'apprentice',
    body: `A GFCI receptacle watches the current going out on the hot and coming back on the neutral. If they differ by roughly 5 milliamps — current leaking somewhere it should not, possibly through a person — it trips and cuts power fast. That is ground-fault protection for people, and the NEC requires it in places like bathrooms, kitchens, garages, outdoors, and laundry areas (NEC 210.8; the exact list grows between editions, so check the adopted code).

The back of the device has two pairs of terminals. **LINE** is where power arrives from the panel. **LOAD** is optional: receptacles wired from LOAD get the same GFCI protection, which is how one GFCI at the start of a bathroom or garage run protects plain receptacles downstream — those downstream devices should be labeled "GFCI Protected." If nothing downstream needs protection, leave LOAD capped and unused.

Colors vary in real cable, and LINE versus LOAD is about which cable is which, not wire color: both cables usually have a black hot and white neutral. Identify the incoming feed by testing (carefully, following the device instructions) before you connect anything, and keep each cable's hot and neutral paired — a hot from one cable with the neutral from another will cause nuisance tripping. Many modern GFCIs refuse to reset or will not pass power if LINE and LOAD are reversed, which is a helpful clue, but do not rely on it. Use the TEST button to verify protection after installing.`,
    legend: [
      { color: HOT, label: 'Black (LINE)', meaning: 'Hot feed arriving from the panel — lands on the LINE brass terminal' },
      { color: NEUTRAL, label: 'White (LINE)', meaning: 'Neutral arriving from the panel — lands on the LINE silver terminal' },
      { color: RED, label: 'Red (diagram only)', meaning: 'Hot leaving the LOAD terminal to downstream protected receptacles — usually black in real cable' },
      { color: BLUE, label: 'Blue (diagram only)', meaning: 'Neutral leaving the LOAD terminal, paired with the LOAD hot — usually white in real cable' },
      { color: GROUND, label: 'Green / bare', meaning: 'Equipment grounding conductor — the GFCI protects people even without a ground, but connect the ground when one exists' },
    ],
    mistakes: [
      'Reversing LINE and LOAD, leaving the receptacle face unprotected or unable to reset.',
      'Crossing neutrals between cables, causing instant tripping when a downstream load runs.',
      'Wiring downstream receptacles to LOAD unintentionally, so one trip kills half the house and nobody can find the reset.',
      'Connecting the ground to the neutral terminal (a "bootleg ground") — it defeats the protection concept and is a code violation.',
    ],
    relatedProcedure: 'install-gfci-receptacle',
    relatedTerms: ['gfci', 'ground-fault', 'receptacle', 'branch-circuit', 'egc'],
    keywords: 'ground fault line load downstream protected bathroom kitchen',
    lastReviewed: REVIEWED,
  },
  {
    id: 'receptacle-pigtail',
    title: 'Receptacle Pigtails vs Feed-Through',
    summary:
      'Pigtailing splices the circuit through and drops short leads to the device, so removing one receptacle never kills the rest of the run.',
    difficulty: 'apprentice',
    body: `When a receptacle sits in the middle of a run, power arrives on one cable and leaves on another. There are two ways to connect it. **Feed-through** lands both cables on the device terminals, so the receptacle itself is part of the path. **Pigtailing** splices the incoming and outgoing hots together with a short lead (the pigtail) to the device, and does the same for neutrals and grounds. The circuit then flows through the splices, and the device is just a tap off it.

Pigtailing is the better habit. If that receptacle is ever removed or fails, everything downstream keeps working. For neutrals on a multiwire branch circuit it is more than a habit: the NEC requires that neutral continuity not depend on a device connection (NEC 300.13(B)), because an open shared neutral can put damaging voltage on loads. Grounds are likewise spliced with a pigtail to the device and to a metal box, so grounding continuity survives device removal (see NEC 250.148).

Colors vary in real cable, but the pattern is consistent: blacks spliced with a black pigtail to the brass screw, whites with a white pigtail to the silver screw, bare or green grounds together with a pigtail to the green screw. The trade-off is box space — splices and pigtails count toward box fill (NEC 314.16), so a crowded box may need to be upsized rather than stuffed. Make splices with listed connectors sized for the wire count and gauge, and tug-test each one.`,
    legend: [
      { color: HOT, label: 'Black', meaning: 'Hot in and hot out, spliced together with a black pigtail to the brass terminal' },
      { color: NEUTRAL, label: 'White', meaning: 'Neutral in and out, spliced with a white pigtail to the silver terminal' },
      { color: GROUND, label: 'Green / bare', meaning: 'Grounds spliced together, with pigtails to the device and to a metal box' },
    ],
    mistakes: [
      'Feed-through wiring a shared (multiwire) neutral through device screws, so removing the device opens the neutral for the whole circuit.',
      'Stuffing splices into an overfilled box instead of checking box fill or upsizing the box.',
      'Using a wire connector that is too small or too large for the number and size of conductors in the splice.',
      'Skipping the ground pigtail to a metal box, leaving the box itself ungrounded.',
    ],
    relatedProcedure: 'strip-splice-pigtail',
    relatedTerms: ['pigtail', 'splice', 'receptacle', 'box-fill', 'wire-connector', 'neutral'],
    keywords: 'feed through splice downstream continuity multiwire',
    lastReviewed: REVIEWED,
  },
  {
    id: 'subpanel-feeder',
    title: 'Subpanel Feeder (Four-Wire)',
    summary:
      'Two hots, an isolated neutral, and a separate ground. The neutral-to-ground bond lives at the service only — never in the subpanel.',
    difficulty: 'journeyman',
    body: `A subpanel is fed from a breaker in the main panel by a **feeder**: two hot conductors (120/240 V), a neutral, and an equipment grounding conductor — four wires. The feeder breaker protects the feeder conductors, and the subpanel's branch breakers protect their own circuits. Feeder size comes from a load calculation (NEC Article 220) and the ampacity rules, not from the number printed on the subpanel door.

The detail that matters most: **neutral and ground stay separate in a subpanel.** The neutral bar is isolated from the enclosure (no bonding screw or strap), branch neutrals land on it, and grounds land on a ground bar bonded to the metal enclosure. The one neutral-to-ground bond in the system is at the service equipment. Bonding again in the subpanel puts normal neutral current onto ground wires and metal parts — a shock and fire hazard that also confuses troubleshooting. A detached building fed by a feeder generally also needs its own grounding electrode system (NEC 250.32), with a single branch circuit being the common exception; the feeder still includes an equipment grounding conductor.

Colors vary in real cable and conduit: hots are commonly black and red, neutral white or gray, ground green or bare — but larger conductors are often all black with colored tape identification, so verify rather than assume. Feeder lugs get torqued to the manufacturer specification (NEC 110.14(D)), working space in front of the panel is required (NEC 110.26), and aluminum conductors need lugs rated for aluminum and preparation per the manufacturer instructions. This is journeyman-supervised work, not a first solo project.`,
    legend: [
      { color: HOT, label: 'Black', meaning: 'Hot leg 1 of the 120/240 V feeder' },
      { color: RED, label: 'Red', meaning: 'Hot leg 2 of the feeder (large conductors may be black with red tape)' },
      { color: NEUTRAL, label: 'White / gray', meaning: 'Feeder neutral — lands on the isolated neutral bar, not bonded to the enclosure' },
      { color: GROUND, label: 'Green / bare', meaning: 'Equipment grounding conductor — lands on the ground bar bonded to the enclosure' },
    ],
    mistakes: [
      'Installing the bonding screw or strap in the subpanel, bonding neutral to ground a second time.',
      'Landing branch neutrals and grounds mixed on the same bar in a subpanel.',
      'Sizing the feeder by the subpanel rating instead of a load calculation and conductor ampacity.',
      'Skipping torque on feeder lugs, or landing aluminum conductors on lugs not rated for them.',
    ],
    relatedProcedure: 'label-panel-circuit',
    relatedTerms: ['subpanel', 'feeder', 'panelboard', 'bonding', 'grounding', 'busbar', 'working-clearance'],
    keywords: 'four wire feeder isolated neutral ground bar detached garage',
    lastReviewed: REVIEWED,
  },
  {
    id: 'ceiling-fan-light',
    title: 'Ceiling Fan with Light Kit',
    summary:
      'A fan-rated box, separate switched legs for fan and light if you want independent wall control, and support that matches the fan weight.',
    difficulty: 'journeyman',
    body: `A ceiling fan is a motor hanging over people's heads, so the first requirement is support: the outlet box must be listed and marked for fan support, or the fan must be supported independently of the box (NEC 314.27(C)). A standard light-fixture box and its little 8-32 screws are not enough — a wobbling fan works them loose. Fan boxes are marked with the maximum fan weight they support; heavier fans need a box and brace rated for them, and the fan manufacturer's instructions govern the rest (NEC 110.3(B)).

Electrically, the clean setup brings two switched legs to the ceiling: one for the fan motor, one for the light kit, plus neutral and ground. That allows two wall switches (or a listed dual control) so the light and fan run independently. With only one switched leg, everything is controlled together at the wall and separated by the pull chains or a remote receiver in the fan canopy. Remote receivers need a constant hot if the wall switch is not meant to kill them, so decide the control scheme before rough-in, not after drywall.

Colors vary in real cable: commonly black is the fan switched leg, red is the light switched leg, white is neutral, and green or bare is ground — but fan leads themselves are often black (motor), blue (light), white (neutral), and green (ground), which does not match the house wiring colors. Follow the fan's wiring diagram, splice grounds to the box and bracket, and keep the canopy wiring neat so nothing gets pinched. De-energize, verify, and support the fan's weight while connecting — never let it hang by its wires.`,
    legend: [
      { color: HOT, label: 'Black', meaning: 'Switched leg for the fan motor (house wiring); the fan motor lead is also usually black' },
      { color: RED, label: 'Red', meaning: 'Switched leg for the light kit in house wiring — the fan light lead is often blue instead' },
      { color: BLUE, label: 'Blue', meaning: 'Light-kit lead inside the fan itself, per most manufacturer diagrams' },
      { color: NEUTRAL, label: 'White', meaning: 'Neutral to both motor and light' },
      { color: GROUND, label: 'Green / bare', meaning: 'Ground to the fan bracket, downrod assembly, and box' },
    ],
    mistakes: [
      'Hanging a fan from a standard light-fixture box that is not listed for fan support.',
      'Roughing in only one switched leg, then discovering the customer wanted separate wall control of fan and light.',
      'Matching colors blindly between house wiring and fan leads instead of following the fan wiring diagram.',
      'Letting the fan hang by its conductors while making connections, or pinching wires under the canopy.',
    ],
    relatedProcedure: 'install-ceiling-light',
    relatedTerms: ['junction-box', 'hot', 'neutral', 'egc', 'listed', 'rough-in', 'trim-out'],
    keywords: 'fan rated box brace light kit remote receiver downrod',
    lastReviewed: REVIEWED,
  },
];

export const SCENARIOS: Scenario[] = [
  {
    id: 'half-kitchen-dead',
    title: 'Half the Kitchen Went Dead',
    summary:
      'Some counter receptacles work, some do not, and no breaker looks tripped. Work the possibilities in order before opening anything.',
    body: `The report: the toaster and coffee maker receptacles are dead, the fridge is running, the lights work, and nothing in the panel looks obviously tripped. Your first job is to map the problem, not to open boxes. Plug a lamp or tester into every kitchen receptacle and note exactly which are dead. Kitchens usually have at least two small-appliance branch circuits (NEC 210.52(B)), so "half dead" often means one circuit is out while the other is fine — that pattern alone tells you a lot.

Next, check the cheap and common culprits in order. Look for a tripped GFCI: counter receptacles are GFCI-protected, and the protecting device might be the dead receptacle itself, another one down the counter, or occasionally one in a garage, bathroom, or outside that was wired to feed through. Press TEST then RESET on each candidate; a GFCI that will not reset is telling you it has no incoming power or has failed. Then go to the panel and look closely — a tripped breaker often sits in a middle position that is easy to miss, and some breakers show a colored flag. Reset it fully OFF, then ON, once. If it trips again immediately, stop resetting it and treat it as a fault to be found, not an inconvenience to be overridden.

If the breaker is on, no GFCI explains it, and a whole run of receptacles is dead, think about an open connection: a failed backstab connection or a loose splice at the last working receptacle or the first dead one can kill everything downstream. That is box-opening work — de-energize, verify with live-dead-live, and inspect. Pay attention to warning signs that change the job entirely: lights elsewhere getting brighter and dimmer as loads switch, or 240 V appliances behaving oddly, can point to a lost neutral, which is a stop-and-call-a-pro (or the utility) situation because it can overvoltage equipment. Burning smells, heat, buzzing, or scorch marks at any device mean stop, leave the circuit off, and escalate. An apprentice who maps first and opens last will find this fault faster — and safer — than one who starts unscrewing receptacles.`,
    relatedDiagrams: ['gfci-line-load', 'receptacle-pigtail'],
    relatedProcedures: ['install-gfci-receptacle', 'test-circuit-multimeter'],
    relatedTerms: ['gfci', 'branch-circuit', 'breaker', 'neutral', 'receptacle'],
    keywords: 'kitchen dead receptacles gfci tripped half circuit open neutral',
    lastReviewed: REVIEWED,
  },
  {
    id: 'adding-receptacle-existing-circuit',
    title: 'Adding a Receptacle to an Existing Circuit',
    summary:
      'Tapping an existing circuit is sometimes fine and sometimes the wrong answer. Decide based on load, circuit type, and protection rules.',
    body: `A customer wants one more receptacle on a bedroom wall, and there is an existing receptacle a few feet away. The tempting answer is "just tap it." Sometimes that is right — but the decision comes from three questions, in order.

First: what circuit is this, and what is already on it? Identify the breaker, its size, and everything it feeds. A 15 A lighting-and-receptacle circuit already serving several rooms may have little headroom, while a lightly loaded 20 A circuit has room to spare. Estimate the real load, not just the receptacle count — receptacles themselves draw nothing; what gets plugged in matters. Second: is this a circuit the code reserves for a specific purpose? Kitchen small-appliance circuits, the bathroom receptacle circuit, and the laundry circuit have rules about what they may serve (NEC 210.11(C) and 210.52), so tapping the kitchen counter circuit to feed a bedroom, or the bathroom circuit to feed a hallway, is generally not allowed even if it is physically close. Dedicated circuits for equipment like a furnace or a microwave should stay dedicated. Third: what protection does the extension trigger? Extending a circuit in an area that requires AFCI or GFCI protection generally means the new work needs that protection too (see NEC 210.12 and 210.8), and replacement receptacles have their own rules, including tamper-resistant types in dwelling areas (NEC 406.12).

If all three answers are favorable, the work itself is straightforward but still has details: match conductor size to the breaker (never put 14 AWG on a 20 A breaker), check box fill before adding splices to an existing box, pigtail so downstream devices do not depend on the new one, and keep neutrals and grounds continuous. If any answer is unfavorable — overloaded circuit, reserved circuit, or protection that cannot be provided cleanly — the right call is a new home run, and saying so with the reasoning is part of the job. Permits and inspection requirements vary by jurisdiction, so the AHJ has the final word on what is allowed in existing work.`,
    relatedDiagrams: ['receptacle-pigtail', 'gfci-line-load'],
    relatedProcedures: ['replace-receptacle', 'strip-splice-pigtail'],
    relatedTerms: ['branch-circuit', 'breaker', 'box-fill', 'afci', 'gfci', 'tamper-resistant', 'ahj'],
    keywords: 'tap existing circuit add outlet load dedicated small appliance',
    lastReviewed: REVIEWED,
  },
  {
    id: 'breaker-trips-when-microwave-runs',
    title: 'Breaker Trips When the Microwave Runs',
    summary:
      'Instant trip, trip after a minute, or trip only when something else is on — the timing tells you which problem you have.',
    body: `A microwave is one of the heaviest plug-in loads in a kitchen — a unit that cooks at 1,000 watts can draw around 1,500 watts from the wall, roughly 12.5 A. On a 20 A counter circuit that leaves little room for anything else. So the first diagnostic question is timing. If the breaker trips the instant the microwave starts, even with nothing else running, suspect a fault: a short or ground fault in the microwave, its cord, or the receptacle — or a breaker that has weakened. If it runs for a minute or several before tripping, that is the breaker's thermal element responding to sustained overload. If it only trips when the toaster, coffee maker, or an air fryer is also on, you probably do not have a fault at all — you have arithmetic. Two big loads on one circuit add up past 20 A, and the breaker is doing its job.

Confirm with evidence instead of guessing. Read the microwave nameplate for its input amps, inventory what else shares the circuit (remember the fridge or a dining room receptacle may be on it in older homes), and, if you are trained and equipped, measure actual current with a clamp meter. Note whether the breaker feels warm or the receptacle shows heat discoloration — heat at a connection means resistance, and resistance under heavy load means more heat.

The fixes follow the diagnosis: move one appliance to the other counter circuit, repair or replace a faulty appliance or device, or run a dedicated circuit for a built-in microwave, which many manufacturers require in their instructions (and instructions are enforceable under NEC 110.3(B)). What you never do is install a bigger breaker to stop the tripping — the breaker protects the wire in the wall, and upsizing it without upsizing the conductors removes that protection. If the breaker trips instantly with everything unplugged, or there is any sign of heat, smell, or damage, leave it off and call a licensed electrician.`,
    relatedDiagrams: ['gfci-line-load'],
    relatedProcedures: ['replace-breaker', 'test-circuit-multimeter'],
    relatedTerms: ['breaker', 'overcurrent', 'branch-circuit', 'clamp-meter', 'power', 'current'],
    keywords: 'microwave overload thermal trip dedicated circuit nameplate amps',
    lastReviewed: REVIEWED,
  },
  {
    id: 'flickering-lights-whole-house',
    title: 'Lights Flickering Throughout the House',
    summary:
      'One room flickering is a circuit problem. The whole house flickering is a service problem — and possibly a dangerous one.',
    body: `Flicker diagnosis starts with scope. If one light flickers, suspect the bulb, the fixture, its switch or dimmer, or that one circuit. If lights in several rooms on different circuits flicker together — especially if they brighten as well as dim, or change when a big load like the dryer or AC starts — the problem is likely upstream of the branch circuits: the service conductors, the meter connections, the main breaker, the panel lugs, or the utility's equipment. A loose or deteriorating neutral connection in that path is the classic cause, and it is genuinely dangerous: a failing neutral can send voltage well above 120 V to some circuits, damaging electronics and overheating equipment.

Gather evidence without opening anything. Note when it happens, whether it correlates with large loads starting, and whether neighbors on the same transformer see it too — if they do, it points at the utility. Check whether some lights get brighter while others dim; that bright-and-dim pattern is the signature of a neutral problem and raises the urgency. A brief dip when a motor starts can be normal voltage drop, but repeated whole-house flicker is not something to live with.

The response order matters. Call the utility first: many will check their side — service drop, connections at the pole or transformer, meter base line side — at no charge, and a large share of these cases are theirs to fix. Do not open the panel and start tightening lugs on a live service as an apprentice; service equipment can deliver enormous fault current, and that work belongs to qualified people with the right PPE and procedures. If there is buzzing, sizzling, a burning smell, heat at the panel, or visible arcing, treat it as an emergency: keep people away, do not touch the equipment, and call the utility emergency line or 911 if there is fire or smoke. Turning off sensitive electronics or unplugging them until it is resolved is cheap insurance against a voltage excursion.`,
    relatedDiagrams: ['subpanel-feeder'],
    relatedProcedures: ['test-circuit-multimeter', 'label-panel-circuit'],
    relatedTerms: ['neutral', 'panelboard', 'main-breaker', 'feeder', 'voltage', 'arc-flash'],
    keywords: 'flicker dim bright loose neutral service utility voltage',
    lastReviewed: REVIEWED,
  },
];

/**
 * Common residential blueprint symbols. Symbol conventions vary between
 * drawings and firms — the legend on the actual plan always wins.
 */
export const BLUEPRINT_SYMBOLS: BlueprintSymbol[] = [
  { id: 'duplex-receptacle', name: 'Duplex Receptacle', meaning: 'Standard two-outlet receptacle on the wall. A number or letter beside it may identify the circuit or a special type — check the legend.', category: 'Receptacles', glyph: 'receptacle' },
  { id: 'gfci-receptacle', name: 'GFCI Receptacle', meaning: 'Receptacle with ground-fault protection, usually marked GFCI or GFI. Required in wet and similar locations per NEC 210.8.', category: 'Receptacles', glyph: 'gfci-receptacle' },
  { id: 'floor-receptacle', name: 'Floor Receptacle', meaning: 'Receptacle mounted in the floor, often in a listed floor box with a cover. Common in open-plan rooms where furniture sits away from walls.', category: 'Receptacles', glyph: 'floor-receptacle' },
  { id: 'weatherproof-receptacle', name: 'Weatherproof Receptacle', meaning: 'Outdoor receptacle with a weather-resistant device and an in-use (while-in-use) cover, GFCI-protected.', category: 'Receptacles', glyph: 'weatherproof' },
  { id: 'single-pole-switch', name: 'Single-Pole Switch', meaning: 'One switch controlling a light or load from one location, marked S. A subscript or note may show what it controls.', category: 'Switches', glyph: 'switch' },
  { id: 'three-way-switch', name: 'Three-Way Switch', meaning: 'Switch marked S3. Two of them control one load from two locations, connected by travelers.', category: 'Switches', glyph: 'switch-3way' },
  { id: 'four-way-switch', name: 'Four-Way Switch', meaning: 'Switch marked S4, placed between two three-ways to add a third or further control location.', category: 'Switches', glyph: 'switch-4way' },
  { id: 'dimmer-switch', name: 'Dimmer', meaning: 'Switch with dimming control, often marked SD or with a D. Must be compatible with the lamp or LED driver type and load.', category: 'Switches', glyph: 'dimmer' },
  { id: 'motion-sensor', name: 'Motion / Occupancy Sensor', meaning: 'Switch or sensor that turns lighting on or off based on occupancy or vacancy. Common for energy-code compliance.', category: 'Switches', glyph: 'motion-sensor' },
  { id: 'ceiling-light', name: 'Ceiling Light', meaning: 'Surface-mounted or pendant ceiling fixture. The symbol size does not represent the fixture size — see the fixture schedule.', category: 'Lighting', glyph: 'ceiling-light' },
  { id: 'recessed-light', name: 'Recessed Light', meaning: 'Recessed downlight ("can light"). Note whether it is IC-rated where it contacts insulation, and the trim type.', category: 'Lighting', glyph: 'recessed-light' },
  { id: 'wall-sconce', name: 'Wall Light / Sconce', meaning: 'Wall-mounted fixture, often beside mirrors or in hallways. Mounting height is usually noted on the plan or elevations.', category: 'Lighting', glyph: 'sconce' },
  { id: 'ceiling-fan', name: 'Ceiling Fan', meaning: 'Ceiling fan, with or without a light kit. Requires a fan-rated box or independent support per NEC 314.27(C).', category: 'Equipment', glyph: 'ceiling-fan' },
  { id: 'exhaust-fan', name: 'Exhaust Fan', meaning: 'Bathroom or kitchen exhaust fan. Note ducting, CFM rating, and whether it includes a light or heater.', category: 'Equipment', glyph: 'exhaust-fan' },
  { id: 'smoke-detector', name: 'Smoke Detector / Alarm', meaning: 'Smoke alarm location. In dwellings these are typically hardwired with battery backup and interconnected — verify local requirements.', category: 'Equipment', glyph: 'smoke-detector' },
  { id: 'panelboard', name: 'Panelboard', meaning: 'Electrical panel location, often marked with its designation (for example, Panel A). Working clearance in front of it is required by NEC 110.26.', category: 'Equipment', glyph: 'panel' },
  { id: 'disconnect', name: 'Disconnect Switch', meaning: 'Local disconnect for equipment such as an AC condenser or water heater, within sight of the equipment it serves.', category: 'Equipment', glyph: 'disconnect' },
  { id: 'junction-box', name: 'Junction Box', meaning: 'Box where conductors are spliced, with no device. Must remain accessible — it cannot be buried behind finished surfaces (NEC 314.29).', category: 'Equipment', glyph: 'junction-box' },
  { id: 'thermostat', name: 'Thermostat', meaning: 'Low-voltage thermostat location for heating/cooling control, usually wired back to the HVAC equipment.', category: 'Low voltage', glyph: 'thermostat' },
  { id: 'doorbell', name: 'Doorbell', meaning: 'Doorbell button or chime location, fed by a low-voltage transformer. Button and chime symbols differ — check the legend.', category: 'Low voltage', glyph: 'doorbell' },
  { id: 'tv-data-outlet', name: 'TV / Data Outlet', meaning: 'Low-voltage outlet for coax, Ethernet, or similar. Often shown with a nearby receptacle for equipment power.', category: 'Low voltage', glyph: 'data-outlet' },
  { id: 'dedicated-circuit-note', name: 'Dedicated Circuit Note', meaning: 'A note or circuit number indicating the receptacle or equipment gets its own branch circuit — nothing else shares it. Confirm against the panel schedule.', category: 'Receptacles', glyph: 'dedicated-circuit' },
];
