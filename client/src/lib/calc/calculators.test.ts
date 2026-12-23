import { describe, expect, it } from 'vitest';
import {
  boxFill,
  conduitFill,
  largestBoxFillSizeId,
  ohmsLaw,
  voltageDrop,
  wireSizing,
} from './calculators';

describe("Ohm's law & power wheel", () => {
  it('V + I → R, P (120 V, 10 A)', () => {
    const { value } = ohmsLaw({ volts: 120, amps: 10 });
    expect(value.ohms).toBeCloseTo(12);
    expect(value.watts).toBeCloseTo(1200);
  });
  it('V + P → I, R (12 V, 24 W)', () => {
    const { value } = ohmsLaw({ volts: 12, watts: 24 });
    expect(value.amps).toBeCloseTo(2);
    expect(value.ohms).toBeCloseTo(6);
  });
  it('R + P → V, I (10 Ω, 1000 W)', () => {
    const { value } = ohmsLaw({ ohms: 10, watts: 1000 });
    expect(value.volts).toBeCloseTo(100);
    expect(value.amps).toBeCloseTo(10);
  });
  it('I + R → V, P (5 A, 24 Ω)', () => {
    const { value } = ohmsLaw({ amps: 5, ohms: 24 });
    expect(value.volts).toBeCloseTo(120);
    expect(value.watts).toBeCloseTo(600);
  });
  it('rejects anything but exactly two inputs', () => {
    expect(() => ohmsLaw({ volts: 120 })).toThrow();
    expect(() => ohmsLaw({ volts: 120, amps: 10, ohms: 12 })).toThrow();
    expect(() => ohmsLaw({ volts: 0, amps: 10 })).toThrow();
  });
});

describe('voltage drop', () => {
  it('120 V, 20 A, 100 ft, 12 AWG Cu single-phase ≈ 7.9 V (6.6%)', () => {
    const { value } = voltageDrop({
      material: 'copper', sizeId: '12', lengthFt: 100, amps: 20, volts: 120, phase: 1,
    });
    expect(value.dropVolts).toBeCloseTo(7.9, 1);
    expect(value.dropPercent).toBeCloseTo(6.58, 1);
    expect(value.within5).toBe(false);
    // 8 AWG Cu: 2·12.9·20·100/16510 = 3.13 V = 2.6% ✓; 10 AWG = 4.14% ✗
    expect(value.minSizeFor3Percent).toBe('8 AWG');
  });
  it('240 V, 30 A, 150 ft, 10 AWG Cu ≈ 11.2 V (4.7%)', () => {
    const { value } = voltageDrop({
      material: 'copper', sizeId: '10', lengthFt: 150, amps: 30, volts: 240, phase: 1,
    });
    expect(value.dropVolts).toBeCloseTo(11.18, 1);
    expect(value.within3).toBe(false);
    expect(value.within5).toBe(true);
  });
  it('208 V three-phase, 50 A, 200 ft, 6 AWG Cu ≈ 8.5 V (4.1%)', () => {
    const { value } = voltageDrop({
      material: 'copper', sizeId: '6', lengthFt: 200, amps: 50, volts: 208, phase: 3,
    });
    expect(value.dropVolts).toBeCloseTo(8.51, 1);
    expect(value.dropPercent).toBeCloseTo(4.09, 1);
  });
  it('aluminum drops more: 120 V, 15 A, 50 ft, 12 AWG Al ≈ 4.9 V', () => {
    const { value } = voltageDrop({
      material: 'aluminum', sizeId: '12', lengthFt: 50, amps: 15, volts: 120, phase: 1,
    });
    expect(value.dropVolts).toBeCloseTo(4.87, 1);
  });
  it('rejects non-positive inputs', () => {
    expect(() =>
      voltageDrop({ material: 'copper', sizeId: '12', lengthFt: 0, amps: 20, volts: 120, phase: 1 }),
    ).toThrow();
  });
});

describe('conduit fill', () => {
  it('nine 12 AWG THHN fit 1/2" EMT at 40% (the classic max)', () => {
    const { value } = conduitFill({
      conduitType: 'EMT', conduitSize: '1/2"',
      conductors: [{ sizeId: '12', count: 9 }],
    });
    expect(value.fillPercent).toBeCloseTo(39.4, 0);
    expect(value.allowedPercent).toBe(40);
    expect(value.pass).toBe(true);
  });
  it('ten 12 AWG THHN overfill 1/2" EMT; recommends 3/4"', () => {
    const { value } = conduitFill({
      conduitType: 'EMT', conduitSize: '1/2"',
      conductors: [{ sizeId: '12', count: 10 }],
    });
    expect(value.pass).toBe(false);
    expect(value.minConduitSize).toBe('3/4"');
  });
  it('two conductors use the 31% rule', () => {
    const { value } = conduitFill({
      conduitType: 'EMT', conduitSize: '3/4"',
      conductors: [{ sizeId: '6', count: 2 }],
    });
    expect(value.allowedPercent).toBe(31);
    expect(value.fillPercent).toBeCloseTo(19.0, 0);
    expect(value.pass).toBe(true);
  });
  it('one conductor uses the 53% rule', () => {
    const { value } = conduitFill({
      conduitType: 'EMT', conduitSize: '1"',
      conductors: [{ sizeId: '4/0', count: 1 }],
    });
    expect(value.allowedPercent).toBe(53);
    expect(value.pass).toBe(true);
  });
  it('mixed sizes add up', () => {
    const { value } = conduitFill({
      conduitType: 'PVC40', conduitSize: '1"',
      conductors: [
        { sizeId: '6', count: 3 },
        { sizeId: '10', count: 1 },
      ],
    });
    // 3×0.0507 + 0.0211 = 0.1732 in²; 0.1732/0.832 = 20.8%
    expect(value.conductorArea).toBeCloseTo(0.1732, 4);
    expect(value.fillPercent).toBeCloseTo(20.8, 0);
    expect(value.pass).toBe(true);
  });
});

describe('box fill (NEC 314.16)', () => {
  it('two 12/2 cables + device + clamps = 18.0 in³ (overflows a 14 in³ box)', () => {
    const input = {
      conductors: [{ sizeId: '12', count: 4 }],
      groundCount: 2, groundSizeId: '12',
      deviceCount: 1, deviceSizeId: '12',
      internalClamps: true, fixtureSupports: 0,
    };
    const small = boxFill({ ...input, boxVolume: 14 });
    expect(small.value.requiredVolume).toBeCloseTo(18.0);
    expect(small.value.pass).toBe(false);
    const exact = boxFill({ ...input, boxVolume: 18 });
    expect(exact.value.pass).toBe(true);
    expect(exact.value.remaining).toBeCloseTo(0);
  });
  it('14 AWG switch box: 2 conductors + ground + device = 10 in³', () => {
    const { value } = boxFill({
      conductors: [{ sizeId: '14', count: 2 }],
      groundCount: 1, groundSizeId: '14',
      deviceCount: 1, deviceSizeId: '14',
      internalClamps: false, fixtureSupports: 0, boxVolume: 12.5,
    });
    expect(value.requiredVolume).toBeCloseTo(10.0);
    expect(value.pass).toBe(true);
  });
  it('more than 4 grounds add quarter allowances (2020+ rule)', () => {
    const { value } = boxFill({
      conductors: [{ sizeId: '12', count: 2 }],
      groundCount: 6, groundSizeId: '12',
      deviceCount: 0, deviceSizeId: '12',
      internalClamps: false, fixtureSupports: 0, boxVolume: 30,
    });
    // 2×2.25 + (2.25 + 2×0.5625) = 4.5 + 3.375 = 7.875
    expect(value.requiredVolume).toBeCloseTo(7.875);
  });
  it('mixed sizes: 2×12 AWG + 2×14 AWG, largest-size clamps/grounds/device', () => {
    const { value, steps } = boxFill({
      conductors: [
        { sizeId: '12', count: 2 },
        { sizeId: '14', count: 2 },
      ],
      groundCount: 2, groundSizeId: '12',
      deviceCount: 1, deviceSizeId: '12',
      internalClamps: true, fixtureSupports: 0, boxVolume: 18,
    });
    // 2×2.25 + 2×2.00 + 2.25 grounds + 2×2.25 device + 2.25 clamps = 17.50
    expect(value.requiredVolume).toBeCloseTo(17.5);
    expect(value.pass).toBe(true);
    expect(steps.some((s) => s.includes('12 AWG'))).toBe(true);
    expect(steps.some((s) => s.includes('14 AWG'))).toBe(true);
    expect(largestBoxFillSizeId([{ sizeId: '14', count: 2 }, { sizeId: '12', count: 2 }])).toBe('12');
    expect(largestBoxFillSizeId([{ sizeId: '14', count: 0 }])).toBe('12');
  });
  it('rejects sizes outside 14–6 AWG allowances', () => {
    expect(() =>
      boxFill({
        conductors: [{ sizeId: '4', count: 2 }],
        groundCount: 0, groundSizeId: '12',
        deviceCount: 0, deviceSizeId: '12',
        internalClamps: false, fixtureSupports: 0, boxVolume: 30,
      }),
    ).toThrow();
  });
});

describe('wire & breaker sizing', () => {
  it('16 A continuous → 20 A design → 12 AWG Cu, 20 A breaker', () => {
    const { value } = wireSizing({
      loadAmps: 16, continuous: true, material: 'copper', terminationTemp: 75,
    });
    expect(value.designAmps).toBeCloseTo(20);
    expect(value.sizeLabel).toBe('12 AWG');
    expect(value.breakerAmps).toBe(20);
  });
  it('20 A non-continuous cannot use 14 AWG (240.4(D) cap) → 12 AWG', () => {
    const { value } = wireSizing({
      loadAmps: 20, continuous: false, material: 'copper', terminationTemp: 75,
    });
    expect(value.sizeLabel).toBe('12 AWG');
    expect(value.breakerAmps).toBe(20);
  });
  it('24 A continuous → 30 A design → 10 AWG Cu, 30 A breaker', () => {
    const { value } = wireSizing({
      loadAmps: 24, continuous: true, material: 'copper', terminationTemp: 75,
    });
    expect(value.sizeLabel).toBe('10 AWG');
    expect(value.breakerAmps).toBe(30);
  });
  it('40 A continuous → 50 A design → 8 AWG Cu (50 A @ 75 °C), 50 A breaker', () => {
    const { value } = wireSizing({
      loadAmps: 40, continuous: true, material: 'copper', terminationTemp: 75,
    });
    expect(value.sizeLabel).toBe('8 AWG');
    expect(value.ampacity).toBe(50);
    expect(value.breakerAmps).toBe(50);
  });
  it('60 °C terminations force a bigger wire: 50 A → 6 AWG Cu', () => {
    const { value } = wireSizing({
      loadAmps: 50, continuous: false, material: 'copper', terminationTemp: 60,
    });
    // 8 AWG is only 40 A @ 60 °C; 6 AWG is 55 A.
    expect(value.sizeLabel).toBe('6 AWG');
    expect(value.breakerAmps).toBe(50);
  });
  it('aluminum: 100 A non-continuous @ 75 °C → 1 AWG Al, 100 A breaker', () => {
    const { value } = wireSizing({
      loadAmps: 100, continuous: false, material: 'aluminum', terminationTemp: 75,
    });
    expect(value.sizeLabel).toBe('1 AWG');
    expect(value.ampacity).toBe(100);
    expect(value.breakerAmps).toBe(100);
  });
});
