import type { GlossaryTerm } from '../lib/types';

/**
 * Spark Notes glossary. Plain-English definitions in our own words;
 * NEC article numbers are references for further reading, not code text.
 */
export const GLOSSARY_CATEGORIES = [
  'Fundamentals',
  'Conductors & Cable',
  'Boxes & Raceways',
  'Panels & Protection',
  'Grounding & Bonding',
  'Devices & Lighting',
  'Motors & Equipment',
  'Code & Safety',
  'Tools & Meters',
  'Systems',
] as const;

type Row = [
  id: string,
  term: string,
  category: (typeof GLOSSARY_CATEGORIES)[number],
  definition: string,
  extra?: { aka?: string[]; related?: string[]; necRef?: string },
];

const ROWS: Row[] = [
  // Fundamentals
  ['voltage', 'Voltage (V)', 'Fundamentals', 'The electrical "pressure" that pushes current through a circuit, measured in volts. Think water pressure in a pipe.', { aka: ['potential', 'EMF'], related: ['current', 'resistance', 'ohms-law'] }],
  ['current', 'Current (I)', 'Fundamentals', 'The flow of electricity through a conductor, measured in amps. Think gallons per minute in a pipe.', { aka: ['amps', 'amperage'], related: ['voltage', 'resistance'] }],
  ['resistance', 'Resistance (R)', 'Fundamentals', 'How much a material fights the flow of current, measured in ohms (Ω). Longer, thinner wire = more resistance.', { related: ['ohms-law', 'voltage-drop'] }],
  ['ohms-law', "Ohm's Law", 'Fundamentals', 'The core relationship of electricity: V = I × R. If you know any two of volts, amps, and ohms, you can find the third.', { related: ['voltage', 'current', 'power'] }],
  ['power', 'Power (Watts)', 'Fundamentals', 'How fast electricity does work, measured in watts: P = V × I. A 120 V heater drawing 10 A uses 1,200 watts.', { aka: ['wattage'], related: ['ohms-law', 'kilowatt-hour'] }],
  ['kilowatt-hour', 'Kilowatt-Hour (kWh)', 'Fundamentals', 'What the utility bills you for: 1,000 watts running for one hour. A 100 W bulb on for 10 hours = 1 kWh.', { related: ['power'] }],
  ['ac', 'Alternating Current (AC)', 'Fundamentals', 'Current that reverses direction many times per second — 60 times per second (60 Hz) in North America. This is what comes out of your walls.', { related: ['dc', 'frequency', 'phase'] }],
  ['dc', 'Direct Current (DC)', 'Fundamentals', 'Current that flows in one direction only, like from a battery or solar panel.', { related: ['ac'] }],
  ['frequency', 'Frequency (Hz)', 'Fundamentals', 'How many full AC cycles happen per second. US power is 60 Hz; much of the world uses 50 Hz.', { aka: ['hertz'], related: ['ac'] }],
  ['phase', 'Phase', 'Fundamentals', 'One of the separate AC waveforms in a system. Homes usually get single-phase (120/240 V); commercial buildings often get three-phase.', { related: ['single-phase', 'three-phase'] }],
  ['single-phase', 'Single-Phase', 'Fundamentals', 'The residential standard: two hot legs 240 V apart, each 120 V to neutral. Runs lights, outlets, and 240 V appliances like dryers.', { aka: ['120/240V', 'split-phase'], related: ['three-phase', 'neutral'] }],
  ['three-phase', 'Three-Phase', 'Fundamentals', 'Three hot legs, each offset by 120°. More efficient for motors and big loads; common in commercial/industrial work (208Y/120 V, 480Y/277 V).', { related: ['phase', 'wye', 'delta'] }],
  ['wye', 'Wye (Y)', 'Fundamentals', 'A three-phase connection shaped like a Y, with a neutral point in the middle. Gives two voltages, like 480Y/277 V.', { related: ['delta', 'three-phase'] }],
  ['delta', 'Delta (Δ)', 'Fundamentals', 'A three-phase connection shaped like a triangle, usually with no neutral. Common for motor loads.', { related: ['wye', 'three-phase'] }],
  ['series', 'Series Circuit', 'Fundamentals', 'Components wired end-to-end in one path. Current is the same everywhere; if one opens, everything stops — like old Christmas lights.', { related: ['parallel'] }],
  ['parallel', 'Parallel Circuit', 'Fundamentals', 'Components wired across the same two points, each with its own path. Voltage is the same on each; one can fail and the rest keep working. House wiring is parallel.', { related: ['series'] }],
  ['short-circuit', 'Short Circuit', 'Fundamentals', 'An unintended low-resistance path between hot and neutral/ground. Current spikes huge and the breaker should trip instantly.', { aka: ['short'], related: ['ground-fault', 'overcurrent'] }],
  ['open-circuit', 'Open Circuit', 'Fundamentals', 'A break in the path so current cannot flow — a cut wire, loose connection, or switched-off switch.', { aka: ['open'], related: ['continuity'] }],
  ['voltage-drop', 'Voltage Drop', 'Fundamentals', 'Voltage lost as heat pushing current through wire resistance. Long runs drop more; upsizing wire reduces it. Guidance: ≤3% per run, ≤5% total.', { related: ['resistance'], necRef: 'NEC 210.19(A) Info. Note' }],
  ['impedance', 'Impedance (Z)', 'Fundamentals', 'Total opposition to AC current: resistance plus reactance from coils/capacitors. Measured in ohms, like resistance.', { related: ['resistance', 'power-factor'] }],
  ['power-factor', 'Power Factor', 'Fundamentals', 'How effectively current is turned into useful work. Motors drag it down; utilities may charge commercial customers for a poor one.', { related: ['impedance'] }],
  ['load', 'Load', 'Fundamentals', 'Anything that uses electricity — a light, motor, heater. Also the amount of current/power being drawn.', { related: ['continuous-load'] }],
  ['continuous-load', 'Continuous Load', 'Fundamentals', 'A load expected to run 3 hours or more (like lighting). Conductors and breakers for it are sized at 125% of the load.', { related: ['load'], necRef: 'NEC Art. 100, 210.20(A)' }],

  // Conductors & Cable
  ['conductor', 'Conductor', 'Conductors & Cable', 'Any material that carries current — in practice, the copper or aluminum wire itself.', { related: ['insulation', 'awg'] }],
  ['insulation', 'Insulation', 'Conductors & Cable', 'The plastic/rubber coating on a wire that keeps current where it belongs. Its type (THHN, XHHW…) sets temperature and wet-location ratings.', { related: ['thhn', 'conductor'] }],
  ['awg', 'AWG (American Wire Gauge)', 'Conductors & Cable', 'The wire-size system. Smaller number = thicker wire: 14 AWG is thin, 4/0 ("four aught") is fat. Bigger than 4/0 is measured in kcmil.', { aka: ['gauge', 'aught'], related: ['kcmil', 'ampacity'] }],
  ['kcmil', 'kcmil', 'Conductors & Cable', 'Thousand circular mils — how big conductors (250 and up) are sized, by cross-sectional area.', { aka: ['MCM'], related: ['awg'] }],
  ['ampacity', 'Ampacity', 'Conductors & Cable', 'How much current a conductor can carry continuously without overheating its insulation. Depends on size, material, temperature rating, and conditions.', { related: ['awg'], necRef: 'NEC Table 310.16' }],
  ['thhn', 'THHN / THWN-2', 'Conductors & Cable', 'The most common building wire: thermoplastic insulation, 90 °C rated, THWN-2 version also rated for wet locations. Pulled through conduit.', { related: ['insulation', 'romex'] }],
  ['romex', 'NM Cable (Romex®)', 'Conductors & Cable', 'Nonmetallic-sheathed cable: insulated wires plus a bare ground inside a plastic jacket. The standard house-wiring cable; Romex is a brand name used generically.', { aka: ['NM-B', 'Romex'], related: ['mc-cable'], necRef: 'NEC Art. 334' }],
  ['mc-cable', 'MC Cable', 'Conductors & Cable', 'Metal-clad cable: wires inside a flexible aluminum/steel armor. Common in commercial work where NM is not allowed.', { related: ['romex', 'bx'], necRef: 'NEC Art. 330' }],
  ['bx', 'BX / AC Cable', 'Conductors & Cable', 'Armored cable, the older cousin of MC. The armor itself (with a bonding strip) serves as the ground path.', { aka: ['armored cable'], related: ['mc-cable'] }],
  ['uf-cable', 'UF Cable', 'Conductors & Cable', 'Underground feeder cable: like NM but the jacket is molded around the wires and rated for direct burial and wet locations.', { related: ['romex'], necRef: 'NEC Art. 340' }],
  ['service-entrance-cable', 'Service-Entrance Cable (SE/SER)', 'Conductors & Cable', 'Heavy cable bringing power from the meter to the panel, or feeding a subpanel. SER has a separate ground; SE uses a concentric neutral.', { aka: ['SE cable', 'SER'], related: ['service'] }],
  ['neutral', 'Neutral (Grounded Conductor)', 'Conductors & Cable', 'The white/gray wire that carries return current back to the source. It is bonded to ground only at the service — never downstream.', { aka: ['grounded conductor'], related: ['hot', 'grounding', 'bonding'] }],
  ['hot', 'Hot (Ungrounded Conductor)', 'Conductors & Cable', 'The wire carrying voltage from the source: black, red, blue (120/208 V systems) or brown, orange, yellow (480 V). The one that bites.', { aka: ['line', 'ungrounded'], related: ['neutral', 'traveler'] }],
  ['traveler', 'Traveler', 'Conductors & Cable', 'One of the two wires between 3-way/4-way switches that carry the switched hot back and forth so either switch can control the light.', { related: ['three-way-switch'] }],
  ['pigtail', 'Pigtail', 'Conductors & Cable', 'A short piece of wire spliced to circuit wires to connect a device, so removing the device does not break the circuit for everything downstream.', { related: ['splice'] }],
  ['splice', 'Splice', 'Conductors & Cable', 'Joining two or more conductors together, usually with a wire connector inside a box. Splices must stay accessible — never buried in a wall.', { aka: ['joint'], related: ['wire-connector', 'junction-box'] }],
  ['wire-connector', 'Wire Connector', 'Conductors & Cable', 'The twist-on cap (wire nut) or push-in/lever connector that makes a splice. Must be listed for the wire sizes and count being joined.', { aka: ['wire nut', 'Wago'], related: ['splice'] }],
  ['derating', 'Derating', 'Conductors & Cable', 'Reducing a conductor’s allowed ampacity because of heat: many current-carrying conductors in one conduit, or a hot ambient temperature.', { related: ['ampacity'], necRef: 'NEC 310.15' }],
  ['ccc', 'Current-Carrying Conductor', 'Conductors & Cable', 'A conductor that counts toward derating — hots and most neutrals count; equipment grounds do not.', { aka: ['CCC'], related: ['derating'] }],

  // Boxes & Raceways
  ['junction-box', 'Junction Box', 'Boxes & Raceways', 'A box where wires are spliced or pass through. Must remain accessible after the job is done — no drywalling over it.', { aka: ['j-box'], related: ['box-fill', 'splice'], necRef: 'NEC 314.29' }],
  ['box-fill', 'Box Fill', 'Boxes & Raceways', 'The volume calculation that keeps boxes from being overstuffed: each conductor, device, clamp, and ground set takes a set allowance of cubic inches.', { related: ['junction-box'], necRef: 'NEC 314.16' }],
  ['conduit', 'Conduit / Raceway', 'Boxes & Raceways', 'The pipe (EMT, PVC, rigid…) that wires are pulled through for protection. Raceway is the general term for any enclosed channel.', { aka: ['raceway'], related: ['emt', 'conduit-fill'] }],
  ['emt', 'EMT', 'Boxes & Raceways', 'Electrical metallic tubing — thin-wall steel conduit, the commercial workhorse. Joined with set-screw or compression fittings, bent with a hand bender.', { aka: ['thin-wall'], related: ['conduit', 'rmc'] }],
  ['rmc', 'RMC (Rigid Metal Conduit)', 'Boxes & Raceways', 'Thick-wall threaded steel conduit, the toughest raceway. Used where physical damage is a real risk and for services.', { aka: ['rigid'], related: ['emt', 'imc'] }],
  ['imc', 'IMC', 'Boxes & Raceways', 'Intermediate metal conduit: between EMT and rigid in wall thickness, still threaded. A lighter alternative to rigid.', { related: ['rmc'] }],
  ['pvc-conduit', 'PVC Conduit', 'Boxes & Raceways', 'Plastic conduit (Schedule 40 or 80), glued fittings. Common underground and in wet/corrosive spots. Expands and contracts with temperature.', { related: ['conduit'] }],
  ['conduit-fill', 'Conduit Fill', 'Boxes & Raceways', 'How full a conduit may be: 53% for 1 conductor, 31% for 2, 40% for 3 or more, by cross-sectional area.', { related: ['conduit'], necRef: 'NEC Ch. 9, Table 1' }],
  ['fish-tape', 'Fish Tape', 'Boxes & Raceways', 'A flat steel or fiberglass tape pushed through conduit to pull wires back through.', { related: ['conduit'] }],
  ['knockout', 'Knockout', 'Boxes & Raceways', 'A pre-scored hole in a box or panel that you punch out to enter cable/conduit. Unused openings must be closed with a filler plate.', { aka: ['KO'], related: ['junction-box'] }],
  ['bushing', 'Bushing', 'Boxes & Raceways', 'A smooth ring threaded on conduit ends so sharp edges do not cut wire insulation. Insulated bushings are required on larger conductors.', { related: ['conduit'] }],
  ['offset-bend', 'Offset Bend', 'Boxes & Raceways', 'Two bends that shift a conduit run sideways — like stepping around an obstacle or into a box knockout.', { related: ['emt'] }],
  ['saddle-bend', 'Saddle Bend', 'Boxes & Raceways', 'Three or four bends that hop a conduit over an obstruction like another pipe.', { related: ['offset-bend'] }],
  ['rough-in', 'Rough-In', 'Boxes & Raceways', 'The first phase of wiring: boxes, conduit/cable, and wire in the walls before drywall. Inspected before it gets covered.', { related: ['trim-out'] }],
  ['trim-out', 'Trim-Out', 'Boxes & Raceways', 'The finish phase: devices, fixtures, plates, and panel labeling after walls are finished and painted.', { aka: ['finish'], related: ['rough-in'] }],

  // Panels & Protection
  ['panelboard', 'Panelboard (Panel)', 'Panels & Protection', 'The metal cabinet with rows of breakers that distributes power to branch circuits. The "breaker box" or "fuse box" in a house.', { aka: ['breaker panel', 'load center'], related: ['main-breaker', 'branch-circuit'] }],
  ['main-breaker', 'Main Breaker', 'Panels & Protection', 'The big breaker that disconnects the whole panel and protects the service conductors. Often 100 A or 200 A in homes.', { related: ['panelboard', 'service'] }],
  ['branch-circuit', 'Branch Circuit', 'Panels & Protection', 'The wiring from the final breaker out to the outlets/lights it serves. A 20 A kitchen circuit is a branch circuit.', { related: ['feeder', 'panelboard'] }],
  ['feeder', 'Feeder', 'Panels & Protection', 'Conductors between the service (or a panel) and a downstream panel — bigger than a branch circuit, smaller than the service.', { related: ['branch-circuit', 'subpanel'] }],
  ['subpanel', 'Subpanel', 'Panels & Protection', 'A secondary panel fed from the main panel. Neutrals and grounds must be kept separate in a subpanel — bonded only at the service.', { related: ['feeder', 'bonding'] }],
  ['service', 'Service', 'Panels & Protection', 'Everything bringing utility power into the building: service drop/lateral, meter, and main disconnect. Where neutral and ground are bonded.', { related: ['main-breaker', 'meter'] }],
  ['meter', 'Meter / Meter Base', 'Panels & Protection', 'The utility’s measuring device and the socket it plugs into, between the service conductors and your main disconnect.', { related: ['service'] }],
  ['breaker', 'Circuit Breaker', 'Panels & Protection', 'An automatic switch that opens the circuit on overload or short circuit, protecting the wire from overheating. Resettable, unlike a fuse.', { related: ['overcurrent', 'gfci-breaker', 'afci'] }],
  ['overcurrent', 'Overcurrent', 'Panels & Protection', 'Current higher than the conductor/device is rated for — from overload, short circuit, or ground fault. Breakers and fuses exist to stop it.', { related: ['breaker', 'short-circuit'] }],
  ['gfci', 'GFCI', 'Panels & Protection', 'Ground-fault circuit interrupter: watches for current leaking to ground (possibly through you) and trips in a fraction of a second at ~5 mA. Required in bathrooms, kitchens, garages, outdoors, and more.', { aka: ['GFI'], related: ['ground-fault', 'afci'], necRef: 'NEC 210.8' }],
  ['gfci-breaker', 'GFCI Breaker', 'Panels & Protection', 'A breaker with built-in ground-fault protection for the whole circuit, an alternative to GFCI receptacles.', { related: ['gfci', 'breaker'] }],
  ['afci', 'AFCI', 'Panels & Protection', 'Arc-fault circuit interrupter: detects dangerous arcing from damaged wire or loose connections and trips before it can start a fire. Required in most living areas.', { related: ['gfci'], necRef: 'NEC 210.12' }],
  ['ground-fault', 'Ground Fault', 'Panels & Protection', 'Current taking an unintended path to ground — through a fault, water, or a person. What a GFCI is built to catch.', { related: ['gfci', 'short-circuit'] }],
  ['busbar', 'Busbar / Bus', 'Panels & Protection', 'The solid metal bars inside a panel that distribute power to the breakers. Breakers clip onto the hot bus stabs.', { aka: ['bus'], related: ['panelboard'] }],
  ['disconnect', 'Disconnect', 'Panels & Protection', 'A switch that cuts power to equipment or a whole building for servicing. AC condensers, for example, need one within sight.', { aka: ['shutoff'], related: ['loto'] }],
  ['surge-protector', 'Surge Protector (SPD)', 'Panels & Protection', 'A device that clamps voltage spikes (lightning, utility switching) to protect equipment. Whole-house SPDs mount at the panel.', { aka: ['SPD'], related: ['panelboard'], necRef: 'NEC Art. 242' }],

  // Grounding & Bonding
  ['grounding', 'Grounding', 'Grounding & Bonding', 'Connecting the electrical system to the earth (ground rods, water pipe, UFER) to stabilize voltage and give lightning/surges a path.', { related: ['bonding', 'ground-rod', 'gec'], necRef: 'NEC Art. 250' }],
  ['bonding', 'Bonding', 'Grounding & Bonding', 'Connecting metal parts together so fault current has a low-resistance path back to trip the breaker. The thing that actually saves you in a fault.', { related: ['grounding', 'egc'] }],
  ['egc', 'Equipment Grounding Conductor (EGC)', 'Grounding & Bonding', 'The bare/green wire in every cable and conduit run that bonds metal boxes and equipment back to the panel so breakers trip on a fault.', { aka: ['ground wire'], related: ['bonding', 'gec'] }],
  ['gec', 'Grounding Electrode Conductor (GEC)', 'Grounding & Bonding', 'The wire from the service/panel to the ground rods or other electrodes. Sized by the service conductors.', { related: ['grounding', 'ground-rod'], necRef: 'NEC 250.66' }],
  ['ground-rod', 'Ground Rod', 'Grounding & Bonding', 'An 8-ft copper-clad rod driven into the earth as a grounding electrode. Usually two are required unless one tests ≤25 Ω.', { related: ['grounding', 'ufer'] }],
  ['ufer', 'UFER Ground', 'Grounding & Bonding', 'A concrete-encased electrode: rebar or bare copper in the footing concrete. An excellent ground, required in new construction where available.', { aka: ['concrete-encased electrode'], related: ['ground-rod'] }],
  ['main-bonding-jumper', 'Main Bonding Jumper', 'Grounding & Bonding', 'The screw or strap in the service panel that bonds the neutral bar to the enclosure/ground. Installed at the service only — removed in subpanels.', { aka: ['bonding screw', 'green screw'], related: ['bonding', 'subpanel'] }],

  // Devices & Lighting
  ['receptacle', 'Receptacle', 'Devices & Lighting', 'The device you plug into — an outlet. Rated by amps and voltage (15 A/20 A, 125 V is standard residential) and configuration (NEMA).', { aka: ['outlet', 'plug'], related: ['duplex-receptacle', 'nema'] }],
  ['duplex-receptacle', 'Duplex Receptacle', 'Devices & Lighting', 'The standard two-socket outlet. Can be split-wired so one half is switched (for a lamp) and the other always hot.', { related: ['receptacle'] }],
  ['nema', 'NEMA Configuration', 'Devices & Lighting', 'The plug/receptacle shape code: 5-15 is a normal household outlet, 14-50 is a range/EV outlet, L14-30 is a locking generator inlet, etc.', { related: ['receptacle'] }],
  ['single-pole-switch', 'Single-Pole Switch', 'Devices & Lighting', 'The basic on/off wall switch controlling a light from one location. Switches the hot, never the neutral.', { related: ['three-way-switch'] }],
  ['three-way-switch', '3-Way Switch', 'Devices & Lighting', 'A switch used in pairs so a light can be controlled from two locations (top and bottom of stairs). Has a common terminal and two travelers.', { related: ['traveler', 'four-way-switch'] }],
  ['four-way-switch', '4-Way Switch', 'Devices & Lighting', 'Added between two 3-way switches to control a light from three or more locations.', { related: ['three-way-switch'] }],
  ['dimmer', 'Dimmer', 'Devices & Lighting', 'A control that reduces light output. Must be rated for the load type — LED-compatible dimmers matter, or you get flicker and buzz.', { related: ['led'] }],
  ['led', 'LED', 'Devices & Lighting', 'Light-emitting diode lighting: efficient, long-lived, and sensitive to dimmer compatibility and heat. Now the default almost everywhere.', { related: ['dimmer'] }],
  ['ballast', 'Ballast / Driver', 'Devices & Lighting', 'The electronics that regulate power to a lamp: ballasts for fluorescent/HID, drivers for LED. Failed ballasts cause flicker and hum.', { aka: ['driver'], related: ['led'] }],
  ['tamper-resistant', 'Tamper-Resistant (TR)', 'Devices & Lighting', 'Receptacles with internal shutters that block objects poked into one slot. Required in dwellings — the "TR" marking.', { aka: ['TR'], related: ['receptacle'], necRef: 'NEC 406.12' }],
  ['in-use-cover', 'In-Use Cover (Bubble Cover)', 'Devices & Lighting', 'A weatherproof outdoor receptacle cover that protects the outlet even with a cord plugged in. Required for outdoor receptacles.', { aka: ['bubble cover'], related: ['gfci'] }],

  // Motors & Equipment
  ['motor', 'Motor', 'Motors & Equipment', 'Converts electrical energy to rotation. Sized in horsepower; draws heavy inrush current for a split second at startup.', { related: ['fla', 'horsepower'] }],
  ['fla', 'FLA (Full-Load Amps)', 'Motors & Equipment', 'The current a motor draws at full rated load, from the NEC tables (not just the nameplate) for sizing wire and protection.', { related: ['motor'], necRef: 'NEC Art. 430' }],
  ['horsepower', 'Horsepower (hp)', 'Motors & Equipment', 'Motor output rating. 1 hp ≈ 746 watts of mechanical power; electrical input is higher due to inefficiency.', { related: ['motor'] }],
  ['transformer', 'Transformer', 'Motors & Equipment', 'Uses coils and magnetism to step AC voltage up or down — e.g. 480 V to 208Y/120 V in a commercial building, or the pole transformer feeding your house.', { related: ['kva'] }],
  ['kva', 'kVA', 'Motors & Equipment', 'Kilovolt-amps: apparent power, how transformers and generators are rated. kW is real power; the ratio between them is power factor.', { related: ['transformer', 'power-factor'] }],
  ['contactor', 'Contactor', 'Motors & Equipment', 'A heavy-duty electrically operated switch for motors and large loads, controlled by a small coil circuit.', { related: ['relay', 'motor-starter'] }],
  ['relay', 'Relay', 'Motors & Equipment', 'An electrically operated switch: a small control signal opens/closes separate contacts. The building block of control circuits.', { related: ['contactor'] }],
  ['motor-starter', 'Motor Starter', 'Motors & Equipment', 'A contactor plus overload protection that starts/stops a motor and protects it from sustained overcurrent.', { related: ['contactor', 'overload'] }],
  ['overload', 'Overload', 'Motors & Equipment', 'Current above rating but not a short circuit — like a motor working too hard. Overload relays trip on a time delay to allow startup inrush.', { related: ['overcurrent', 'motor-starter'] }],
  ['vfd', 'VFD (Variable Frequency Drive)', 'Motors & Equipment', 'Electronics that vary motor speed by changing the frequency/voltage fed to it. Saves energy on fans and pumps.', { aka: ['drive'], related: ['motor', 'frequency'] }],
  ['generator', 'Generator', 'Motors & Equipment', 'Engine-driven backup power. Must be connected through a transfer switch/interlock so it can never backfeed the utility lines.', { related: ['transfer-switch'] }],
  ['transfer-switch', 'Transfer Switch', 'Motors & Equipment', 'Switches a building/panel between utility and generator power, preventing backfeed that could kill line workers.', { related: ['generator'] }],

  // Code & Safety
  ['nec', 'NEC (National Electrical Code)', 'Code & Safety', 'NFPA 70: the rulebook for safe electrical installation, updated every 3 years and adopted (with amendments) by states and towns.', { aka: ['NFPA 70', 'the Code'], related: ['ahj'] }],
  ['ahj', 'AHJ', 'Code & Safety', 'Authority Having Jurisdiction — the local inspector/building department that enforces the code and has the final say.', { aka: ['inspector'], related: ['nec'] }],
  ['listed', 'Listed', 'Code & Safety', 'Tested and certified by a recognized lab (UL, ETL…) for its intended use. Inspectors want listed equipment installed per its instructions.', { aka: ['UL listed'], related: ['nec'] }],
  ['loto', 'Lockout/Tagout (LOTO)', 'Code & Safety', 'Locking a disconnect/breaker in the off position and tagging it so nobody re-energizes equipment while you work on it.', { related: ['disconnect', 'live-dead-live'] }],
  ['live-dead-live', 'Live-Dead-Live', 'Code & Safety', 'The safe testing habit: prove your tester works on a known live source, test the circuit dead, then prove the tester again.', { related: ['loto', 'multimeter'] }],
  ['arc-flash', 'Arc Flash', 'Code & Safety', 'An explosive release of energy when current jumps through air between conductors. Can cause severe burns at a distance; PPE and boundaries are calculated from available fault current.', { related: ['ppe', 'fault-current'] }],
  ['ppe', 'PPE', 'Code & Safety', 'Personal protective equipment: voltage-rated gloves, eye protection, arc-rated clothing, etc., matched to the hazard.', { related: ['arc-flash'] }],
  ['fault-current', 'Available Fault Current', 'Code & Safety', 'The maximum current a short circuit could draw at a point in the system. Equipment must be rated to interrupt it safely (AIC rating).', { aka: ['AIC', 'interrupting rating'], related: ['arc-flash', 'short-circuit'] }],
  ['working-clearance', 'Working Clearance', 'Code & Safety', 'The clear space required in front of panels and equipment — generally 36" deep, 30" wide, 6.5 ft high — so you can work safely.', { related: ['panelboard'], necRef: 'NEC 110.26' }],
  ['sparky', 'Sparky', 'Code & Safety', 'Slang for an electrician. Also the name of this glossary’s section — Spark Notes.', { related: ['nec'] }],

  // Tools & Meters
  ['multimeter', 'Multimeter', 'Tools & Meters', 'The handheld meter that measures voltage, resistance/continuity, and current. The electrician’s stethoscope — get a CAT-rated one and learn live-dead-live.', { aka: ['DMM', 'voltmeter'], related: ['continuity', 'clamp-meter'] }],
  ['clamp-meter', 'Clamp Meter', 'Tools & Meters', 'Measures current by clamping around a single conductor — no need to break the circuit. Reads the magnetic field the current creates.', { aka: ['amp clamp'], related: ['multimeter'] }],
  ['continuity', 'Continuity', 'Tools & Meters', 'A complete, unbroken path. The meter beeps when the two points are connected — used to trace wires and test switches/fuses (power off).', { related: ['open-circuit', 'multimeter'] }],
  ['megger', 'Megger (Insulation Tester)', 'Tools & Meters', 'Applies high DC voltage to test insulation resistance and find deteriorating wire/motor windings before they fail.', { aka: ['megohmmeter'], related: ['insulation'] }],
  ['non-contact-tester', 'Non-Contact Voltage Tester', 'Tools & Meters', 'The pen that beeps/lights near a live wire without touching it. Great for a quick check, never proof a circuit is dead — confirm with a meter.', { aka: ['tick tracer', 'voltage pen', 'hot stick'], related: ['live-dead-live'] }],
  ['wire-stripper', 'Wire Stripper', 'Tools & Meters', 'Tool that removes insulation without nicking the conductor. A nicked wire is a future break point — match the gauge hole to the wire.', { related: ['awg'] }],
  ['torque', 'Torque', 'Tools & Meters', 'How tight a lug/screw terminal must be, in inch-pounds, per the manufacturer. Loose lugs overheat; the NEC requires following torque specs.', { related: ['listed'], necRef: 'NEC 110.14(D)' }],

  // Systems
  ['low-voltage', 'Low Voltage', 'Systems', 'Loosely, systems at 50 V or less: doorbells, thermostats, data, security, landscape lighting. Often Class 2 circuits with relaxed rules.', { related: ['class-2'] }],
  ['class-2', 'Class 2 Circuit', 'Systems', 'A power-limited circuit (doorbell, thermostat) considered safe from shock/fire initiation, with simpler wiring rules.', { related: ['low-voltage'], necRef: 'NEC Art. 725' }],
  ['cat6', 'Cat 6 / Ethernet Cable', 'Systems', 'Twisted-pair data cable for networks. Keep it separated from power wiring to avoid interference and code violations.', { aka: ['Cat5e', 'data cable'], related: ['low-voltage'] }],
  ['coax', 'Coax', 'Systems', 'Coaxial cable for cable TV/internet signals (RG6 is standard in homes).', { aka: ['RG6'], related: ['low-voltage'] }],
  ['smart-switch', 'Smart Switch', 'Systems', 'A Wi-Fi/Z-Wave/Zigbee switch or dimmer controllable by app/voice. Most need a neutral in the box — check before you buy.', { related: ['neutral', 'dimmer'] }],
  ['ev-charger', 'EV Charger (EVSE)', 'Systems', 'Electric vehicle supply equipment. Level 2 home charging is typically a 240 V, 40–60 A continuous load — sized at 125%.', { aka: ['EVSE'], related: ['continuous-load'], necRef: 'NEC Art. 625' }],
  ['solar', 'Solar PV', 'Systems', 'Photovoltaic panels generating DC power, converted to AC by an inverter and tied into the panel through a backfed breaker.', { aka: ['PV'], related: ['dc', 'inverter'] }],
  ['inverter', 'Inverter', 'Systems', 'Converts DC to AC — solar panels and batteries to household power.', { related: ['solar', 'dc', 'ac'] }],
];

export const GLOSSARY: GlossaryTerm[] = ROWS.map(
  ([id, term, category, definition, extra]) => ({
    id,
    term,
    category,
    definition,
    aka: extra?.aka,
    related: extra?.related,
    necRef: extra?.necRef,
  }),
);

export const termById = (id: string) => GLOSSARY.find((t) => t.id === id);
