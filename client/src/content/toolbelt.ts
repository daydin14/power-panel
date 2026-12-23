import type { ChecklistTemplate, Loadout } from '../lib/types';

/**
 * Toolbelt content: field checklists and truck/bag loadouts.
 *
 * Plain English, apprentice-level. NEC references in notes are pointers,
 * not a substitute for the adopted code edition — always check local
 * amendments and your foreman's call before inspection day.
 */

export const CHECKLISTS: ChecklistTemplate[] = [
  {
    id: 'rough-in-inspection',
    title: 'Rough-In Inspection Walk',
    jobType: 'Rough-in',
    summary:
      'Walk the job before the inspector does. Boxes, cable runs, protection, and grounds — fix it now while the walls are still open.',
    items: [
      {
        id: 'plans-and-permit-on-site',
        label: 'Plans, permit, and inspection card are on site and match the work',
        note: 'If the layout changed in the field, flag it for your foreman before the inspector finds it.',
      },
      {
        id: 'box-locations-match-plan',
        label: 'Every box is where the plan says it should be — count receptacles, switches, and lights room by room',
      },
      {
        id: 'receptacle-spacing',
        label: 'Wall receptacles are spaced so no point along the wall is too far from one',
        note: 'The familiar 6 ft / 12 ft rule lives in NEC 210.52(A). Kitchen counters have their own spacing rules in 210.52(C) — check local amendments.',
      },
      {
        id: 'box-fill',
        label: 'No box is overfilled — conductor count fits the box volume stamped inside',
        note: 'Box fill is NEC 314.16. Count hots, neutrals, grounds, clamps, and devices; when in doubt, use a deeper box.',
      },
      {
        id: 'box-setback',
        label: 'Boxes sit flush with the finished wall surface (or within the allowed setback)',
        note: 'NEC 314.20: in combustible walls a box can sit back at most 1/4 in.; in noncombustible finishes it must be flush.',
      },
      {
        id: 'cable-support',
        label: 'NM cable is stapled within 12 in. of each box and supported at least every 4-1/2 ft',
        note: 'NEC 334.30. Staples should be snug, not crushing the jacket.',
      },
      {
        id: 'cable-protection-nail-plates',
        label: 'Cables through studs/joists are set back from the edge or protected with nail plates',
        note: 'NEC 300.4: keep cable at least 1-1/4 in. from the nearest edge of the wood, or add a steel nail plate.',
      },
      {
        id: 'bored-hole-placement',
        label: 'Holes are bored in the middle of studs/joists, not hacked into edges',
        note: 'Bad notches weaken framing and fail inspections for other trades too. Ask before cutting structural members.',
      },
      {
        id: 'cable-jacket-in-box',
        label: 'Cable jacket enters each box a short distance and is clamped or secured',
        note: 'About 1/4 in. of jacket inside the box is the usual target. No jacket, no strain relief — no pass.',
      },
      {
        id: 'free-conductor-length',
        label: 'At least 6 in. of free conductor in every box, extending past the opening',
        note: 'NEC 300.14. Short wires make trim-out miserable and splices unreliable.',
      },
      {
        id: 'grounds-spliced-and-bonded',
        label: 'Grounds are spliced together in every box, with a pigtail ready for the device and metal box bonded',
        note: 'Grounding connections in boxes: NEC 250.148. A metal box must be bonded, not just touched by the ground wire.',
      },
      {
        id: 'neutral-pigtails',
        label: 'Neutrals are pigtailed where the circuit continues on — removing a device will not open the neutral',
        note: 'NEC 300.13(B) is the reason for neutral pigtails on multiwire and continuing circuits.',
      },
      {
        id: 'neutral-at-switches',
        label: 'A neutral is present in switch boxes (or an allowed exception applies)',
        note: 'NEC 404.2(C) generally requires a neutral at switch locations for future smart switches — check the adopted edition and local amendments.',
      },
      {
        id: 'gfci-afci-plan',
        label: 'GFCI and AFCI protection is planned for every location that needs it',
        note: 'GFCI locations: NEC 210.8 (bathrooms, kitchens, garages, outdoors, laundry, and more). AFCI: NEC 210.12. Requirements grow each code cycle — check local amendments.',
      },
      {
        id: 'dedicated-circuits',
        label: 'Dedicated circuits are run where required (kitchen small-appliance, laundry, bathroom, HVAC, etc.)',
        note: 'See NEC 210.11(C) and the appliance nameplates. Do not borrow a dedicated circuit for general receptacles.',
      },
      {
        id: 'ceiling-boxes-rated',
        label: 'Ceiling boxes are rated for the fixture or fan they will hold, and fan boxes are marked as such',
        note: 'Ceiling outlet boxes: NEC 314.27. A fan on a plain light box is a classic callback — and a hazard.',
      },
      {
        id: 'smoke-co-boxes',
        label: 'Smoke/CO alarm boxes are in place, interconnected as required, with power roughed in',
        note: 'Alarm locations come from the building/fire code and local rules, not just the NEC — confirm placement with your foreman.',
      },
      {
        id: 'no-damaged-cable',
        label: 'No nicked jackets, crushed cable, or exposed copper anywhere on the run',
        note: 'Tape is not a repair for damaged cable in a wall. Replace the run or ask your foreman how they want it handled.',
      },
    ],
  },
  {
    id: 'trim-out',
    title: 'Trim-Out Checklist',
    jobType: 'Trim-out',
    summary:
      'Devices, plates, fixtures, and testing. The goal: everything works, everything is straight, and the panel directory tells the truth.',
    items: [
      {
        id: 'power-off-verified',
        label: 'Circuit is off and verified dead before hands go in the box',
        note: 'Test your tester on a known live source, test the circuit, then test the tester again (live-dead-live).',
      },
      {
        id: 'box-cleaned-out',
        label: 'Boxes are cleaned of drywall mud, paint, and debris; wires are undamaged',
      },
      {
        id: 'grounds-connected-first',
        label: 'Ground pigtail is connected to the device ground screw (and metal box) on every device',
        note: 'Do not rely on the mounting screws alone unless the device and box are listed for self-grounding.',
      },
      {
        id: 'correct-terminals',
        label: 'Hot lands on the brass screw, neutral on the silver screw, ground on green — every time',
        note: 'Reversed polarity passes a casual glance and fails a plug tester. Check as you go.',
      },
      {
        id: 'backstab-vs-screw',
        label: 'Connections are made the way your shop wants them (screw terminals or listed lever connectors, not loose backstabs)',
        note: 'If you use backwire clamps, confirm the device is listed for the wire size and torque the screw down.',
      },
      {
        id: 'torque-terminations',
        label: 'Terminations are tightened to spec — snug is not a torque value',
        note: 'NEC 110.14(D) requires tightening to the manufacturer\'s torque where specified. This matters most on panel lugs and larger conductors.',
      },
      {
        id: 'gfci-afci-devices',
        label: 'GFCI/AFCI devices are installed where required, line/load landed correctly, and test buttons work',
        note: 'GFCI: NEC 210.8. AFCI: NEC 210.12. A GFCI wired load-side backwards may pass power with no protection — always test.',
      },
      {
        id: 'tamper-resistant',
        label: 'Receptacles are tamper-resistant where required (most dwelling locations)',
        note: 'NEC 406.12. Look for the "TR" marking on the face.',
      },
      {
        id: 'weather-resistant-covers',
        label: 'Outdoor and damp-location receptacles have weather-resistant devices and in-use covers',
        note: 'A flat flip cover is not an in-use ("bubble") cover. Check what your jurisdiction requires — local amendments vary.',
      },
      {
        id: 'devices-straight-and-flush',
        label: 'Devices are straight, ears sit flat, and plates cover the box opening with no gaps',
        note: 'Use box extenders or spacers for recessed boxes instead of cranking the device screws until something bends.',
      },
      {
        id: 'switch-legs-identified',
        label: 'Switches control the right lights, 3-ways/4-ways work from every location, dimmers are rated for the load',
        note: 'LED loads need LED-rated dimmers. Flicker at trim-out becomes a callback later.',
      },
      {
        id: 'fixtures-supported',
        label: 'Fixtures and fans are supported by the box or structure — not hanging by their wires',
        note: 'Heavy fixtures and fans need boxes/support listed for the weight. See NEC 314.27.',
      },
      {
        id: 'bulbs-and-covers',
        label: 'Bulbs installed (correct type/wattage), fixture glass and covers on, no missing plate screws',
      },
      {
        id: 'every-receptacle-tested',
        label: 'Every receptacle is plug-tested for power, polarity, and ground; every switch and light is operated',
        note: 'Test downstream receptacles on GFCI-protected circuits too, and press the GFCI test/reset.',
      },
      {
        id: 'panel-directory-updated',
        label: 'Panel directory is filled in accurately for every circuit you touched',
        note: 'NEC 408.4: every circuit must be legibly identified as to its purpose. "Lights" is not an identification.',
      },
      {
        id: 'work-area-clean',
        label: 'Wire scraps, packaging, and drywall dust are cleaned up; customer property left as found',
        note: 'Neat work is part of the code too — NEC 110.12 calls for a neat and workmanlike manner.',
      },
    ],
  },
  {
    id: 'service-call',
    title: 'Service Call Checklist',
    jobType: 'Service call',
    summary:
      'Arrive, listen, diagnose in order, fix the cause — not just the symptom — and leave the customer knowing what you did.',
    items: [
      {
        id: 'listen-first',
        label: 'Let the customer describe the problem in their own words before touching anything',
        note: 'Ask: when did it start, what changed, what was running, any trips, smells, sounds, or recent work?',
      },
      {
        id: 'scope-and-price-talk',
        label: 'Explain the diagnostic process and get approval before going beyond it',
        note: 'No surprises on the invoice. If the scope grows, stop and talk before you spend their money.',
      },
      {
        id: 'safety-scan',
        label: 'Quick safety scan: burning smells, scorch marks, buzzing, warm plates, water near electrical',
        note: 'Any of those moves the job from "troubleshoot" to "make it safe first." De-energize and escalate as needed.',
      },
      {
        id: 'check-the-obvious',
        label: 'Check the obvious first: tripped breaker, tripped GFCI, dead bulb, unplugged load, wall switch',
        note: 'Half of "no power" calls end at a GFCI in another room. Reset and test before opening boxes.',
      },
      {
        id: 'verify-at-panel',
        label: 'Verify voltage at the panel for the affected circuit before chasing it through the house',
        note: 'Panel work means PPE and a plan — see the panel-work loadout. If you are not qualified for it, stop and call it in.',
      },
      {
        id: 'divide-and-conquer',
        label: 'Split the circuit in half: test at a midpoint device to learn which direction the fault is',
        note: 'Work methodically and note each reading. Random box-opening wastes time and breaks things.',
      },
      {
        id: 'test-before-touch',
        label: 'Test for voltage before touching conductors, every box, every time',
        note: 'Live-dead-live with your tester. Assume the last person wired something creatively.',
      },
      {
        id: 'look-for-cause',
        label: 'Find why it failed — loose termination, backstab, overload, damaged cable, failed device',
        note: 'Replacing a dead receptacle without fixing the loose neutral that cooked it just schedules the next call.',
      },
      {
        id: 'check-neighbors',
        label: 'Inspect the neighboring devices on the same circuit for heat damage or loose connections',
        note: 'A failed connection often has siblings. Especially check backstabbed devices and shared neutrals.',
      },
      {
        id: 'correct-replacement-parts',
        label: 'Replacement devices/breakers match the rating, type, and listing required',
        note: 'Breakers must be listed for the panel they go in. "It fits" is not the same as listed.',
      },
      {
        id: 'torque-and-tug',
        label: 'New terminations are torqued to spec and tug-tested',
        note: 'NEC 110.14(D): follow the manufacturer\'s torque where specified.',
      },
      {
        id: 'test-under-load',
        label: 'Restore power and test under real load — run what the customer runs',
        note: 'Voltage that looks fine with no load can collapse through a bad connection once current flows.',
      },
      {
        id: 'gfci-afci-retest',
        label: 'GFCI/AFCI protection on the circuit is tested after the repair',
        note: 'Use the device test button, not just a plug tester, to prove it trips.',
      },
      {
        id: 'explain-and-document',
        label: 'Show the customer what failed, what you changed, and anything to watch for',
        note: 'Photos of the failed part and clear invoice notes prevent "you were just here" disputes.',
      },
      {
        id: 'directory-and-cleanup',
        label: 'Update the panel directory if circuits changed, and clean up before leaving',
        note: 'NEC 408.4 directory accuracy counts on service work too.',
      },
    ],
  },
  {
    id: 'panel-labeling',
    title: 'Panel Labeling Checklist',
    jobType: 'Panel work',
    summary:
      'A directory someone can trust at 2 a.m. with a flashlight. Identify every circuit by testing, not by guessing from the old labels.',
    items: [
      {
        id: 'ppe-and-plan',
        label: 'PPE on and plan made before the panel cover comes off',
        note: 'Arc-flash and shock risk are real even in a house panel. De-energize where you can; if you cannot, that is qualified-person work — know your limits.',
      },
      {
        id: 'photo-before',
        label: 'Photo of the existing directory and panel interior before changing anything',
        note: 'Your "before" photo is the backup when a label turns out to be wrong.',
      },
      {
        id: 'helper-and-communication',
        label: 'A helper with a phone/radio is stationed to report what goes dead, room by room',
        note: 'Solo labeling with a circuit tracer works too — but verify the tracer against a known circuit first.',
      },
      {
        id: 'one-breaker-at-a-time',
        label: 'Turn off one breaker at a time and map everything it feeds before moving on',
        note: 'Check receptacles, lights, and hardwired loads. Note anything that stays live that should not.',
      },
      {
        id: 'check-240v-and-multiwire',
        label: 'Double-pole and multiwire circuits are identified and labeled as such',
        note: 'A shared neutral means two breakers affect one circuit. Label both positions so the next person knows.',
      },
      {
        id: 'specific-descriptions',
        label: 'Every label is specific: room + what it feeds (e.g., "Kitchen counter receptacles, north wall")',
        note: 'NEC 408.4 requires each circuit to be legibly identified as to purpose. "Plugs" and "Lights" fail that test.',
      },
      {
        id: 'no-duplicate-numbers',
        label: 'Breaker numbers match the panel\'s stamped numbering — no duplicates, no skipped positions',
        note: 'Count from the panel\'s own numbers, not from your labels. Tandem/twin breakers get both designations.',
      },
      {
        id: 'spares-marked',
        label: 'Unused breaker positions are marked "Spare" (and empty slots have blank covers)',
        note: 'Open slots in a panel cover are a shock hazard and an inspection fail. Fit listed blank fillers.',
      },
      {
        id: 'gfci-afci-noted',
        label: 'GFCI/AFCI breakers are noted, and downstream protected locations are written down',
        note: 'Knowing the bathroom receptacle is protected from the garage GFCI saves a future service call.',
      },
      {
        id: 'special-loads-flagged',
        label: 'Life-safety and special loads are flagged: alarms, medical equipment, sump pump, freezer, well pump',
        note: 'These are the circuits nobody should casually switch off. Make that obvious on the directory.',
      },
      {
        id: 'legible-permanent-labels',
        label: 'Labels are printed or written legibly in permanent ink — no pencil, no fading marker scribbles',
        note: 'NEC 408.4 says legible. If you cannot read it in bad light, redo it.',
      },
      {
        id: 'directory-in-door',
        label: 'Finished directory is mounted inside the panel door where it belongs',
        note: 'A directory in a kitchen drawer does nobody any good. Keep a photo of the final version on file.',
      },
      {
        id: 'verify-final',
        label: 'Spot-check a few finished labels by switching breakers and confirming the right loads die',
        note: 'Verify at least the kitchen, bathrooms, and any circuit you were unsure about.',
      },
      {
        id: 'cover-reinstalled',
        label: 'Panel cover reinstalled with all screws, no pinched wires, directory readable with the door open',
        note: 'Use the correct panel screws — sharp drywall screws inside a panel can pierce conductors.',
      },
    ],
  },
];

export const LOADOUTS: Loadout[] = [
  {
    id: 'service-call-loadout',
    title: 'Service Call Bag',
    jobType: 'Service call',
    summary:
      'One bag that handles most "no power / keeps tripping / dead outlet" calls without a trip back to the truck.',
    tools: [
      'Non-contact voltage tester',
      'Multimeter (CAT-rated for the work)',
      'Plug-in receptacle tester with GFCI test button',
      'Insulated screwdrivers (flat, Phillips, square/Robertson)',
      'Linesman pliers',
      'Needle-nose pliers',
      'Diagonal cutters',
      'Wire strippers (solid + stranded)',
      'Utility knife',
      'Flashlight or headlamp',
      'Circuit tracer / breaker finder',
      'Torque screwdriver',
      'Tape measure and pencil',
      'Small level',
    ],
    materials: [
      '15A and 20A receptacles (tamper-resistant)',
      'Single-pole and 3-way switches',
      'GFCI receptacle (15A and 20A)',
      'AFCI/GFCI combo device or breaker as your shop stocks',
      'Wire connectors (assorted sizes)',
      'Lever connectors (2-, 3-, and 5-port)',
      'Electrical tape and wire labels',
      'Blank cover plates and device plates',
      'Pigtails / ground screws / device screws',
      'Short lengths of 12 AWG and 14 AWG THHN or NM cable',
      'Batteries for smoke/CO alarms',
    ],
    notes: [
      'PPE rides on top of the bag: safety glasses and gloves at minimum; add arc-rated gear if the call involves panel work.',
      'Test your tester on a known live source before and after every "dead" reading (live-dead-live).',
      'Restock the bag at the end of the day — a service bag missing a GFCI is just a heavy toolbox.',
    ],
  },
  {
    id: 'rough-in-loadout',
    title: 'Rough-In Kit',
    jobType: 'Rough-in',
    summary:
      'Boxes, cable, and fasteners for framing-stage work, plus the layout tools that keep devices at consistent heights.',
    tools: [
      'Hammer',
      'Tape measure (25 ft)',
      'Speed square and framing square',
      'Chalk line and marker',
      'Drill/driver with auger and spade bits',
      'Right-angle drill for tight stud bays',
      'Linesman pliers and diagonal cutters',
      'Wire strippers',
      'Utility knife',
      'Stud finder',
      'Laser level or 4 ft level',
      'Fish tape or glow rods',
      'Non-contact voltage tester',
      'Step ladder',
    ],
    materials: [
      'Single- and multi-gang nail-on boxes (deep where fill demands)',
      'Ceiling boxes, including fan-rated boxes',
      'NM cable in the sizes the job calls for (14/2, 12/2, 12/3, etc.)',
      'Cable staples sized for the cable',
      'Nail plates (protection plates)',
      'Bushings/grommets for metal framing',
      'Ground screws and ground pigtails',
      'Wire connectors (assorted)',
      'Box extenders and mud rings where needed',
      'Smoke/CO alarm boxes',
      'Low-voltage brackets if your crew runs them',
    ],
    notes: [
      'Safety glasses and gloves for drilling overhead; watch for nails and screws when pulling cable through bored holes.',
      'Mark box heights on a story pole so every receptacle and switch in the house matches.',
      'Keep cable off the floor and out of walkways — damaged jackets found at inspection mean re-pulls.',
    ],
  },
  {
    id: 'trim-out-loadout',
    title: 'Trim-Out Kit',
    jobType: 'Trim-out',
    summary:
      'Devices, plates, and testers for finish work. Clean hands, sharp eyes — this is the part the customer sees.',
    tools: [
      'Insulated screwdrivers (flat, Phillips, square/Robertson)',
      'Wire strippers and diagonal cutters',
      'Needle-nose pliers',
      'Utility knife',
      'Non-contact voltage tester',
      'Plug-in receptacle tester with GFCI test button',
      'Multimeter',
      'Torque screwdriver',
      'Small level (for straightening devices)',
      'Headlamp or work light',
      'Drywall saw (for the occasional box adjustment)',
      'Tape measure and pencil',
    ],
    materials: [
      'Receptacles and switches per the device schedule (color/style confirmed)',
      'GFCI and AFCI devices where required',
      'Dimmers rated for the actual loads (LED-rated where needed)',
      'Wall plates in matching color and gang sizes',
      'Wire connectors and lever connectors',
      'Ground pigtails, device screws, and plate screws',
      'Box spacers/extenders for recessed boxes',
      'Bulbs for every fixture type on the job',
      'Weather-resistant devices and in-use covers for exterior locations',
      'Electrical tape and wire labels',
    ],
    notes: [
      'Verify the circuit is dead before wiring each device — trim-out is when "someone turned it back on" happens. Lock/tag where your shop requires it.',
      'Confirm device color and style with the schedule before opening every box; mixed whites are a callback.',
      'Plug-test every receptacle and operate every switch before you call the room done.',
    ],
  },
  {
    id: 'panel-work-loadout',
    title: 'Panel Work Kit',
    jobType: 'Panel work',
    summary:
      'For panel labeling, breaker swaps, and terminations. The most dangerous work on this list — gear up accordingly.',
    tools: [
      'Multimeter (CAT III/IV rated, with fused leads)',
      'Clamp meter',
      'Non-contact voltage tester',
      'Insulated screwdrivers and nut drivers',
      'Torque wrench and torque screwdriver (with manufacturer specs)',
      'Linesman pliers and cable cutters',
      'Wire strippers (including large-gauge)',
      'Hex/Allen keys for lugs',
      'Flashlight or headlamp',
      'Label maker and permanent marker',
      'Circuit tracer / breaker finder',
      'Insulated gloves with leather protectors',
      'Arc-rated face shield and clothing as required',
      'Safety glasses',
    ],
    materials: [
      'Breakers listed for the specific panel (correct brand/type and ratings)',
      'Blank filler plates for open breaker slots',
      'Panel directory labels/cards',
      'Wire labels and phase tape (identify conductors)',
      'Lugs and terminal kits rated for the conductor material/size',
      'Anti-oxidant compound for aluminum terminations where required',
      'Ground/bonding screws and bonding jumpers',
      'Cable connectors/clamps for panel entries',
      'Short lengths of THHN for pigtails and corrections',
    ],
    notes: [
      'Arc-flash and shock PPE first: safety glasses, insulated gloves, and arc-rated protection matched to the task — a house panel can still deliver a serious arc flash.',
      'De-energize whenever possible: open the main or pull the meter only through the utility\'s approved process, lock/tag it, and verify dead (live-dead-live) before touching conductors. Service conductors ahead of the main stay live even with the main off.',
      'If the work is beyond your qualification — damaged bus, overheated lugs, unknown feeders — stop, make it safe, and escalate to a licensed electrician.',
      'Torque every lug and breaker termination to the manufacturer\'s spec (NEC 110.14(D)) and mark/label the directory before the cover goes back on (NEC 408.4).',
    ],
  },
];
