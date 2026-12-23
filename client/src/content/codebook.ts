/**
 * Codebook quick tables — plain-English summaries of common NEC rules.
 *
 * These are study / field quick-reference summaries written in our own
 * words, citing the NEC section each table is based on. They are NOT a
 * substitute for the adopted code, the manufacturer's instructions, or
 * the authority having jurisdiction (AHJ). Where a rule has many
 * exceptions, the table says so — check the cited article before
 * relying on a simplified row.
 *
 * Edition: values and rules are stated for the NEC 2023. States adopt
 * editions on their own schedules and may amend them, so verify the
 * edition in force where the work is being done.
 */

import type { CodeTable } from '../lib/types';
import { CONDUCTORS, NEC_EDITION, STANDARD_OCPD } from './tables';

export interface CodebookTable extends CodeTable {
  summary: string; // 1-2 plain-English sentences
  category: string; // e.g. 'Conductors', 'Protection', 'Installation', 'Clearances & Spacing'
  lastReviewed: string; // '2026-12-23'
  njNote?: string; // only where genuinely relevant; generic verify-adopted-edition note
  keywords: string; // search terms
}

const LAST_REVIEWED = '2026-12-23';

const NJ_EDITION_NOTE =
  'New Jersey: verify which NEC edition the NJ Uniform Construction Code has adopted, and any NJ amendments, before relying on 2023-edition changes in this table.';

/** Ampacity cell: the number, or an em dash where the size/material has none. */
const amp = (value: number | undefined): string | number => value ?? '—';

/** Join the standard OCPD ratings between two values (inclusive) for display. */
const ocpdRange = (from: number, to: number): string =>
  STANDARD_OCPD.filter((rating) => rating >= from && rating <= to)
    .map((rating) => `${rating} A`)
    .join(', ');

export const CODEBOOK_TABLES: CodebookTable[] = [
  {
    id: 'ampacity',
    title: 'Conductor Ampacity (Table 310.16)',
    summary:
      'How much current common copper and aluminum conductors can carry, by insulation temperature rating. The column you may actually use is usually limited by the terminations, not the wire insulation.',
    category: 'Conductors & Identification',
    lastReviewed: LAST_REVIEWED,
    keywords:
      'ampacity amps wire size copper aluminum 310.16 THHN THWN temperature rating 60 75 90 conductor current',
    necEdition: NEC_EDITION,
    sourceNote:
      'Based on NEC Table 310.16 (allowable ampacities, 0–1000 V), summarized in our own words. Values come from the same conductor data the calculators use.',
    columns: [
      'Conductor size',
      'Copper 60 °C',
      'Copper 75 °C',
      'Copper 90 °C',
      'Aluminum 60 °C',
      'Aluminum 75 °C',
      'Aluminum 90 °C',
    ],
    rows: CONDUCTORS.map((conductor) => [
      conductor.label,
      amp(conductor.ampacity.copper[60]),
      amp(conductor.ampacity.copper[75]),
      amp(conductor.ampacity.copper[90]),
      amp(conductor.ampacity.aluminum[60]),
      amp(conductor.ampacity.aluminum[75]),
      amp(conductor.ampacity.aluminum[90]),
    ]),
    footnotes: [
      'All values in amperes, at a 30 °C (86 °F) ambient temperature with no more than 3 current-carrying conductors in a raceway or cable. Hotter spaces and fuller conduits require derating (310.15).',
      'Termination limits (110.14(C)): you generally cannot use a higher temperature column than the equipment terminations are rated for. For circuits of 100 A or less (or conductors 1 AWG and smaller), assume 60 °C terminations unless the equipment is listed and marked for 75 °C — which most modern panels and breakers are. The 90 °C column is mainly a starting point for derating calculations.',
      'Small-conductor caps (240.4(D)): even where this table shows more, the breaker may not exceed 15 A on 14 AWG copper, 20 A on 12 AWG copper (15 A aluminum), or 30 A on 10 AWG copper (25 A aluminum), apart from specific applications listed in 240.4(G) such as motors.',
      'NM cable (Romex) ampacity is taken from the 60 °C column even though the conductors inside are 90 °C rated (334.80).',
      'A dash means that size/material combination has no value in the table (for example, 14 AWG aluminum is not a standard building-wire size).',
    ],
  },
  {
    id: 'color-codes-120-240',
    title: 'Wire Colors — 120/240 V Single-Phase',
    summary:
      'The usual colors in a house or small building: black and red hots, white neutral, green or bare ground. Only the neutral and ground colors are actually required by code — hot colors are convention.',
    category: 'Conductors & Identification',
    lastReviewed: LAST_REVIEWED,
    keywords:
      'wire colors color code 120 240 single phase black red white neutral green ground residential',
    necEdition: NEC_EDITION,
    sourceNote:
      'Identification rules from NEC 200.6 (grounded/neutral conductor), 250.119 (equipment grounding conductor), and 210.5(C) (identifying ungrounded conductors where more than one voltage system is present), summarized in our own words.',
    columns: ['Conductor', 'Usual color', 'Voltage', 'Notes'],
    rows: [
      ['Hot — Leg 1 (L1)', 'Black', '120 V to neutral', 'Convention, not a code requirement'],
      ['Hot — Leg 2 (L2)', 'Red', '120 V to neutral', '240 V between L1 and L2; convention'],
      ['Neutral (grounded)', 'White', '0 V (reference)', 'White or gray insulation is code-required identification (200.6)'],
      ['Equipment ground', 'Green, green/yellow stripe, or bare', '0 V normally', 'Code-required identification (250.119); carries current only during a fault'],
    ],
    footnotes: [
      'Hot-leg colors are trade convention. The NEC only mandates identification for the neutral (white/gray, 200.6) and the equipment ground (green, green/yellow, or bare, 250.119) — white and green must never be used as ordinary hots.',
      'Switched legs, travelers, and other control wires are often red, blue, or other colors; there is no single required scheme. Identify conductors by testing, not by color alone.',
      'Where more than one nominal voltage system exists in a building, each ungrounded conductor must be identifiable by phase and system, and the identification method must be posted at the panel (210.5(C)).',
      'Existing work may not follow these colors. Always test before touching.',
    ],
  },
  {
    id: 'color-codes-208',
    title: 'Wire Colors — 208Y/120 V Three-Phase',
    summary:
      'The common commercial wye system: black, red, and blue phases with a white neutral. Each phase is 120 V to neutral and 208 V phase-to-phase.',
    category: 'Conductors & Identification',
    lastReviewed: LAST_REVIEWED,
    keywords:
      'wire colors color code 208 120 three phase wye black red blue white neutral commercial',
    necEdition: NEC_EDITION,
    sourceNote:
      'Phase colors are the widely used convention; the code-required parts are neutral identification (NEC 200.6), ground identification (250.119), and phase/system identification where multiple voltage systems are present (210.5(C)). Summarized in our own words.',
    columns: ['Conductor', 'Usual color', 'Voltage', 'Notes'],
    rows: [
      ['Phase A', 'Black', '120 V to neutral', '208 V to either other phase'],
      ['Phase B', 'Red', '120 V to neutral', '208 V to either other phase'],
      ['Phase C', 'Blue', '120 V to neutral', '208 V to either other phase'],
      ['Neutral (grounded)', 'White', '0 V (reference)', 'White or gray required (200.6); white is the convention at this voltage'],
      ['Equipment ground', 'Green, green/yellow stripe, or bare', '0 V normally', 'Code-required identification (250.119)'],
    ],
    footnotes: [
      'Black/red/blue is convention, not an NEC mandate — but where a building has more than one voltage system, conductors must be identifiable by phase and system and the scheme must be posted at each panel (210.5(C)).',
      'Because 208Y/120 V and 120/240 V share black/red/white, never assume a panel\'s voltage from wire colors. Read the panel label and meter it.',
      'Existing work may use different colors. Always test before touching.',
    ],
  },
  {
    id: 'color-codes-480',
    title: 'Wire Colors — 480Y/277 V Three-Phase',
    summary:
      'The higher-voltage commercial wye system: brown, orange, and yellow phases with a gray neutral. Each phase is 277 V to neutral and 480 V phase-to-phase.',
    category: 'Conductors & Identification',
    lastReviewed: LAST_REVIEWED,
    keywords:
      'wire colors color code 480 277 three phase wye brown orange yellow gray neutral high leg delta',
    necEdition: NEC_EDITION,
    sourceNote:
      'Phase and gray-neutral colors are the widely used convention; code-required parts are neutral identification (NEC 200.6, including differentiating neutrals of different systems), ground identification (250.119), phase/system identification (210.5(C)), and orange marking of a delta high leg (110.15). Summarized in our own words.',
    columns: ['Conductor', 'Usual color', 'Voltage', 'Notes'],
    rows: [
      ['Phase A', 'Brown', '277 V to neutral', '480 V to either other phase'],
      ['Phase B', 'Orange', '277 V to neutral', 'See the orange caution below'],
      ['Phase C', 'Yellow', '277 V to neutral', '480 V to either other phase'],
      ['Neutral (grounded)', 'Gray', '0 V (reference)', 'Gray is allowed for a neutral (200.6) and is the convention here, to tell it apart from a 120/240 V white neutral'],
      ['Equipment ground', 'Green, green/yellow stripe, or bare', '0 V normally', 'Code-required identification (250.119)'],
    ],
    footnotes: [
      'Orange caution — two different rules use the same color. In a 480Y/277 V system, orange is simply the conventional color for the B phase (277 V to neutral). Separately, in a 4-wire delta system (commonly 120/240 V), the NEC requires the high leg — the phase with the higher voltage to ground, about 208 V on a 120/240 V delta — to be marked orange or otherwise identified (110.15). So orange does not by itself tell you the system or the voltage: it can be an ordinary 480Y phase or a delta high leg. Context and a meter decide.',
      'Never land a 120 V load between a delta high leg and neutral — that leg is roughly 208 V to neutral, not 120 V.',
      'Where a building has both 480Y/277 V and 120/240 V (or 208Y/120 V), the neutrals of the different systems must be distinguishable from each other (200.6(D)) — gray for 480Y and white for the lower-voltage system is the usual way — and the identification scheme must be posted (210.5(C)).',
      '277 V to ground is unforgiving and 480 V work is not beginner work. Verify de-energized, use properly rated meters and PPE, and leave energized 480 V work to qualified people.',
    ],
  },
  {
    id: 'burial-depths',
    title: 'Burial Depths — Minimum Cover (Table 300.5)',
    summary:
      'How much earth (or concrete) must sit on top of underground wiring, by wiring method and location. Cover is measured from the top of the cable or conduit to the finished surface — not the trench depth.',
    category: 'Installation',
    lastReviewed: LAST_REVIEWED,
    keywords:
      'burial depth trench underground cover 300.5 UF PVC rigid conduit driveway direct burial 24 18 12 6 inches',
    necEdition: NEC_EDITION,
    sourceNote:
      'Common cases from NEC Table 300.5(A) (minimum cover, 0–1000 V), summarized in our own words. The full table has more rows, columns, and notes than shown here.',
    columns: [
      'Location',
      'Direct-burial cable/conductors',
      'RMC / IMC (rigid metal)',
      'PVC / nonmetallic raceway',
      'Residential 120 V, ≤20 A, GFCI-protected',
    ],
    rows: [
      ['General — yard, lawn, anywhere not listed below', '24 in.', '6 in.', '18 in.', '12 in.'],
      ['In a trench under at least 2 in. of concrete', '18 in.', '6 in.', '12 in.', '6 in.'],
      ['Under a 4 in. exterior concrete slab, no vehicle traffic, slab extends ≥6 in. past the wiring', '18 in.', '4 in.', '4 in.', '6 in. (4 in. if in a raceway)'],
      ['Under a one-/two-family dwelling driveway or parking area (dwelling use only)', '18 in.', '18 in.', '18 in.', '12 in.'],
      ['Under streets, roads, alleys, other driveways, and parking lots', '24 in.', '24 in.', '24 in.', '24 in.'],
      ['Under a building', '0 in. — raceway only*', '0 in.', '0 in.', '0 in. — raceway only*'],
    ],
    footnotes: [
      '* Under a building the cover can be zero because the wiring must be in a raceway (300.5(C)); direct-burial cable alone is not permitted there, except Type MC or MI cable identified for direct burial. "0 in." does not mean cable lying loose under a slab.',
      'The shallow 12 in. column only applies when every condition is met: residential branch circuit, 120 V or less, GFCI protection, and a breaker of 20 A or less. Miss one condition and the wiring-method column governs.',
      'Where more than one column fits the same run, the table\'s notes generally allow the shallowest applicable cover — for example, a qualifying GFCI circuit in rigid conduit in a yard can use the 6 in. rigid depth.',
      'Pool, spa, and hot-tub wiring has its own rules in Article 680 (including GFCI protection and bonding) that can be stricter than this table — check Article 680 for anything near water.',
      'Common cases only — exceptions and additional rows exist (for example, low-voltage landscape/irrigation circuits and airport runways). Check Table 300.5(A) and 300.5 as a whole, plus local rules, frost depth, and utility requirements. Call 811 before digging.',
    ],
  },
  {
    id: 'support-distances',
    title: 'Support & Strapping Distances',
    summary:
      'How close the first strap or staple must be to a box, and how far apart supports can be along the run, for the wiring methods you will meet most. Common cases — every article has exceptions.',
    category: 'Installation',
    lastReviewed: LAST_REVIEWED,
    keywords:
      'support strapping staple spacing NM Romex EMT PVC MC flex FMC 334.30 358.30 352.30 330.30 348.30',
    necEdition: NEC_EDITION,
    sourceNote:
      'Summarized in our own words from the securing/supporting section of each wiring-method article: NM 334.30, EMT 358.30, PVC 352.30 and Table 352.30, MC 330.30, and FMC 348.30.',
    columns: ['Wiring method', 'Secure within … of box/termination', 'Max. spacing between supports', 'NEC'],
    rows: [
      ['NM cable (Romex)', '12 in.', '4.5 ft', '334.30'],
      ['EMT (thin-wall conduit)', '3 ft', '10 ft', '358.30'],
      ['PVC conduit, 1/2–1 in.', '3 ft', '3 ft', '352.30'],
      ['PVC conduit, 1-1/4–2 in.', '3 ft', '5 ft', '352.30'],
      ['PVC conduit, 2-1/2–3 in.', '3 ft', '6 ft', '352.30'],
      ['PVC conduit, 3-1/2–5 in.', '3 ft', '7 ft', '352.30'],
      ['PVC conduit, 6 in.', '3 ft', '8 ft', '352.30'],
      ['MC cable', '12 in. (small cables*)', '6 ft', '330.30'],
      ['Flexible metal conduit (FMC / Greenfield)', '12 in.', '4.5 ft', '348.30'],
    ],
    footnotes: [
      'NM cable: the 12 in. measurement is to the box entry, and there is a separate limit that the cable length between the entry and the closest support may not exceed 18 in. — extra slack does not help. Where a nonmetallic box has no cable clamp, the securing distance drops to 8 in. in some cases; check 314.17(C).',
      '* MC cable: the 12 in. rule applies to cables with four or fewer conductors sized 10 AWG and smaller. Larger MC cables follow the 6 ft support interval without that 12 in. requirement, and there are allowances where flexibility is needed at equipment.',
      'FMC: short unsupported lengths are allowed where flexibility is needed after installation (for example, at a motor), with the allowed length depending on trade size, and longer luminaire whips are allowed in accessible ceilings. Check 348.30 exceptions.',
      'PVC supports must let the conduit move with thermal expansion and contraction — strap it, do not pin it rigidly, and use expansion fittings where 352.44 requires them.',
      'Fished cables in finished walls, runs through bored holes in framing, and accessible-ceiling fixture connections all have their own allowances. Common cases only — exceptions exist, check the article for the method you are installing.',
    ],
  },
  {
    id: 'gfci-locations',
    title: 'GFCI Locations — Dwellings (210.8(A))',
    summary:
      'Where receptacles in a home need ground-fault protection for people: basically anywhere water, concrete, or the outdoors is involved. In the 2023 edition this covers 125 V through 250 V receptacles, not just 120 V.',
    category: 'Protection',
    lastReviewed: LAST_REVIEWED,
    njNote: NJ_EDITION_NOTE,
    keywords:
      'GFCI ground fault protection locations dwelling bathroom kitchen garage outdoors basement laundry 210.8',
    necEdition: NEC_EDITION,
    sourceNote:
      'Summarized in our own words from NEC 210.8(A), which applies to 125 V through 250 V receptacles on single-phase branch circuits rated 150 V or less to ground in dwelling units. Other parts of 210.8 cover non-dwellings, specific appliances, and outdoor outlets — not shown here.',
    columns: ['Location', 'Requirement'],
    rows: [
      ['Bathrooms', 'GFCI on all receptacles'],
      ['Garages (and storage/work accessory buildings at or below grade)', 'GFCI on all receptacles'],
      ['Outdoors', 'GFCI on all receptacles'],
      ['Crawl spaces at or below grade', 'GFCI on all receptacles'],
      ['Basements', 'GFCI on all receptacles (finished or unfinished)'],
      ['Kitchens', 'GFCI on all receptacles — 2023 expanded this beyond countertop receptacles'],
      ['Areas with a sink plus permanent food/beverage prep or cooking provisions (e.g., wet bar)', 'GFCI on all receptacles (added in 2023)'],
      ['Within 6 ft of the top inside edge of any sink bowl', 'GFCI required'],
      ['Boathouses', 'GFCI on all receptacles'],
      ['Within 6 ft of the outside edge of a bathtub or shower stall', 'GFCI required'],
      ['Laundry areas', 'GFCI on all receptacles'],
      ['Indoor damp and wet locations', 'GFCI on all receptacles'],
    ],
    footnotes: [
      '2023 changes, stated cautiously: kitchens went from "receptacles serving countertops" to all kitchen receptacles, and the sink-plus-food-prep area was added. If your jurisdiction is on an earlier edition, the kitchen rule may be narrower — that is exactly the kind of difference the adopted-edition check catches.',
      'GFCI protection can come from a GFCI breaker, a GFCI receptacle, or a downstream receptacle fed from the LOAD side of a GFCI — the protection matters, not the device location. Label protected downstream receptacles.',
      'This table is dwellings only. Non-dwelling locations (210.8(B)), specific appliances such as dishwashers and ranges (210.8(D) / 422.5), crawl-space and basement lighting outlets (210.8(E)), and outdoor outlets generally (210.8(F)) have their own lists.',
      'A GFCI protects people from ground faults; it is not a substitute for a proper equipment ground, and it does not protect against line-to-neutral shocks.',
    ],
  },
  {
    id: 'afci-locations',
    title: 'AFCI Locations — Dwellings (210.12)',
    summary:
      'Where home branch circuits need arc-fault protection: most living spaces. Unlike GFCI, AFCI protects the whole circuit — lights and devices included — not just receptacles.',
    category: 'Protection',
    lastReviewed: LAST_REVIEWED,
    njNote: NJ_EDITION_NOTE,
    keywords:
      'AFCI arc fault protection locations dwelling bedroom living room kitchen hallway closet laundry 210.12',
    necEdition: NEC_EDITION,
    sourceNote:
      'Summarized in our own words from NEC 210.12 for dwelling units. It applies to 120 V single-phase branch circuits (the common 15 A and 20 A sizes) supplying outlets or devices in the rooms listed.',
    columns: ['Room / area', 'AFCI required?'],
    rows: [
      ['Kitchens', 'Yes'],
      ['Family rooms', 'Yes'],
      ['Dining rooms', 'Yes'],
      ['Living rooms', 'Yes'],
      ['Parlors, libraries, dens', 'Yes'],
      ['Bedrooms', 'Yes'],
      ['Sunrooms', 'Yes'],
      ['Recreation rooms', 'Yes'],
      ['Closets', 'Yes'],
      ['Hallways', 'Yes'],
      ['Laundry areas', 'Yes'],
      ['Similar rooms or areas', 'Yes'],
      ['Bathrooms, garages, outdoors, crawl spaces, unfinished basements', 'Not on the dwelling AFCI list (GFCI rules usually apply instead)'],
    ],
    footnotes: [
      'If a circuit supplies outlets or devices in any listed room, the whole circuit needs AFCI protection — even if it also feeds a non-listed area. A finished basement used as a family or recreation room counts as that kind of room; ask the AHJ how they treat it.',
      'Kitchens and laundry areas appear on both the AFCI and GFCI lists, which is why dual-function AFCI/GFCI breakers are common there.',
      'Protection is usually a listed combination-type AFCI breaker at the panel; 210.12 also allows certain listed outlet-type AFCI arrangements with conditions. There is a narrow exception for an individual branch circuit supplying a fire alarm system.',
      'Dormitories, hotel/motel guest rooms, and similar sleeping occupancies have their own AFCI lists in 210.12 — not shown here.',
      'Local amendments sometimes trim this list. Verify the adopted edition and amendments before rough-in.',
    ],
  },
  {
    id: 'working-clearances',
    title: 'Working Clearances Around Panels (110.26)',
    summary:
      'The clear space that must be kept in front of and around electrical equipment so a person can work on it safely: depth in front, width, and headroom. Nothing gets stored in this space.',
    category: 'Clearances & Spacing',
    lastReviewed: LAST_REVIEWED,
    keywords:
      'working clearance space panel 110.26 36 inches 30 inches 6.5 feet dedicated space depth width height',
    necEdition: NEC_EDITION,
    sourceNote:
      'Simplified from NEC 110.26 and Table 110.26(A)(1), in our own words. The full section covers doors, illumination, entrance/exit, and equipment over 1000 V — not shown here.',
    columns: ['Voltage to ground', 'Condition 1 depth', 'Condition 2 depth', 'Condition 3 depth'],
    rows: [
      ['0–150 V (e.g., 120/240 V, 208Y/120 V)', '36 in.', '36 in.', '36 in.'],
      ['151–600 V (e.g., 480Y/277 V)', '36 in.', '42 in.', '48 in.'],
      ['Width of working space', '30 in. minimum, or the width of the equipment — whichever is greater', '—', '—'],
      ['Height of working space', '6.5 ft minimum, or the height of the equipment — whichever is greater', '—', '—'],
    ],
    footnotes: [
      'What the conditions mean, plainly: Condition 1 — exposed live parts on one side of the working space, with no live or grounded parts on the other side (or live parts on both sides effectively guarded by insulation). Condition 2 — exposed live parts on one side and grounded parts on the other; concrete, brick, and tile walls count as grounded. Condition 3 — exposed live parts on both sides of the working space, with the worker between them.',
      'For ordinary residential and light-commercial panels (150 V or less to ground), the answer is simple: 36 in. of clear depth in front, whatever the condition.',
      'Depth is measured from the exposed live parts or the front of the enclosure, and the space must stay clear — no storage, shelving, or other equipment in it. Equipment doors must be able to open at least 90 degrees.',
      'Dedicated space (110.26(E), indoors): the area the width and depth of the equipment, from the floor up to 6 ft above the equipment or the structural ceiling, whichever is lower, is reserved for the electrical installation — no plumbing, ducts, or other foreign systems in it. Sprinkler piping has limited allowances; check the section.',
      'This is a simplified version. Large equipment, switchboards, and higher voltages add entrance, egress, and illumination rules in 110.26 — check the full section for anything beyond a typical panel.',
    ],
  },
  {
    id: 'receptacle-spacing',
    title: 'Receptacle Spacing — Dwellings (210.52)',
    summary:
      'Where receptacles must exist in a home so cords stay short: along living-space walls, at kitchen counters, by bathroom sinks, and a handful of required spots like laundry and outdoors.',
    category: 'Clearances & Spacing',
    lastReviewed: LAST_REVIEWED,
    njNote: NJ_EDITION_NOTE,
    keywords:
      'receptacle spacing outlets 210.52 wall 12 feet 6 feet kitchen countertop bathroom laundry garage outdoor hallway',
    necEdition: NEC_EDITION,
    sourceNote:
      'Summarized in our own words from NEC 210.52 (dwelling unit receptacle outlets). Definitions of "wall space" and several exceptions are simplified — check the section for edge cases.',
    columns: ['Where', 'Rule of thumb'],
    rows: [
      ['Living-space walls (bedrooms, living/dining/family rooms, dens, sunrooms, recreation rooms, etc.)', 'No point along the floor line of a wall space more than 6 ft from a receptacle — in practice, receptacles at most 12 ft apart; every wall space 2 ft wide or more gets one'],
      ['Kitchen countertops (wall counters)', 'No point along the countertop wall line more than 24 in. from a receptacle; every counter space 12 in. wide or more gets one'],
      ['Kitchen islands & peninsulas', '2023: a receptacle is optional, but if none is installed, a provision for adding one later is required (see footnote)'],
      ['Bathrooms', 'At least one receptacle within 3 ft of the outside edge of each basin'],
      ['Laundry area', 'At least one receptacle in the laundry area'],
      ['Garage', 'At least one receptacle in each vehicle bay (attached garage, and detached garage with power)'],
      ['Basement', 'At least one receptacle in each separate unfinished portion'],
      ['Outdoors (one-/two-family)', 'At least one receptacle at the front and one at the back of the dwelling, accessible at grade level'],
      ['Hallways', 'Hallway 10 ft or longer (measured along its centerline): at least one receptacle'],
    ],
    footnotes: [
      'The 12 ft / 6 ft wall rule: because no point on the wall may be more than 6 ft from a receptacle, two receptacles can be up to 12 ft apart, with the first within 6 ft of a corner or doorway break. Floor receptacles within 18 in. of the wall count toward the rule.',
      'Kitchen counters: countertop receptacles may not be more than 20 in. above the countertop, and in the 2023 edition a receptacle below the countertop no longer counts as serving the countertop. At least two 20 A small-appliance branch circuits serve the kitchen/pantry/dining receptacles (210.11(C)(1), 210.52(B)).',
      'Islands and peninsulas changed in 2023: earlier editions required island receptacles by countertop area; the 2023 edition makes the receptacle optional but requires a provision (such as a box and raceway/cable) for a future one if none is installed. Which rule applies depends on the adopted edition — verify before rough-in.',
      'Bathroom, kitchen, laundry, garage, basement, and outdoor receptacles above also need GFCI protection (see the GFCI table), and the bathroom receptacle circuit and laundry circuit have their own 20 A circuit requirements (210.11(C)).',
      'Porches, decks, balconies, foyers, and accessory buildings have additional receptacle rules in 210.52 that are not shown here. Common cases only — check the section.',
    ],
  },
  {
    id: 'standard-breaker-sizes',
    title: 'Standard Breaker & Fuse Sizes (240.6)',
    summary:
      'The standard ampere ratings breakers and fuses are made in. If a calculation lands between sizes, the next standard size up is often allowed — with important limits.',
    category: 'Protection',
    lastReviewed: LAST_REVIEWED,
    keywords:
      'standard breaker sizes fuse ratings 240.6 15 20 30 100 200 amp overcurrent protection next size up',
    necEdition: NEC_EDITION,
    sourceNote:
      'Ratings from NEC 240.6(A) (standard ampere ratings for fuses and inverse-time circuit breakers), summarized in our own words. Ratings above 600 A exist and are not shown.',
    columns: ['Range', 'Standard ratings'],
    rows: [
      ['15–50 A', ocpdRange(15, 50)],
      ['60–125 A', ocpdRange(60, 125)],
      ['150–300 A', ocpdRange(150, 300)],
      ['350–600 A', ocpdRange(350, 600)],
      ['Small-conductor cap: 14 AWG copper', '15 A max breaker (240.4(D))'],
      ['Small-conductor cap: 12 AWG', '20 A max copper, 15 A max aluminum (240.4(D))'],
      ['Small-conductor cap: 10 AWG', '30 A max copper, 25 A max aluminum (240.4(D))'],
    ],
    footnotes: [
      'Next-size-up rule (240.4(B)): where a conductor\'s ampacity does not match a standard rating, the next higher standard breaker is generally permitted for circuits of 800 A or less, provided the conductors are not part of a multioutlet branch circuit supplying receptacles for cord-and-plug loads. It never overrides the small-conductor caps above.',
      'The 240.4(D) caps apply no matter what the ampacity table shows, except for the specific applications listed in 240.4(G) (motors, welders, HVAC, and similar equipment with their own sizing rules).',
      'Continuous loads (expected to run 3 hours or more) are sized at 125% unless the breaker and assembly are listed for 100% operation (210.19(A), 215.2(A)) — that is why a 20 A circuit is normally loaded to 16 A continuous.',
      'Breaker rating is only one piece: conductor ampacity after derating, termination ratings, panel bus rating, and interrupting rating (AIC) all have to work too.',
    ],
  },
  {
    id: 'box-fill-allowances',
    title: 'Box Fill Allowances (314.16)',
    summary:
      'How much box volume each wire and device counts for, so you can check whether a box is big enough. Add up the allowances and compare with the volume stamped in the box.',
    category: 'Installation',
    lastReviewed: LAST_REVIEWED,
    keywords:
      'box fill volume allowance cubic inches 314.16 conductor device clamp ground calculation',
    necEdition: NEC_EDITION,
    sourceNote:
      'Summarized in our own words from NEC 314.16(B) and Table 314.16(B). Box volumes themselves come from Table 314.16(A) or the volume marked in the box.',
    columns: ['Conductor / item', 'Volume allowance', 'How it counts'],
    rows: [
      ['14 AWG', '2.00 in³', 'Per conductor'],
      ['12 AWG', '2.25 in³', 'Per conductor'],
      ['10 AWG', '2.50 in³', 'Per conductor'],
      ['8 AWG', '3.00 in³', 'Per conductor'],
      ['6 AWG', '5.00 in³', 'Per conductor'],
      ['Device (switch, receptacle) on a yoke', '2 allowances', 'Double allowance, based on the largest conductor connected to a device on that yoke'],
      ['Internal cable clamps', '1 allowance', 'One allowance total for all internal clamps, based on the largest conductor in the box'],
      ['Equipment grounding conductors', '1 allowance', 'One allowance total (based on the largest ground) for up to four grounds; each additional ground adds 1/4 allowance'],
      ['Fixture stud or hickey', '1 allowance each', 'Based on the largest conductor in the box'],
    ],
    footnotes: [
      'Each conductor that enters the box from outside and terminates or is spliced in it counts once; a conductor that passes straight through also counts once. A loop of unbroken conductor 12 in. or longer counts twice. Pigtails that start and end inside the box do not count.',
      'Worked example: a single-gang box with two 12/2 NM cables and one receptacle — 4 insulated conductors × 2.25 = 9.0 in³, grounds 1 × 2.25 = 2.25 in³, device 2 × 2.25 = 4.5 in³, internal clamps 1 × 2.25 = 2.25 in³. Total 18.0 in³, so an 18 in³ box is the minimum.',
      'Use the volume marked in the box when there is one (most plastic boxes are stamped); Table 314.16(A) gives volumes for standard metal boxes. Plaster rings and extension rings add their marked volume.',
      'Conductors larger than 6 AWG, and boxes used as pull/junction boxes for large conductors, follow different sizing rules (314.16(C), 314.28) — not covered here.',
    ],
  },
];
