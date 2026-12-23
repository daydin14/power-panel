import type { Procedure } from '../lib/types';

/**
 * Toolbelt procedures — plain English, written for apprentices.
 * Safety is rendered first for every procedure. NEC references are to the
 * 2023 edition unless noted; local amendments and the AHJ always win.
 * Bender numbers are typical examples only — check the markings and chart
 * for the exact bender in your hand.
 */
const REVIEWED = '2026-12-23';

export const PROCEDURES: Procedure[] = [
  {
    id: 'replace-receptacle',
    title: 'Replace a Receptacle (Outlet)',
    summary:
      'Swap a worn or damaged duplex receptacle like-for-like: power off, verify dead, land hot, neutral, and ground on the right terminals, and test before you call it done.',
    difficulty: 'apprentice',
    estMinutes: 30,
    tools: [
      'Non-contact voltage tester',
      'Multimeter',
      'Flathead and Phillips screwdrivers (insulated handles preferred)',
      'Needle-nose pliers',
      'Wire stripper',
      'Utility knife',
      'Flashlight or headlamp',
      'Plug-in receptacle tester (optional, for the final check)',
    ],
    materials: [
      'Replacement receptacle matching the circuit: 15 A or 20 A, tamper-resistant where required, same voltage rating',
      'Wire connectors (wire nuts) sized from the package chart, if pigtails are needed',
      'Short lengths of matching wire for pigtails (black, white, bare/green) if the box wires are too short',
      'Electrical tape (optional)',
      'New cover plate if the old one is cracked',
    ],
    safety: [
      'Turn the breaker OFF and, if you can, lock or tag it so nobody turns it back on while you work. Tell everyone in the building.',
      'Never trust the panel directory or the fact that a lamp went out. Verify the receptacle is dead with a tester you have just checked on a known live source (live-dead-live).',
      'A box can hold more than one circuit. Test every wire in the box, not just the pair on the old receptacle.',
      'Stop and call a licensed electrician if you find aluminum branch wiring, brittle or melted insulation, scorch marks, or wires too short to work with safely. Aluminum needs devices and connectors listed for it — a standard receptacle is not a safe swap.',
      'Keep hands dry, stand on a dry surface, and remove rings and metal jewelry before you open the box.',
    ],
    steps: [
      {
        title: 'Identify the circuit and turn it off',
        detail:
          'Plug a lamp or radio into the receptacle, then switch breakers off one at a time until it dies. That confirms which breaker feeds it. Leave that breaker off, and note anything else that lost power so you can warn people (fridge, computer, medical equipment).',
      },
      {
        title: 'Verify dead — live-dead-live',
        detail:
          'Check your non-contact tester or meter on a known live source first, then test both slots of the receptacle and, once the cover is off, every wire in the box. Then check the tester on the live source again. Only a tester that proved itself before and after can prove the circuit is dead.',
        warning:
          'A non-contact tester can miss voltage (dead battery, shielded wire, wrong sensitivity). For anything you will touch, confirm with a multimeter between hot-neutral and hot-ground if there is any doubt.',
      },
      {
        title: 'Remove the cover and pull the receptacle out gently',
        detail:
          'Take the cover plate screws out, then the two mounting screws at the top and bottom of the receptacle. Pull the device straight out by its metal yoke, slowly. Old wires are stiff and sometimes nicked — yanking can snap a conductor or pull a splice apart inside the box.',
      },
      {
        title: 'Photograph and label before you disconnect anything',
        detail:
          'Take a clear photo of how every wire lands. Note: black (hot) wires go to the brass screws on the narrow-slot side, white (neutral) wires to the silver screws on the wide-slot side, and the bare or green ground to the green screw. If both halves of the receptacle are fed separately (a split receptacle, often switched on top), the small metal tab between the brass screws will be broken off — you must break the same tab on the new device or the switch will not work right.',
        warning:
          'If the wiring does not match this picture — extra wires you cannot explain, a white wire on a brass screw, no ground at all — stop and figure it out with a meter and, if needed, a journeyman. Do not just copy a mystery.',
      },
      {
        title: 'Disconnect the old device',
        detail:
          'Loosen the side screws and unwrap the wires. If wires are pushed into the holes in the back (backstabbed), release them with a small flathead in the release slot, or cut them off flush if there is plenty of wire left. Inspect each conductor: bright copper is good; blackened, nicked, or heat-brittle ends should be cut back to clean copper if length allows.',
      },
      {
        title: 'Prepare the wires',
        detail:
          'You want roughly 6 inches of free wire from where it enters the box so the device can be pulled out and serviced later (NEC 300.14 asks for at least 6 inches, with at least 3 inches past the front of the box). Strip about 5/8 inch — or match the strip gauge printed on the back of the new receptacle. If several cables enter the box, pigtail: splice all the blacks together with a short black pigtail to the device, same for whites and grounds, so removing this receptacle later does not kill power downstream.',
      },
      {
        title: 'Land the wires on the new receptacle',
        detail:
          'Form a hook in each solid wire with needle-nose pliers, wrap it clockwise around the screw (so tightening the screw pulls the hook closed, not open), and tighten firmly. Ground to the green screw, white to silver, black to brass. Prefer side screws or back-wire clamp terminals over backstab holes — backstabs are a common source of loose, overheating connections. Tug each wire to confirm it is captured.',
        warning:
          'A loose terminal is a heater. Heat at a bad connection grows with the square of the current, which is how receptacles melt. Snug is not enough — tighten to the device instructions, and use a torque screwdriver if your shop requires one.',
      },
      {
        title: 'Fold the wires and mount the device',
        detail:
          'Fold the wires accordion-style into the back of the box so nothing is pinched behind the device, and keep bare ground wires away from the brass screws. Push the receptacle in, align it, and drive the mounting screws. It should sit flush and straight; if the box is recessed behind drywall, use box extenders or spacers rather than leaving the device floating on long screws.',
      },
      {
        title: 'Restore power and test',
        detail:
          'Put the cover plate on before you re-energize. Turn the breaker on and test: a plug-in tester should show correct wiring, and a meter should read about 120 V hot-to-neutral and hot-to-ground, and near 0 V neutral-to-ground. Plug in a lamp and confirm both halves work (or that the switched half follows the switch).',
        warning:
          'If the breaker trips instantly, or the tester shows reversed polarity or open ground, turn the breaker back off and re-check your work. Do not keep resetting a tripping breaker to see if it holds.',
      },
    ],
    necRef:
      'NEC 2023: 406.4(D) (replacement receptacles — GFCI, AFCI, tamper-resistant, and grounding requirements), 406.12 (tamper-resistant in dwelling units), 250.146 (connecting the equipment grounding conductor to the receptacle), 300.14 (free conductor length), 314.16 (box fill).',
    relatedDiagrams: ['receptacle-pigtail', 'gfci-line-load'],
    relatedTerms: [
      'receptacle',
      'duplex-receptacle',
      'hot',
      'neutral',
      'pigtail',
      'tamper-resistant',
      'live-dead-live',
      'box-fill',
    ],
    keywords:
      'outlet plug socket duplex replace swap worn loose backstab brass silver ground pigtail tamper resistant',
    lastReviewed: REVIEWED,
  },
  {
    id: 'replace-single-pole-switch',
    title: 'Replace a Single-Pole Switch',
    summary:
      'Swap a standard on/off switch that controls a light from one location. Two brass terminals, a ground, and one rule that matters: the switch always interrupts the hot, never the neutral.',
    difficulty: 'apprentice',
    estMinutes: 30,
    tools: [
      'Non-contact voltage tester',
      'Multimeter',
      'Flathead and Phillips screwdrivers',
      'Needle-nose pliers',
      'Wire stripper',
      'Flashlight or headlamp',
    ],
    materials: [
      'Replacement single-pole switch rated for the load (15 A is typical for lighting; match the circuit and load type)',
      'Wire connectors sized from the package chart, if pigtails are needed',
      'Short lengths of matching wire for pigtails, if needed',
      'Cover plate if the old one is damaged',
    ],
    safety: [
      'Turn the breaker OFF, lock or tag it if you can, and tell everyone in the building before you open the box.',
      'Verify dead with a tester proven on a known live source before and after (live-dead-live). Test every wire in the box — switch boxes often contain other circuits passing through.',
      'A switch box with a white wire on the switch is usually a switch loop: that white is a hot conductor in disguise. Treat every conductor as live until your meter proves otherwise.',
      'Stop if you find aluminum wiring, melted insulation, or a bundle of wires you cannot identify. Get a journeyman or a licensed electrician rather than guessing.',
    ],
    steps: [
      {
        title: 'Confirm what the switch controls, then kill the power',
        detail:
          'Flip the switch and confirm which light or receptacle it controls. Then turn the breaker off and confirm the light no longer responds. If the switch controls half of a receptacle, test that receptacle too.',
      },
      {
        title: 'Verify dead — live-dead-live',
        detail:
          'Prove your tester on a known live source, remove the cover plate, and test every conductor in the box. Prove the tester again afterward. Only then touch copper.',
        warning:
          'The light being out proves nothing: a burned-out bulb, a tripped GFCI elsewhere, or a second feed can all fool you.',
      },
      {
        title: 'Pull the switch out and read the box',
        detail:
          'Remove the mounting screws and ease the switch out. Two common layouts: (1) power comes into the switch box first — you will see a bundle of white neutrals spliced together in the back, blacks spliced with a pigtail, and one black switched leg going up to the light; (2) a switch loop — a single cable with a black and a white, both landing on the switch, because power went to the light first and only the hot was sent down to the switch and back.',
      },
      {
        title: 'Photograph and label the wires',
        detail:
          'Take a photo before disconnecting. On a plain single-pole switch the two brass terminals are interchangeable — in on one, out on the other — but labeling still protects you if the box turns out to be something else, like a three-way (three terminals plus ground) or a dimmer. If it is a three-way, stop: that is a different procedure.',
      },
      {
        title: 'Handle the white-wire switch loop correctly',
        detail:
          'In a switch loop, the white conductor is being used as a hot. The NEC allows this in a cable assembly only if the white is permanently re-identified as a hot at both ends, typically with black tape or marker (NEC 200.7(C)). If the old installation skipped that marking, add it. Never land a true neutral on a plain switch, and never switch the neutral instead of the hot (NEC 404.2(A)).',
        warning:
          'Switching the neutral leaves the light fixture energized even when the switch is off — a shock waiting for whoever changes the bulb or the fixture.',
      },
      {
        title: 'Disconnect and inspect',
        detail:
          'Loosen the terminal screws and unwrap the wires, releasing any backstabbed wires with a small screwdriver in the release slot. Cut back any nicked or heat-damaged copper if length allows. You want about 6 inches of free conductor to work with (NEC 300.14).',
      },
      {
        title: 'Land the wires on the new switch',
        detail:
          'Strip about 5/8 inch (or match the strip gauge on the switch), hook each wire clockwise around its brass screw, and tighten firmly. Land the bare or green ground on the green screw — switches in metal boxes still need the device grounded (NEC 404.9). Leave any neutral bundle in the back of the box spliced and untouched; a plain switch does not use it, but a future smart switch or dimmer will, which is why newer work requires a neutral at most switch locations (NEC 404.2(C)).',
      },
      {
        title: 'Mount, cover, and test',
        detail:
          'Fold wires neatly into the box without pinching, mount the switch with the ON marking up, and install the cover plate. Restore power and test the light several times. If you replaced a switch controlling a receptacle, test the receptacle with a lamp or meter.',
        warning:
          'Instant breaker trip, buzzing, or a switch that feels warm means power off and re-check. Do not leave a questionable switch in service.',
      },
    ],
    necRef:
      'NEC 2023: Article 404 (switches), 404.2(A) (switch in the ungrounded/hot conductor), 404.2(C) (grounded conductor — neutral — at switch locations), 404.9 (switch grounding), 200.7(C) (re-identifying a white conductor used as a hot in a switch loop).',
    relatedDiagrams: ['single-pole-switch'],
    relatedTerms: [
      'single-pole-switch',
      'hot',
      'neutral',
      'junction-box',
      'live-dead-live',
      'dimmer',
    ],
    keywords:
      'light switch toggle on off switch loop white wire hot neutral replace swap',
    lastReviewed: REVIEWED,
  },
  {
    id: 'wire-three-way-switch',
    title: 'Wire (or Replace) Three-Way Switches',
    summary:
      'Control one light from two locations. The whole game is identifying the common wire and the two travelers — get those right and the rest is just careful terminations.',
    difficulty: 'apprentice',
    estMinutes: 60,
    tools: [
      'Non-contact voltage tester',
      'Multimeter with continuity setting',
      'Flathead and Phillips screwdrivers',
      'Needle-nose pliers',
      'Wire stripper',
      'Electrical tape or wire labels for marking conductors',
      'Flashlight or headlamp',
    ],
    materials: [
      'Two three-way switches rated for the load (or one, if replacing a single failed switch)',
      'Wire connectors sized from the package chart',
      'Short lengths of matching wire for pigtails, if needed',
      'Cover plates if needed',
    ],
    safety: [
      'Turn the breaker OFF, lock or tag it if you can, and warn everyone in the building. Three-way circuits span two boxes — both must be dead before you touch anything.',
      'Verify dead in both switch boxes and at the light if you open it, using live-dead-live with a proven tester.',
      'Travelers can be energized from the far switch even when the light is off. "The light is out" never means "the wires are dead."',
      'If the existing wiring is a mystery — extra cables, colors that make no sense, a four-way in the middle you were not expecting — map it with a meter while de-energized, or get help. Do not energize a guess.',
    ],
    steps: [
      {
        title: 'Understand the layout before touching a wire',
        detail:
          'A three-way switch has three terminals plus ground: one common (usually a dark or black screw) and two traveler terminals (usually brass). Power (hot) lands on the common of the first switch. Two traveler wires run between the switches. The common of the second switch sends the switched hot to the light. The neutral does not land on either switch — it runs to the light, spliced through the boxes. Flipping either switch swaps which traveler is connected, which is why the light can be turned on or off from either end.',
      },
      {
        title: 'Kill the power and verify dead everywhere',
        detail:
          'Turn the breaker off. Prove your tester on a known live source, then test every conductor in both switch boxes. Prove the tester again. If there is a four-way switch between the two three-ways (control from three or more locations), it only swaps the travelers — the commons still live on the two three-ways at the ends.',
      },
      {
        title: 'Label the common wire before disconnecting',
        detail:
          'This is the step that makes or breaks the job. At each switch, find the wire on the dark common screw and wrap it with tape or a label marked "C" before you remove anything. Photograph both boxes. The two traveler wires can swap with each other harmlessly, but if the common ends up on a traveler terminal, the switches will behave wrong (one switch only works when the other is in a certain position).',
        warning:
          'Do not rely on wire color alone. In many installations the common is black and travelers are red and black, but in switch-loop-style wiring a white wire may be a traveler or common. The dark screw on the old switch is the ground truth — if the old switch was wired correctly.',
      },
      {
        title: 'If the old wiring is suspect, identify wires by continuity',
        detail:
          'With power off and switches disconnected, you can ring out the travelers: twist two candidate wires together at one box and check continuity at the other with your meter, working through combinations until each wire is identified. Label as you go. This is slow and foolproof, which beats fast and wrong.',
      },
      {
        title: 'Disconnect and inspect',
        detail:
          'Remove the old switch(es), release backstabbed wires properly, and cut back any nicked or heat-damaged copper. Confirm you have about 6 inches of free conductor at each box (NEC 300.14) and that box fill is not already overstuffed (NEC 314.16) — three-way boxes with splices fill up fast.',
      },
      {
        title: 'Land the first switch',
        detail:
          'Common wire (the incoming hot) to the dark common screw. The two travelers to the two brass screws, in either order. Bare or green ground to the green screw. Hook wires clockwise around screws, tighten firmly, and tug-test each one. Leave the neutral bundle spliced in the back of the box — it passes through, it does not land on the switch.',
      },
      {
        title: 'Land the second switch',
        detail:
          'Same pattern: the common wire here is the switched leg going to the light, so it lands on the dark screw. Travelers to brass, ground to green. If a white conductor is being used as a traveler or common in a cable, re-identify it as a hot with black tape or marker at both ends (NEC 200.7(C)).',
      },
      {
        title: 'Mount both switches and restore power',
        detail:
          'Fold wires in without pinching, mount the switches (three-ways have no ON/OFF marking — that is normal), install cover plates, then turn the breaker on.',
      },
      {
        title: 'Test all four combinations',
        detail:
          'Flip the switches through every combination. Correct behavior: flipping either switch, from any starting position, changes the light from on to off or off to on. If one switch only works when the other is up (or down), a common and a traveler are swapped at one end — kill the power, re-check your labels, and correct it.',
        warning:
          'If the breaker trips when a switch is flipped, a traveler or common is shorted to neutral or ground. Power off and find it with continuity checks before re-energizing.',
      },
    ],
    necRef:
      'NEC 2023: Article 404 (switches), 404.2(A) (switching the ungrounded conductor), 404.2(C) (neutral at switch locations), 200.7(C) (re-identifying white conductors used as hots), 314.16 (box fill).',
    relatedDiagrams: ['three-way-switches', 'four-way-switch', 'single-pole-switch'],
    relatedTerms: [
      'three-way-switch',
      'four-way-switch',
      'traveler',
      'hot',
      'neutral',
      'live-dead-live',
    ],
    keywords:
      'three way 3-way common traveler two locations stairs hallway four way',
    lastReviewed: REVIEWED,
  },
  {
    id: 'install-gfci-receptacle',
    title: 'Install a GFCI Receptacle',
    summary:
      'Ground-fault protection where water and electricity meet: kitchens, bathrooms, garages, outdoors. The critical decision is LINE versus LOAD — wire it wrong and downstream outlets lose protection or the device will not reset.',
    difficulty: 'apprentice',
    estMinutes: 45,
    tools: [
      'Non-contact voltage tester',
      'Multimeter',
      'Flathead and Phillips screwdrivers',
      'Needle-nose pliers',
      'Wire stripper',
      'Flashlight or headlamp',
      'Plug-in GFCI tester (optional, for testing downstream receptacles)',
    ],
    materials: [
      'GFCI receptacle rated for the circuit (15 A or 20 A), tamper-resistant and weather-resistant where the location requires it',
      'Wire connectors sized from the package chart',
      'Short lengths of matching wire for pigtails, if needed',
      '"GFCI Protected" stickers (included with most devices) for downstream receptacles',
      'Weatherproof cover (in-use/"bubble" cover outdoors) if applicable',
    ],
    safety: [
      'Turn the breaker OFF, lock or tag it if you can, and verify dead with live-dead-live before touching conductors.',
      'A GFCI protects people, not equipment: a Class A GFCI trips when current leaking to ground reaches roughly 4–6 milliamps — far below what a breaker notices. It does not replace a breaker, and it does not need an equipment ground to sense a fault, but a ground should still be connected where one exists.',
      'If the box has no ground wire, do not fake one by jumpering neutral to ground ("bootleg ground"). That is dangerous and prohibited. Install the GFCI, mark it "No Equipment Ground" as the NEC requires for replacements, and tell the owner.',
      'Stop and get help if you find aluminum wiring, melted insulation, or more cables than you can confidently sort into LINE and LOAD.',
    ],
    steps: [
      {
        title: 'Decide: protect just this outlet, or downstream too?',
        detail:
          'A GFCI receptacle can protect only itself, or itself plus every receptacle wired from its LOAD terminals. Protecting downstream is common (one GFCI at the start of a bathroom or kitchen run) but only correct if you can identify which cable is incoming power and which feeds downstream. If in doubt, protect only this location and use individual GFCIs elsewhere — simple and safe.',
      },
      {
        title: 'Kill power and verify dead',
        detail:
          'Turn the breaker off, prove your tester on a live source, test every wire in the box, and prove the tester again. Remove the old receptacle and photograph the wiring before disconnecting.',
      },
      {
        title: 'Identify the LINE cable',
        detail:
          'LINE is the incoming power from the panel. If there is only one cable in the box, it is LINE by default. If there are two, separate the cables so the conductors cannot touch, cap them safely, restore power briefly, and use a meter to find which black/white pair reads about 120 V — that is LINE. The other cable is LOAD (downstream). Kill the power again and verify dead before proceeding.',
        warning:
          'This identification step involves energized conductors. Keep hands off bare copper, use insulated meter leads, and if you are not trained and comfortable doing it, stop and get a journeyman. Guessing LINE/LOAD is how downstream outlets end up unprotected.',
      },
      {
        title: 'Prepare the box',
        detail:
          'GFCIs are deeper than standard receptacles. Confirm the box has room — box fill rules (NEC 314.16) still apply, and cramming a GFCI into a shallow, crowded box pinches insulation. If it does not fit safely, install a deeper box or a box extender rather than forcing it.',
      },
      {
        title: 'Land LINE first',
        detail:
          'Remove the warning sticker from the LOAD terminals only if you are actually using LOAD. Land the LINE black on the brass LINE terminal, LINE white on the silver LINE terminal, and the ground on the green screw. Most GFCIs use back-wire clamp plates: strip to the gauge on the device, insert straight, and tighten the screw to clamp. Tug-test every conductor.',
      },
      {
        title: 'Land LOAD only if protecting downstream',
        detail:
          'If downstream protection is intended, land the LOAD black on the brass LOAD terminal and LOAD white on the silver LOAD terminal. Never mix LINE and LOAD conductors, and never land a second cable on LINE unless you deliberately want downstream receptacles unprotected by this device. Splice all grounds together with a pigtail to the device.',
        warning:
          'Modern GFCIs are designed to refuse to reset (or to trip) if LINE and LOAD are reversed. If yours will not reset after installation, miswiring is the first suspect — not a defective device.',
      },
      {
        title: 'Mount, cover, and restore power',
        detail:
          'Fold wires in carefully, mount the device flush, and install the cover (weatherproof in-use cover outdoors). Turn the breaker on. Many GFCIs ship tripped — press RESET firmly until it clicks and the indicator shows power.',
      },
      {
        title: 'Test with the TEST button, then verify downstream',
        detail:
          'Press TEST: the device should trip with a click and cut power to its face (confirm with a lamp or meter). Press RESET to restore. If LOAD is used, go to each downstream receptacle, confirm it has power, trip the GFCI with its TEST button, and confirm downstream power dies too. Apply a "GFCI Protected" sticker to each downstream receptacle, and a "No Equipment Ground" marking wherever that applies.',
      },
      {
        title: 'Explain the reset to the owner',
        detail:
          'Show the owner where the GFCI is, what TEST and RESET do, and that a dead bathroom outlet often means this device tripped — not a breaker. Note the location on the panel directory if this GFCI protects other rooms.',
      },
    ],
    necRef:
      'NEC 2023: 210.8 (GFCI protection required locations — bathrooms, kitchens, garages, outdoors, laundry, and more; the list grows each cycle, so check the adopted edition), 406.4(D) (replacement receptacles, including "No Equipment Ground" marking), 314.16 (box fill).',
    relatedDiagrams: ['gfci-line-load', 'receptacle-pigtail'],
    relatedTerms: [
      'gfci',
      'ground-fault',
      'receptacle',
      'hot',
      'neutral',
      'egc',
      'live-dead-live',
    ],
    keywords:
      'gfci gfi ground fault line load bathroom kitchen garage outdoor reset test downstream protected',
    lastReviewed: REVIEWED,
  },
  {
    id: 'replace-breaker',
    title: 'Replace a Circuit Breaker',
    summary:
      'Panel work is the most dangerous routine job in residential electrical. This is a like-for-like swap only — same amperage, same type, listed for the panel — and for many apprentices the correct move is to watch a journeyman do the first ones.',
    difficulty: 'journeyman',
    estMinutes: 45,
    tools: [
      'Multimeter rated CAT III or higher for panel work, with insulated leads',
      'Non-contact voltage tester (screening only — never proof of dead in a panel)',
      'Insulated screwdrivers',
      'Torque screwdriver or torque wrench matching the panel label specification',
      'Flashlight or headlamp',
      'Safety glasses and voltage-rated gloves where your shop policy or risk assessment requires them',
      'Lockout/tagout kit for the main breaker',
    ],
    materials: [
      'Replacement breaker: exact same amperage, same type (standard, GFCI, AFCI, dual-function), and listed/classified for this specific panel — check the panel label for acceptable breaker types',
      'Panel directory label or marker for updating the circuit directory',
    ],
    safety: [
      'Turning the main breaker OFF does NOT make the panel safe. The service conductors and the main breaker line-side lugs stay energized at full utility fault current — there is no fuse between you and the transformer that will save you. Never touch, lean on, or reach past those lugs.',
      'If there is no main disconnect you can operate, if the panel is damaged, rusted, wet, buzzing, warm, or shows scorching or melted insulation, or if the busbar is pitted or discolored where the breaker clips on: STOP. Do not swap the breaker. This is now a panel-repair job for a licensed electrician, and possibly the utility.',
      'Never upsize a breaker to stop nuisance tripping. The breaker protects the wire in the wall. A 20 A breaker on 14 AWG wire turns the wire into the fuse. Like-for-like only; anything else is a load calculation and a design decision.',
      'Arc flash is real even at 120/240 V — a dropped screw or slipped screwdriver across the bus can vaporize metal. Wear eye protection, remove all jewelry, keep one hand out of the panel when probing, stand on a dry surface, move slowly with insulated tools, keep loose hardware out of the panel, and keep the working space in front of it clear (NEC 110.26 — typically 36 inches deep for a residential panel). Never work in a panel alone in the building if you can avoid it, and tell occupants the power is going off.',
      'When to call a pro instead: you are not trained on panels, the panel brand/model is obsolete or recalled, the breaker keeps tripping for an unknown reason, or local rules require a permit/inspection you do not have. There is no shame in this call — it is the professional one.',
    ],
    steps: [
      {
        title: 'Confirm the breaker is actually the problem',
        detail:
          'A breaker that trips is usually doing its job. Before replacing anything, rule out an overload (too many loads), a short, a ground fault, or a failing appliance by unplugging loads and resetting once. Replace a breaker when it will not reset with the load disconnected, will not hold a known-good load, is physically damaged, or tests bad — not as a first guess. Note the exact amperage, type, and brand/model of the existing breaker and photograph the panel label listing acceptable breaker types.',
      },
      {
        title: 'Get the exact replacement',
        detail:
          'Buy a breaker of the same amperage and type that is listed for this panel (NEC 110.3(B): listed equipment must be installed per its instructions and labeling). "It fits" is not the same as "it is listed for this panel" — a breaker that clips on but is not listed for that bus can make a poor connection, overheat, and void the panel listing. If the exact type is unavailable, stop and escalate rather than substituting.',
      },
      {
        title: 'Warn occupants and shut down loads',
        detail:
          'Tell everyone the whole building is about to lose power. Shut down computers and sensitive electronics properly. Note anything that must come back on promptly (refrigeration, medical devices, sump pump) and plan the outage to be short.',
      },
      {
        title: 'Turn the main breaker OFF and lock/tag it',
        detail:
          'Switch the main breaker off with a firm motion, standing to the side rather than directly in front of the panel. Apply your lockout/tagout device so nobody re-energizes while the cover is off.',
        warning:
          'From this moment, everything downstream of the main should be dead — but the service conductors feeding the main, and the main lugs themselves, are still live. Treat the top of the panel (or wherever the service enters) as energized at all times.',
      },
      {
        title: 'Remove the deadfront cover carefully',
        detail:
          'Remove the cover screws, keeping a hand on the cover so it cannot fall into the panel. If a screw drops inside, do not fish for it with your fingers — retrieve it with an insulated tool only after verifying what is dead, and never reach near the service lugs. Set the cover and screws somewhere they cannot be stepped on or lost.',
      },
      {
        title: 'Verify the bus is dead — live-dead-live',
        detail:
          'Prove your CAT III meter on a known live source, then test the panel bus: each bus stab area / phase to neutral and phase to phase should read 0 V (240 V phase-to-phase and 120 V to neutral would mean the main is still on or backfed). Then prove the meter again on the live source. Also test the load wire on the breaker you are replacing.',
        warning:
          'Backfeeds exist: a generator without a proper interlock, a miswired multiwire circuit, or a second service can energize a "dead" panel. If you read voltage you cannot explain, put the cover back on and call a licensed electrician.',
      },
      {
        title: 'Remove the branch wire from the old breaker',
        detail:
          'Loosen the terminal screw and pull the conductor out. Inspect the copper: if it is discolored, annealed (soft and dark from heat), or nicked, cut it back to bright copper if length allows. Heat-damaged wire on a new breaker just moves the failure. If the wire is too short or damaged deep into the insulation, stop and escalate.',
      },
      {
        title: 'Unclip the old breaker',
        detail:
          'With the breaker switched OFF, rotate it out: most plug-on breakers pivot — pull the terminal end toward you and lift off the bus stab, following the panel manufacturer pattern. Inspect the bus stab it came off: it should be clean, bright, and tight. Pitting, discoloration, or a loose, wobbly stab means the bus is damaged and a new breaker will not fix it.',
        warning:
          'If the breaker is bolt-on style, or it does not release with moderate force, do not pry against the bus. Stop and get help — bending or cracking a busbar turns a breaker swap into a panel replacement.',
      },
      {
        title: 'Install the new breaker',
        detail:
          'Confirm the new breaker is OFF. Hook it onto the mounting rail/bus exactly as the old one sat and press firmly until it seats fully and sits flush in line with its neighbors. A breaker that sits proud or crooked is not fully engaged on the stab and will overheat under load.',
      },
      {
        title: 'Land the wire and torque it to spec',
        detail:
          'Insert the conductor fully under the terminal, with no insulation trapped under the screw and no stray strands. Tighten to the torque printed on the panel label or breaker (NEC 110.14(D) requires following the manufacturer torque where specified) using a torque screwdriver — hand-tight-plus-a-grunt is how lugs end up loose or stripped. Tug-test the wire.',
        warning:
          'Under-torqued lugs are a leading cause of panel fires, and the damage is invisible until it is advanced. If you do not have the torque tool or the spec, that is a reason to pause the job, not skip the step.',
      },
      {
        title: 'Cover on first, then re-energize',
        detail:
          'Reinstall the deadfront cover and all its screws before removing your lock and turning the main back on. Never energize an open panel to "just test it." Then turn the main on, then the new breaker on, and test the circuit: voltage at a receptacle, loads running, and no buzzing, warmth, or smell at the panel after a few minutes under load.',
      },
      {
        title: 'Update the directory and document',
        detail:
          'Make sure the panel directory accurately identifies the circuit (NEC 408.4). Note the date and what was replaced on your work order, and tell the owner what to watch for: repeated tripping after a breaker swap means the fault is still out there and needs diagnosis, not a bigger breaker.',
      },
    ],
    necRef:
      'NEC 2023: 110.3(B) (listed equipment, follow labeling/instructions), 110.9–110.10 (interrupting rating and fault current), 110.14(D) (terminal torque), 110.16 (arc-flash hazard marking), 110.26 (working space), Article 240 (overcurrent protection; 240.6 standard ampere ratings), Article 408 (panelboards; 408.4 circuit directory). NFPA 70E covers safe work practices and PPE.',
    relatedDiagrams: ['subpanel-feeder'],
    relatedTerms: [
      'breaker',
      'panelboard',
      'main-breaker',
      'busbar',
      'overcurrent',
      'arc-flash',
      'ppe',
      'working-clearance',
      'loto',
      'listed',
      'torque',
    ],
    keywords:
      'breaker panel swap trip main off service conductors live arc flash torque bus stab listed',
    lastReviewed: REVIEWED,
  },
  {
    id: 'install-ceiling-light',
    title: 'Install a Ceiling Light Fixture',
    summary:
      'Hang a light on a ceiling box: confirm the box can carry it, land hot, neutral, and ground, and support the fixture from the box — never from the wires.',
    difficulty: 'apprentice',
    estMinutes: 60,
    tools: [
      'Sturdy ladder rated for your weight plus the fixture',
      'Non-contact voltage tester',
      'Multimeter',
      'Flathead and Phillips screwdrivers',
      'Needle-nose pliers',
      'Wire stripper',
      'Flashlight or headlamp',
      'Stud finder (if the box needs added support)',
      'Helper — a second pair of hands for anything heavy or awkward',
    ],
    materials: [
      'Light fixture with its mounting hardware (crossbar/strap, screws, canopy)',
      'Ceiling outlet box rated for the fixture weight; fan-rated box and brace if a ceiling fan is going up now or later',
      'Wire connectors sized from the package chart',
      'Bulbs of the type and wattage the fixture label allows (or integrated LED fixture)',
      'Ground screw and short bare/green pigtail if the box lacks one',
    ],
    safety: [
      'Turn the breaker OFF — not just the wall switch — lock or tag it if you can, and verify dead at the ceiling box with live-dead-live. A switch loop can leave a live conductor in the ceiling box with the switch off.',
      'Ladder safety is half this job: level floor, fully opened and locked, do not overreach, and keep three points of contact. Never stand on the top cap.',
      'The box must be rated and secured for the weight. A standard ceiling outlet box is generally suitable for fixtures up to 50 lb when properly supported (NEC 314.27(A)); ceiling fans need a fan-rated box (marked for fan support, commonly up to 70 lb per NEC 314.27(C)). A heavy chandelier or any fan on a wobbly old box is a falling hazard — upgrade the box and bracing first.',
      'Stop if you find knob-and-tube wiring, brittle cloth insulation that crumbles when touched, or no ground where the fixture requires one. Old ceiling boxes are where surprises live; get a journeyman to look before you disturb them.',
    ],
    steps: [
      {
        title: 'Kill power and verify dead at the box',
        detail:
          'Turn the breaker off and confirm the old light (if any) no longer responds to the switch. Remove the old fixture or blank cover, then prove your tester live, test every conductor in the box, and prove the tester again. Identify the conductors: typically black = switched hot, white = neutral, bare/green = ground. In a switch loop the colors may be swapped at the fixture, so trust your meter readings and labels, not color alone.',
        warning:
          'Ceiling boxes often contain splices for other rooms passing through. Test every wire, and do not disturb splices you do not need to touch.',
      },
      {
        title: 'Inspect and, if needed, upgrade the box',
        detail:
          'The box must be firmly secured to structure or to a listed brace between joists — grab it and push; any movement means fix the support before hanging anything (NEC 410.36 and 314.27). Check the box is deep enough for the splices (box fill, NEC 314.16) and that the fixture canopy will cover it. If a fan might ever go here, install a fan-rated box now while it is open.',
      },
      {
        title: 'Assemble the fixture on the ground',
        detail:
          'Build as much of the fixture as the instructions allow while standing on the floor: stem, shades, diffuser hardware. Read the instructions for weight, bulb type and maximum wattage, and whether it is suitable for damp locations (bathrooms, covered porches). Attach the mounting crossbar to the box and set the mounting screws or threaded nipple length so the canopy will sit snug to the ceiling.',
      },
      {
        title: 'Connect the ground first',
        detail:
          'Splice the fixture ground wire (bare or green) to the box ground pigtail and the cable ground(s) with a wire connector, and bond to a metal box with a ground screw if applicable. The fixture metal parts must be grounded so a fault trips the breaker instead of energizing the canopy (NEC 410.42 / Article 250).',
      },
      {
        title: 'Connect neutral and hot',
        detail:
          'Fixture white (or ribbed/silver-marked lead) to the box neutral (white). Fixture black (or smooth lead) to the switched hot (usually black). Strip to the connector package instructions, splice, and tug-test each wire. If the fixture has a dimmable LED driver, confirm the wall dimmer (if any) is listed as compatible — mismatched dimmers cause flicker and buzz, not a wiring fault.',
        warning:
          'Reversed hot and neutral on a screw-shell lampholder puts the hot on the exposed screw shell. White-to-white and black-to-black is a safety rule, not a cosmetic one.',
      },
      {
        title: 'Support the fixture properly',
        detail:
          'Hang the fixture from its crossbar, chain, or stem exactly as designed — the support hardware carries the weight, never the conductors. For heavier fixtures, have your helper hold it while you make connections, or use a support hook/chain link so you are not holding weight with one hand and splicing with the other. Tuck splices into the box without pinching insulation under the canopy.',
      },
      {
        title: 'Fit the canopy and trim',
        detail:
          'Raise the canopy flush to the ceiling and secure it evenly — snug, not cranked hard enough to crack plaster or bend the canopy. Install shades/globes and bulbs of the specified type and wattage. Exceeding the fixture wattage label cooks the wiring insulation in the box above it, which is exactly the failure that starts ceiling fires.',
      },
      {
        title: 'Restore power and test',
        detail:
          'Turn the breaker on and test from the switch several times. Check for flicker, buzz, delayed start, or a warm canopy after ten minutes. If it is a fan/light combo, test fan speeds and confirm no wobble at high speed; wobble means balance or support issues to fix now, not later.',
        warning:
          'Breaker trip on switch-on means power off and re-check for a pinched wire or short under the canopy. Do not keep resetting into a fault above your head.',
      },
    ],
    necRef:
      'NEC 2023: Article 410 (luminaires; 410.36 means of support, 410.42 grounding), 314.27 (outlet boxes — 50 lb fixture support, fan-rated boxes), 314.16 (box fill), Article 250 (grounding).',
    relatedDiagrams: ['ceiling-fan-light'],
    relatedTerms: [
      'junction-box',
      'box-fill',
      'hot',
      'neutral',
      'egc',
      'bonding',
      'live-dead-live',
    ],
    keywords:
      'ceiling light fixture luminaire chandelier canopy crossbar fan rated box hang mount',
    lastReviewed: REVIEWED,
  },
  {
    id: 'bend-90-conduit',
    title: 'Bend a 90° Stub-Up in EMT (Hand Bender)',
    summary:
      'The first bend every apprentice learns: a 90-degree stub-up in EMT with a hand bender. Master the take-up (deduct), the arrow mark, and foot pressure, and your stubs will land on the measurement instead of near it.',
    difficulty: 'apprentice',
    estMinutes: 20,
    tools: [
      'Hand bender sized for the conduit (bender head marked for the EMT size)',
      'Tape measure',
      'Marker or pencil',
      'Hacksaw or bandsaw for cutting EMT',
      'Reamer or file for deburring cut ends',
      'Level or torpedo level, and a square for checking the bend',
      'Work gloves (cut EMT edges are sharp)',
    ],
    materials: [
      'EMT conduit of the required size (1/2 inch and 3/4 inch are the common apprentice sizes)',
      'EMT fittings (connectors/couplings) listed for the conduit, if the stub connects to a box or run',
      'Conduit straps for support',
    ],
    safety: [
      'Bending is floor work: clear, flat surface, conduit pointed away from people, and nobody standing where the conduit will swing as it comes up.',
      'Cut EMT leaves a razor edge and an internal burr. Ream every cut end (NEC 358.28) — a burr will slice wire insulation during the pull and can cut your hand today.',
      'Use your foot and body weight on the bender pedal, not your back. Jerking a bender with your arms is how apprentices strain shoulders and kink conduit.',
      'If the conduit is being bent to join an existing energized run, treat the existing raceway and box as live until proven dead. This procedure assumes new, de-energized conduit.',
    ],
    steps: [
      {
        title: 'Know the three numbers: stub height, take-up, gain',
        detail:
          'Stub height is the finished measurement from the floor (or reference surface) to the end of the stub. Take-up — also called the deduct — is the amount the bender "uses up" making the bend: you mark the conduit at stub height minus take-up, and line that mark up with the arrow on the bender. Gain is how much shorter the developed (unbent) length is compared with measuring the two legs to the corner — the bend cuts the corner, so you need less conduit than the sum of the legs. Typical take-up examples: about 5 inches for 1/2-inch EMT, 6 inches for 3/4-inch, 8 inches for 1-inch on many common benders. Typical gain for 1/2-inch EMT is roughly 2-3/8 inches. These numbers vary by bender brand and shoe — read the chart cast or printed on your bender and verify with a test bend on scrap.',
        warning:
          'Memorizing the numbers for one brand and using them on another bender is how stubs come up short. The bender in your hand is the authority.',
      },
      {
        title: 'Measure and mark',
        detail:
          'Example: you need a 12-inch stub in 1/2-inch EMT, and your bender take-up is 5 inches. Measure from the end of the conduit that will be the top of the stub and mark at 12 − 5 = 7 inches. That mark is where the bender arrow goes. If the stub is part of a longer piece, also confirm you have enough conduit on the long side for the run plus gain — when in doubt, bend first and cut to final length after.',
      },
      {
        title: 'Set the bender on the conduit',
        detail:
          'Slide the bender head onto the conduit with the arrow mark aligned to your pencil mark, hook engaged, conduit resting on the floor. Keep the conduit and bender handle in the same vertical plane — if the handle starts off-plane, the bend will dogleg sideways.',
      },
      {
        title: 'Bend with foot pressure, in one smooth motion',
        detail:
          'Put one foot firmly on the bender pedal/step to hold the conduit down, grip the handle, and pull the handle up and over in a smooth, steady motion, walking your hands up the handle as it rises. Let your body weight do the work. Bend slightly past where you think 90 degrees is — conduit springs back a little when you release pressure.',
      },
      {
        title: 'Check for a true 90 and correct gently',
        detail:
          'Stand the stub on a flat floor with the long leg flat, or hold a square/level against both legs. If it is under-bent, put it back in the bender and add a touch. If over-bent, you can open it slightly by hand pressure over your knee or with the bender reversed — go easy, because working a bend back and forth kinks and weakens the conduit.',
      },
      {
        title: 'Verify the stub height',
        detail:
          'Measure from the floor to the top of the stub. If it is consistently long or short by the same amount on test bends, your take-up number for that bender is different from the book value — write the corrected number on tape on the bender handle. That is what experienced hands do.',
      },
      {
        title: 'Cut, ream, and fit',
        detail:
          'Cut the conduit to final length squarely, ream inside and outside edges smooth, and test-fit the connector or coupling. Total bends between pull points must not exceed 360 degrees (NEC 358.26), bend radius must not be less than the NEC Chapter 9, Table 2 minimum (358.24), and EMT must be secured within 3 feet of each box and supported at least every 10 feet (358.30).',
      },
    ],
    necRef:
      'NEC 2023: Article 358 (EMT) — 358.24 (bends, minimum radius per Chapter 9 Table 2), 358.26 (maximum 360° of bends between pull points), 358.28 (reaming cut ends), 358.30 (securing and supporting).',
    relatedTerms: ['conduit', 'emt', 'rough-in', 'junction-box'],
    keywords:
      'bend 90 stub up stub-up emt hand bender take up take-up deduct gain arrow mark conduit',
    lastReviewed: REVIEWED,
  },
  {
    id: 'bend-offset-conduit',
    title: 'Bend an Offset in EMT',
    summary:
      'Two equal bends that shift a conduit run sideways or up/down to clear an obstacle or line up with a box. The math is one multiplication: offset depth times a multiplier gives the distance between your two marks.',
    difficulty: 'apprentice',
    estMinutes: 25,
    tools: [
      'Hand bender sized for the conduit',
      'Tape measure',
      'Marker or pencil',
      'Level or torpedo level',
      'Hacksaw or bandsaw and reamer, if cutting to length',
      'Angle finder or the degree marks on the bender shoe (optional)',
    ],
    materials: [
      'EMT conduit of the required size',
      'EMT fittings and straps as needed for the run',
      'A scrap piece of the same conduit for a test offset (strongly recommended)',
    ],
    safety: [
      'Bend on a clear, flat floor with room for the conduit to swing; keep other people out of the arc of the handle and conduit.',
      'Ream every cut end smooth (NEC 358.28). Sharp EMT edges cut hands and, later, wire insulation.',
      'Use foot pressure and body weight, not a jerking arm pull. A kinked offset is scrap — bending it back and forth to fix it only weakens it further.',
      'This procedure assumes new, de-energized conduit. If you are modifying an existing raceway, prove it dead before opening any box it connects to.',
    ],
    steps: [
      {
        title: 'Measure the offset depth',
        detail:
          'Offset depth is how far the conduit must shift — for example, the distance from the wall surface to the centerline of a box knockout, or the height of the obstacle you must clear. Measure to the center of the conduit, not the edge, and add a little clearance over an obstacle so the conduit does not rub. Small offsets (under about 2 inches) are often bent at 10 or 22.5 degrees; larger offsets at 30 degrees. Steeper angles (45, 60) make pulling wire harder and are used when space is tight.',
      },
      {
        title: 'Pick your angle and find the multiplier',
        detail:
          'Distance between bend marks = offset depth × multiplier. Typical multipliers: 10° → 5.76 (often rounded to 6), 22.5° → 2.61, 30° → 2.0, 45° → 1.41, 60° → 1.15. Example: a 3-inch offset at 30° gives marks 3 × 2.0 = 6 inches apart. These come from trigonometry (1 ÷ sin of the angle), so they are the same for every bender — but the marks on your shoe and where the bend actually starts still vary, so verify with a test piece.',
      },
      {
        title: 'Account for shrink',
        detail:
          'An offset makes the conduit effectively shorter along the run — this is shrink, and it matters when the far end must land at an exact point. Typical shrink per inch of offset depth: 10° → about 1/16 inch, 22.5° → about 3/16 inch, 30° → about 1/4 inch, 45° → about 3/8 inch, 60° → about 1/2 inch. Example: a 3-inch offset at 30° shrinks the run by roughly 3 × 1/4 = 3/4 inch, so add that to your cut length or start your marks that much earlier. Verify these typical values against your bender chart or a test bend before cutting final lengths.',
      },
      {
        title: 'Mark both bends before bending anything',
        detail:
          'Decide where the offset must start, mark the first bend, then measure the mark-to-mark distance from step 2 and mark the second bend. Both marks get made while the conduit is still straight — measuring after the first bend is how offsets end up in the wrong place.',
      },
      {
        title: 'Make the first bend to your chosen angle',
        detail:
          'Align the first mark with the arrow (or the shoe mark your bender uses for offsets — check its chart), foot on the pedal, and pull smoothly to the target angle using the degree marks on the shoe. Consistency matters more than hitting the angle to the degree: both bends must match each other.',
      },
      {
        title: 'Flip and make the second bend the opposite way',
        detail:
          'Roll the conduit 180 degrees so the second bend goes the opposite direction, align the second mark, and bend to the same angle. Keep both bends in the same plane: sight down the conduit as you set up. If the second bend is rotated even slightly, you get a dogleg — an offset that also twists sideways — which will not sit flat against a wall or line up with a box.',
        warning:
          'A dogleg cannot be fully fixed by rebending without kinking. Check plane alignment before you pull, not after.',
      },
      {
        title: 'Check depth, flatness, and fit',
        detail:
          'Lay the offset on a flat floor: both straight sections should touch the floor (no dogleg) and the offset depth should measure what you needed. Hold it in place against the wall/box to confirm alignment before cutting final lengths or strapping. Remember the run limits: no more than 360 degrees of total bends between pull points (NEC 358.26) — an offset adds two bends to that count — and support EMT within 3 feet of boxes and every 10 feet (358.30).',
      },
      {
        title: 'Adjust and record your bender behavior',
        detail:
          'If the depth is consistently off, adjust the mark spacing slightly and note the correction for that bender. Every bender and every hand is a little different; a test offset on scrap at the start of a run of identical offsets saves a pile of scrap at the end.',
      },
    ],
    necRef:
      'NEC 2023: Article 358 (EMT) — 358.24 (bend radius), 358.26 (360° maximum between pull points), 358.28 (reaming), 358.30 (securing and supporting).',
    relatedTerms: ['conduit', 'emt', 'offset-bend', 'saddle-bend', 'rough-in'],
    keywords:
      'offset bend multiplier shrink dogleg emt conduit marks 22.5 30 degrees obstacle box alignment',
    lastReviewed: REVIEWED,
  },
  {
    id: 'strip-splice-pigtail',
    title: 'Strip, Splice, and Pigtail Wires',
    summary:
      'The most repeated hand skill in the trade: strip without nicking, splice so it stays tight for decades, and pigtail so devices can be serviced without breaking the circuit for everything downstream.',
    difficulty: 'apprentice',
    estMinutes: 20,
    tools: [
      'Wire stripper with sized holes for the wire gauge (or automatic stripper)',
      'Lineman pliers',
      'Needle-nose pliers',
      'Diagonal cutters',
      'Non-contact voltage tester and multimeter (to prove dead before splicing existing wiring)',
      'Utility knife',
    ],
    materials: [
      'Wire connectors (wire nuts) listed for the conductor sizes, count, and material — sized from the chart on the package, not by color alone',
      'Short lengths of matching wire for pigtails: black, white, and bare or green, same gauge as the circuit',
      'Electrical tape (optional; never a substitute for a proper connector)',
    ],
    safety: [
      'Splicing practice on scrap wire is dead work. Splicing in an existing box is not: turn the breaker off and verify dead with live-dead-live before touching conductors.',
      'A splice is a permanent connection that must carry full circuit current without heating. A loose splice inside a wall is a fire that gives no warning. If you would not trust it behind drywall for 30 years, redo it now while it is in your hand.',
      'Never splice copper to aluminum with a standard wire nut. That combination needs connectors listed for the purpose and, usually, a licensed electrician. If you find aluminum branch wiring, stop and escalate.',
      'All splices belong inside an accessible box (NEC 300.15). No buried splices, no splices floating in a wall cavity, no exceptions for "just this once."',
    ],
    steps: [
      {
        title: 'Prove dead (for existing wiring) and plan the splice',
        detail:
          'Breaker off, live-dead-live verification on every conductor. Then plan: which wires join, whether a pigtail is needed, and whether the box has room. Box fill matters — as a rough guide each 14 AWG conductor counts 2.0 cubic inches, 12 AWG counts 2.25, and 10 AWG counts 2.5, with allowances for devices, clamps, and grounds (NEC 314.16). A box stuffed past its fill volume pinches insulation and traps heat.',
      },
      {
        title: 'Strip to the connector instructions',
        detail:
          'Most wire-nut splices want roughly 5/8 inch of bare copper, but the package chart for your connector is the authority — strip length varies by connector size and wire combination. Use the correctly sized hole in your stripper: squeeze, pull straight off, and inspect. The copper should be bright and unnicked. A nick is a weak point that can snap later inside the splice, so if you nick it, cut it back and strip again.',
        warning:
          'Stripping with a knife or pliers teeth by feel is how conductors get ringed and nicked. Use the sized stripper hole every time until the skill is automatic — and keep using it after.',
      },
      {
        title: 'Line up the conductors evenly',
        detail:
          'Hold the stripped ends side by side with insulation ends aligned and copper tips even. If one wire sticks out past the others, it will either poke through the connector spring or leave the short wire barely captured. Even ends make an even splice.',
      },
      {
        title: 'The pre-twist question, honestly',
        detail:
          'Electricians argue about this, so here is the honest version. Most modern listed wire connectors are tested and instructed to be installed without pre-twisting: line the wires up, push the connector on, and twist until tight — the internal spring does the work. Many experienced electricians still pre-twist solid conductors with lineman pliers first, because it gives a mechanically solid joint they can inspect before the cap goes on, and it keeps wires from slipping out while the nut is spun. Both methods produce good splices when done fully. What fails is the half-done version of either: a lazy pre-twist with uneven ends, or a nut spun on loosely and never snugged. Follow the connector manufacturer instructions for the product in your hand — that is what its listing is based on (NEC 110.3(B)) — and if your journeyman wants pre-twists on their job, pre-twist.',
      },
      {
        title: 'If pre-twisting, do it properly',
        detail:
          'Grip the aligned copper ends with lineman pliers and twist clockwise until the conductors wrap tightly around each other for the full stripped length, then trim the tip square if it is ragged. The finished twist should look like a neat rope, not a loose braid, with no conductor standing proud of the others.',
      },
      {
        title: 'Choose the connector by the package chart',
        detail:
          'Wire nut colors are a rough convention, not a standard — the same color from two brands can cover different wire combinations. Read the combination chart on the package: it lists exactly which counts and gauges that connector is listed for. Too small a connector will not capture all the copper; too large will feel tight while barely gripping. Match the chart, every time.',
      },
      {
        title: 'Install the connector and tug-test',
        detail:
          'Push the connector over the copper ends and twist clockwise until it is firmly tight and the skirt of the connector covers all bare copper — no exposed copper should show below the connector. Then tug each individual wire with a firm pull. Any wire that moves or slips means the splice comes apart and gets redone. The tug test is not optional; it is the inspection.',
        warning:
          'Tape over a wire nut does not fix a bad splice and can hide one. If a splice needs tape to stay together, it needs to be remade instead.',
      },
      {
        title: 'Pigtail where it counts',
        detail:
          'A pigtail is a short wire spliced to the circuit conductors that lands on the device. Use pigtails so removing a receptacle or switch does not interrupt power or the ground path to everything downstream. Two cases are code requirements, not preferences: neutrals in a multiwire branch circuit must be pigtailed so removing a device cannot open the neutral (NEC 300.13(B)), and equipment grounds must be spliced so device removal does not break grounding continuity (NEC 250.148). Match pigtail gauge to the circuit: 14 AWG on a 15 A circuit, 12 AWG on a 20 A circuit.',
      },
      {
        title: 'Fold the splices into the box neatly',
        detail:
          'Fold conductors accordion-style with splices tucked to the back, grounds kept clear of hot terminals, and nothing pinched by the device or cover. Neat folding is not cosmetic — the next person to open the box (possibly you, in the dark, in five years) needs to identify and service every splice.',
      },
    ],
    necRef:
      'NEC 2023: 110.14(B) (splices), 110.3(B) (follow connector listing/instructions), 300.13(B) (neutral continuity in multiwire circuits), 300.15 (splices in boxes), 314.16 (box fill), 250.148 (grounding conductor continuity).',
    relatedDiagrams: ['receptacle-pigtail'],
    relatedTerms: [
      'splice',
      'pigtail',
      'wire-connector',
      'wire-stripper',
      'box-fill',
      'junction-box',
      'egc',
      'listed',
    ],
    keywords:
      'strip splice wire nut pigtail pre-twist tug test box fill connector chart nick',
    lastReviewed: REVIEWED,
  },
  {
    id: 'test-circuit-multimeter',
    title: 'Test a Circuit with a Multimeter',
    summary:
      'How to measure voltage and know what the numbers mean — built around live-dead-live, the method that proves your meter is telling the truth before you trust it with your hands.',
    difficulty: 'apprentice',
    estMinutes: 20,
    tools: [
      'Multimeter rated for the job: CAT II minimum for receptacle work, CAT III recommended for panel work, 600 V rated or higher',
      'Test leads in good condition — no cracked insulation, no exposed conductor, finger guards intact',
      'Non-contact voltage tester (screening tool only)',
      'A known live source for proving the meter (a working receptacle on another circuit, or a proving unit)',
    ],
    materials: [
      'Fresh meter batteries if the low-battery indicator is showing',
      'Replacement fused leads if yours are damaged — do not tape damaged leads back into service',
    ],
    safety: [
      'Live-dead-live is the core method, not a slogan: prove the meter on a known live source, test the circuit you believe is dead, then prove the meter on the live source again. A meter that cannot prove itself cannot prove a circuit dead.',
      'Check the CAT rating and voltage rating printed on the meter. CAT ratings describe how much transient energy the meter can survive in each location — higher number, closer to the service, more energy. A bargain meter with no CAT rating has no business in a panel.',
      'Never measure resistance (ohms/continuity) or current on an energized circuit. Ohms on a live circuit can destroy the meter and injure you; a meter left on the amps setting and placed across 120 V is a dead short through the meter.',
      'Inspect leads before every use, keep fingers behind the lead guards, remove jewelry, and when probing, touch one probe at a time with the other hand clear. If a reading makes no sense, assume the circuit is live and figure out why.',
      'A non-contact tester is a screening tool. It can miss voltage and it can alarm on induced ("phantom") voltage. It never replaces a meter reading before you touch conductors.',
    ],
    steps: [
      {
        title: 'Inspect and set up the meter',
        detail:
          'Check the case, dial, and leads for damage. Plug the black lead into COM and the red lead into the VΩ jack — not the amps jack. Set the dial to AC volts (V~), on a range above what you expect (or autoranging). If the low-battery symbol shows, change batteries first; a dying meter reads wrong in creative ways.',
        warning:
          'The single most common meter accident: leads left in the current jack from a previous measurement, then placed across a receptacle. The meter becomes the short circuit. Check lead placement every single time you pick the meter up.',
      },
      {
        title: 'Prove the meter on a known live source (first "live")',
        detail:
          'Measure a receptacle you know is live, or use a proving unit. On a standard North American receptacle you should read roughly 115–125 V hot-to-neutral. This proves the meter, leads, dial setting, and your technique all work right now.',
      },
      {
        title: 'Test the circuit in question (the "dead")',
        detail:
          'With the breaker off (for dead-testing) probe hot-to-neutral, hot-to-ground, and neutral-to-ground. All three should read near 0 V before you touch conductors. Testing only one pair can miss a miswired or backfed circuit — for example, a neutral that is actually hot.',
      },
      {
        title: 'Prove the meter again (second "live")',
        detail:
          'Go straight back to the known live source and confirm the meter still reads correctly. If it does not, every "dead" reading you just took is worthless and the circuit must be treated as live. This step is the one people skip, and it is the one that catches the meter that died mid-test.',
      },
      {
        title: 'Read a live receptacle correctly',
        detail:
          'On a healthy 120 V receptacle: hot-to-neutral ≈ 120 V, hot-to-ground ≈ 120 V, neutral-to-ground ≈ 0 V (a volt or two under load can be normal voltage drop on the neutral). The narrow slot is hot, the wide slot is neutral, and the U-shaped hole is ground. Keep probe tips controlled — slipping and bridging hot to neutral in the slots is a short circuit at arm length.',
      },
      {
        title: 'Interpret the abnormal readings',
        detail:
          'Hot-to-neutral 120 V but hot-to-ground 0 V suggests an open ground. Neutral-to-ground reading near 120 V suggests an open neutral with the load side pulled up through a connected load, or reversed polarity — investigate before touching. Readings like 40–80 V that collapse when a load is connected are usually phantom (induced) voltage on a floating conductor; a low-impedance meter setting, if yours has one, distinguishes phantom voltage from a real source. Any reading you cannot explain means stop and get help, not guess and touch.',
        warning:
          'Phantom voltage cuts both ways: do not dismiss a real 60 V from a miswired circuit as "probably phantom." Prove it with a low-impedance test or a known load, or treat it as live.',
      },
      {
        title: 'Use continuity only on dead circuits',
        detail:
          'Continuity and ohms are for de-energized work: ringing out travelers, checking a ground path, or testing a switch. Prove the circuit dead with live-dead-live first, then switch the dial. A continuity beep means a low-resistance path exists — it does not prove the path is the wire you think it is, so label as you go.',
      },
      {
        title: 'Finish like a professional',
        detail:
          'Return the dial to AC volts or OFF, coil leads without kinking them, and report readings in plain terms: "120 hot-to-neutral, 120 hot-to-ground, 0.4 neutral-to-ground" tells a journeyman exactly what you found. Vague reports ("it has power") force the next person to re-measure.',
      },
    ],
    necRef:
      'NEC 2023: 110.16 (arc-flash hazard marking) and Article 110 generally for safe installation; meter category ratings come from IEC 61010, and live-dead-live / electrically safe work condition practices come from NFPA 70E. The NEC governs the installation — 70E governs how you work on it.',
    relatedTerms: [
      'multimeter',
      'live-dead-live',
      'voltage',
      'continuity',
      'non-contact-tester',
      'hot',
      'neutral',
      'ppe',
    ],
    keywords:
      'multimeter meter test voltage live dead live cat rating hot neutral ground phantom continuity',
    lastReviewed: REVIEWED,
  },
  {
    id: 'label-panel-circuit',
    title: 'Label a Panel Circuit Directory',
    summary:
      'Turn a directory that says "lights / plugs / misc" into one that actually identifies every circuit — with a helper, a radio or phone, and a meter to verify. Future you, standing in the dark, says thanks.',
    difficulty: 'apprentice',
    estMinutes: 60,
    tools: [
      'Helper (second person) with a phone or two-way radio',
      'Plug-in lamp, radio, or receptacle tester to signal power loss',
      'Multimeter or non-contact tester for verification',
      'Plug-in circuit tracer (optional — transmitter and receiver wand)',
      'Flashlight or headlamp',
      'Notebook or phone for recording findings before writing the final directory',
    ],
    materials: [
      'Durable panel directory label or card that fits the panel door',
      'Fine-tip permanent marker or printed labels (pencil fades and smears)',
      'Painter tape and marker for temporary labels at receptacles and switches during mapping',
    ],
    safety: [
      'Labeling is done from outside the panel: you operate breaker handles with the cover on. Removing the deadfront to trace wires is panel work with panel hazards — if that becomes necessary, it follows the breaker-replacement safety rules and belongs to someone trained for it.',
      'Warn occupants before you start flipping breakers: computers, medical equipment, aquariums, sump pumps, and anything mid-cycle (washer, oven) need a heads-up or a planned pause. Never kill power to life-safety or medical loads to satisfy curiosity.',
      'One breaker at a time, and restore each breaker before moving to the next unless you are deliberately mapping a whole panel in a planned outage. Leaving circuits off "to see who complains" is not a method.',
      'If a breaker is warm, buzzing, will not reset, or trips during mapping, stop labeling that circuit and report it. A directory is not worth masking a fault.',
      'Turning one breaker off does not guarantee a box is dead — multiwire circuits and miswiring exist. Anyone opening a box afterward still verifies with a meter (live-dead-live), directory or no directory.',
    ],
    steps: [
      {
        title: 'Start with what the existing directory claims',
        detail:
          'Photograph the current directory before changing anything. Treat it as a set of hypotheses to test, not facts — directories are frequently wrong after remodels. Note breaker sizes and types as you go; a 20 A breaker labeled for a lighting circuit or a GFCI breaker protecting a bedroom is worth a question to a journeyman.',
      },
      {
        title: 'Set up the two-person method',
        detail:
          'One person stays at the panel, one walks the building with a lamp or plug-in tester and a phone/radio. Agree on clear language: the walker calls out the room and device ("kitchen, counter receptacle by the sink — ON"), the panel person switches one breaker and announces it ("breaker 12 OFF"), and the walker reports what died. Write it down immediately; memory across 30 breakers is fiction.',
      },
      {
        title: 'Map room by room, device by device',
        detail:
          'For each room, test every receptacle (both halves — split receptacles exist), every light and switch, and fixed loads like the furnace, water heater, and dishwasher. Kitchens and bathrooms often have several circuits in one room, and one circuit often serves parts of two rooms. Record specifics: "Kitchen counter receptacles, north wall" beats "kitchen plugs" every time.',
      },
      {
        title: 'Use a plug-in tracer as a helper, not an oracle',
        detail:
          'A plug-in tracer injects a signal at a receptacle and the wand picks it up at the breaker. It is fast, but the signal bleeds onto adjacent breakers and shared neutrals, so the strongest reading is a lead, not proof. Always confirm by switching the identified breaker off and verifying the receptacle actually dies.',
        warning:
          'Tracer-only labeling is how directories end up confidently wrong. The breaker-off verification is the step that makes the label true.',
      },
      {
        title: 'Verify each circuit with a meter or tester',
        detail:
          'For each mapped circuit, confirm at least one device loses power when its breaker opens and regains it when closed. For receptacles, a plug-in tester or meter reading about 120 V, then 0 V with the breaker off, is positive confirmation. If two breakers must both be off to kill a device, or a device stays live with its breaker off, flag it for a journeyman — that suggests a multiwire circuit, a shared neutral, or a miswire.',
      },
      {
        title: 'Identify spares and unknowns honestly',
        detail:
          'Breaker positions with no load found get labeled "Spare" only after you have genuinely checked the building; positions with no breaker get noted as such. A circuit you could not identify gets labeled as unknown with what you did check, not a guess dressed as fact. The NEC requires spare positions to be identified in the directory too.',
      },
      {
        title: 'Write the final directory to code',
        detail:
          'NEC 408.4(A) requires every circuit to be legibly identified as to its clear, evident, and specific purpose or use, in a directory on the face or inside the door of the panel. So: legible print, specific purpose ("2nd floor bedrooms — receptacles and lights," "Washer — laundry room," "Furnace"), one line per breaker position, spares identified. "Lights" and "Plugs" fail the "specific purpose" test and fail the next electrician.',
      },
      {
        title: 'Date it and keep it current',
        detail:
          'Write the date on the directory and your name or company if your shop does that. Tell the owner: any future electrical work that moves a circuit must update the directory the same day. A directory that was accurate in 2026 and wrong by 2028 is worse than none, because people trust it.',
      },
    ],
    necRef:
      'NEC 2023: 408.4 (circuit directory — legible, specific purpose, spares identified, located on the face or inside the door of the panelboard enclosure), 110.22 (identification of disconnecting means, where applicable).',
    relatedDiagrams: ['subpanel-feeder'],
    relatedTerms: [
      'panelboard',
      'branch-circuit',
      'breaker',
      'disconnect',
      'multimeter',
      'nec',
      'ahj',
    ],
    keywords:
      'panel directory label circuit map breaker identify tracer two person radio 408.4 schedule',
    lastReviewed: REVIEWED,
  },
];
