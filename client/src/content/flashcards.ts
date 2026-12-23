/**
 * Dedicated flashcards (front = prompt, back = answer). Glossary terms
 * also become cards automatically — see lib/academy.ts allFlashcards().
 * Plain English; NEC refs are pointers, not code text.
 */

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  category: string;
  necRef?: string;
}

type Row = [id: string, front: string, category: string, back: string, necRef?: string];

const ROWS: Row[] = [
  // Formulas & fundamentals
  ['fc-ohms-law', 'Ohm’s Law formula?', 'Formulas', 'V = I × R. Volts = amps × ohms. Rearranged: I = V ÷ R, R = V ÷ I.'],
  ['fc-power', 'Power formula (DC / resistive)?', 'Formulas', 'P = V × I. Also P = I²R and P = V² ÷ R.'],
  ['fc-series-r', 'Total resistance, resistors in series?', 'Formulas', 'Add them: R = R1 + R2 + R3… Current is the same everywhere in the loop.'],
  ['fc-parallel-r', 'Total resistance, two resistors in parallel?', 'Formulas', 'R = (R1 × R2) ÷ (R1 + R2). Two equal resistors in parallel = half of one.'],
  ['fc-voltage-drop-1ph', 'Voltage drop, single-phase?', 'Formulas', 'VD = 2 × K × I × L ÷ CM. K = 12.9 (Cu) / 21.2 (Al), L = one-way feet, CM = circular mils.'],
  ['fc-voltage-drop-3ph', 'Voltage drop, three-phase?', 'Formulas', 'VD = 1.732 × K × I × L ÷ CM. Same K and CM as single-phase.'],
  ['fc-continuous', 'Continuous load sizing rule?', 'Formulas', 'Size conductors and breaker at 125% of the continuous load (runs 3+ hours).', 'NEC 210.20(A)'],
  ['fc-kwh', 'What does the utility bill you for?', 'Formulas', 'Kilowatt-hours: 1,000 watts for one hour. kWh = (watts × hours) ÷ 1,000.'],
  ['fc-3ph-power', 'Three-phase power formula?', 'Formulas', 'P = 1.732 × V × I × PF (line-to-line volts).'],
  ['fc-240-from-120', '120/240 V home: voltage hot-to-hot / hot-to-neutral?', 'Formulas', '240 V hot-to-hot, 120 V from either hot to neutral.'],

  // Sizes & ratings
  ['fc-14awg', '14 AWG copper → max breaker?', 'Sizes & Ratings', '15 A. The 240.4(D) small-conductor cap, even though 90 °C ampacity is 25 A.', 'NEC 240.4(D)'],
  ['fc-12awg', '12 AWG copper → max breaker?', 'Sizes & Ratings', '20 A (240.4(D) cap). 75 °C ampacity is 25 A.', 'NEC 240.4(D)'],
  ['fc-10awg', '10 AWG copper → max breaker?', 'Sizes & Ratings', '30 A (240.4(D) cap). 75 °C ampacity is 35 A.', 'NEC 240.4(D)'],
  ['fc-8awg-amp', '8 AWG copper ampacity at 75 °C?', 'Sizes & Ratings', '50 A.', 'NEC Table 310.16'],
  ['fc-6awg-amp', '6 AWG copper ampacity at 75 °C?', 'Sizes & Ratings', '65 A — so a 60 A breaker is the largest standard size at or under it.', 'NEC Table 310.16'],
  ['fc-4-0-al', '4/0 aluminum ampacity at 75 °C?', 'Sizes & Ratings', '180 A. Classic 200 A residential service conductor (with 83% rule).', 'NEC Table 310.16'],
  ['fc-gfci-ma', 'GFCI trip level?', 'Sizes & Ratings', 'About 5 mA of leakage to ground (trips between 4–6 mA), in a fraction of a second.', 'NEC 210.8'],
  ['fc-conduit-fill', 'Conduit fill limits: 1 / 2 / 3+ conductors?', 'Sizes & Ratings', '53% / 31% / 40% of the conduit’s internal area.', 'NEC Ch. 9, Table 1'],
  ['fc-box-fill-12', 'Box-fill allowance for 12 AWG?', 'Sizes & Ratings', '2.25 in³ per conductor. (14 AWG = 2.0, 10 AWG = 2.5.)', 'NEC Table 314.16(B)'],
  ['fc-device-fill', 'Box fill: a receptacle/switch counts as?', 'Sizes & Ratings', 'Two conductor allowances, based on the largest conductor on the device.', 'NEC 314.16(B)(4)'],
  ['fc-vd-guidance', 'Voltage-drop guidance: branch / total?', 'Sizes & Ratings', '≤3% on a branch circuit or feeder, ≤5% total from service to outlet. Guidance, not a hard rule.', 'NEC 210.19(A) Info. Note'],

  // Colors & identification
  ['fc-neutral-color', 'Neutral conductor identification?', 'Colors', 'White or gray insulation (or white/gray marking on larger sizes).', 'NEC 200.6'],
  ['fc-ground-color', 'Equipment ground identification?', 'Colors', 'Green, green/yellow stripe, or bare. Never use it as a neutral.', 'NEC 250.119'],
  ['fc-208-colors', '208Y/120 V hot colors (convention)?', 'Colors', 'Black, red, blue. Neutral white, ground green.'],
  ['fc-480-colors', '480Y/277 V hot colors (convention)?', 'Colors', 'Brown, orange, yellow. Neutral usually gray, ground green.'],
  ['fc-high-leg', 'High leg (4-wire delta) marking?', 'Colors', 'Orange insulation or orange marking at terminations. ~208 V to neutral — the leg that bites.', 'NEC 110.15'],
  ['fc-switch-loop', 'White wire in a switch loop means?', 'Colors', 'It may be a hot (re-identified), not a neutral. Test before you trust — older switch loops often have no neutral in the box.'],

  // Code navigation
  ['fc-art-100', 'NEC Article 100?', 'Code Navigation', 'Definitions. Start here when a code word has a specific legal meaning.'],
  ['fc-art-210', 'NEC Article 210?', 'Code Navigation', 'Branch circuits — GFCI/AFCI locations, receptacle spacing, required circuits.'],
  ['fc-art-240', 'NEC Article 240?', 'Code Navigation', 'Overcurrent protection — breakers, fuses, standard sizes, small-conductor caps.'],
  ['fc-art-250', 'NEC Article 250?', 'Code Navigation', 'Grounding and bonding. The article behind the green wire.'],
  ['fc-art-310', 'NEC Article 310?', 'Code Navigation', 'Conductors — ampacity Table 310.16 lives here.'],
  ['fc-art-314', 'NEC Article 314?', 'Code Navigation', 'Boxes — box fill (314.16) and box installation.'],
  ['fc-art-430', 'NEC Article 430?', 'Code Navigation', 'Motors — FLA tables, overloads, disconnects.'],
  ['fc-ch9', 'NEC Chapter 9?', 'Code Navigation', 'Tables: conduit fill, conductor areas, circular mils. Your calculator’s source data.'],

  // Safety
  ['fc-live-dead-live', 'Live-dead-live testing?', 'Safety', 'Prove your tester on a known live source, test the circuit dead, prove the tester again. Never skip step 1 or 3.'],
  ['fc-loto', 'Lockout/tagout in one line?', 'Safety', 'Lock the energy source off, tag it with your name, then verify zero energy before touching conductors.'],
  ['fc-cat-rating', 'Meter CAT rating means?', 'Safety', 'The transient-voltage environment the meter can survive. CAT III for panel work; a cheap CAT I meter on a service is a hazard.'],
  ['fc-arc-flash', 'Arc flash in one line?', 'Safety', 'An explosive electrical fault that can vaporize metal and burn at a distance — PPE and de-energizing are the defense.'],
  ['fc-one-hand', 'Why keep one hand in your pocket near live parts?', 'Safety', 'So current can’t cross your chest hand-to-hand through your heart if you make contact. Best practice is still: de-energize.'],
];

export const DEDICATED_FLASHCARDS: Flashcard[] = ROWS.map(
  ([id, front, category, back, necRef]) => ({ id, front, category, back, necRef }),
);
