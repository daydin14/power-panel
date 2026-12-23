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
];

export const calculatorById = (id: string) => CALCULATORS.find((c) => c.id === id);
