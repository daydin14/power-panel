import type { CalculatorMeta } from '../lib/types';

export const CALCULATORS: CalculatorMeta[] = [
  {
    id: 'ohms-law',
    title: "Ohm's Law & Power Wheel",
    summary: 'Enter any two of volts, amps, ohms, watts — get all four.',
    necRefs: [],
  },
  {
    id: 'voltage-drop',
    title: 'Voltage Drop',
    summary: 'Drop in volts and percent for a run, with 3%/5% guidance and minimum size.',
    necRefs: ['NEC 210.19(A) Info. Note', 'NEC 215.2(A) Info. Note'],
  },
  {
    id: 'conduit-fill',
    title: 'Conduit Fill',
    summary: 'Mixed conductors in EMT, PVC, or rigid — 53/31/40% fill rules.',
    necRefs: ['NEC Ch. 9, Table 1', 'NEC Ch. 9, Tables 4 & 5'],
  },
  {
    id: 'box-fill',
    title: 'Box Fill',
    summary: 'Required box volume from conductors, devices, clamps, and grounds.',
    necRefs: ['NEC 314.16'],
  },
  {
    id: 'wire-sizing',
    title: 'Wire & Breaker Sizing',
    summary: 'Load amps → conductor size and breaker, with continuous-load 125% rule.',
    necRefs: ['NEC Table 310.16', 'NEC 210.20(A)', 'NEC 240.4(D)', 'NEC 240.6(A)'],
  },
  {
    id: 'motor-fla',
    title: 'Motor FLA & Overcurrent Protection',
    summary: 'Table FLA, 125% conductor sizing, and branch-circuit OCPD.',
    necRefs: ['NEC Table 430.248', 'NEC Table 430.250', 'NEC 430.22', 'NEC 430.52'],
  },
  {
    id: 'transformer',
    title: 'Transformer Sizing & OCPD',
    summary: 'Single- and three-phase FLA plus primary/secondary OCPD guidance.',
    necRefs: ['NEC 450.3(B)'],
  },
  {
    id: 'dwelling-load',
    title: 'Dwelling Service Load',
    summary: 'NEC 220 lighting, appliances, range, dryer, HVAC, and service size.',
    necRefs: ['NEC Article 220'],
  },
  {
    id: 'conduit-offset',
    title: 'Conduit Bending Offsets',
    summary: 'Multiplier, distance between bends, shrink, and mark layout.',
    necRefs: [],
  },
  {
    id: 'parallel-conductors',
    title: 'Parallel Conductor Check',
    summary: '1/0 minimum, derated ampacity, total sets, and EGC note.',
    necRefs: ['NEC 310.10(G)', 'NEC Table 250.122'],
  },
];

export const calculatorById = (id: string) => CALCULATORS.find((c) => c.id === id);
