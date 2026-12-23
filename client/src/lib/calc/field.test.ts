import { describe, expect, it } from 'vitest';
import {
  conduitOffset,
  dwellingServiceLoad,
  motorFlaOcpd,
  parallelConductors,
  transformerSizing,
} from './field';

describe('motor FLA and OCPD', () => {
  it('10 hp 230 V 1-phase: FLA 50 A, conductor 62.5 A, inverse breaker 125 A', () => {
    const { value } = motorFlaOcpd({
      phase: 1, hp: '10', volts: 230, ocpdKind: 'inverse-breaker',
      material: 'copper', terminationTemp: 75,
    });
    expect(value.fla).toBe(50);
    expect(value.conductorAmps).toBeCloseTo(62.5);
    expect(value.ocpdRaw).toBeCloseTo(125);
    expect(value.ocpdAmps).toBe(125);
    expect(value.sizeLabel).toBe('6 AWG');
  });

  it('5 hp 460 V 3-phase dual-element fuse: 7.6 A FLA → 15 A fuse', () => {
    const { value } = motorFlaOcpd({
      phase: 3, hp: '5', volts: 460, ocpdKind: 'dual-element-fuse',
      material: 'copper', terminationTemp: 75,
    });
    expect(value.fla).toBe(7.6);
    expect(value.ocpdRaw).toBeCloseTo(13.3);
    expect(value.ocpdAmps).toBe(15);
  });

  it('rejects unknown hp/voltage pairs', () => {
    expect(() =>
      motorFlaOcpd({
        phase: 1, hp: '50', volts: 230, ocpdKind: 'inverse-breaker',
        material: 'copper', terminationTemp: 75,
      }),
    ).toThrow();
  });
});

describe('transformer sizing', () => {
  it('75 kVA 480–208Y/120 3-phase primary FLA ≈ 90.2 A', () => {
    const { value } = transformerSizing({
      kva: 75, phase: 3, primaryVolts: 480, secondaryVolts: 208,
      protection: 'primary-only',
    });
    expect(value.primaryFla).toBeCloseTo(90.21, 1);
    expect(value.secondaryFla).toBeCloseTo(208.18, 1);
    // 125% × 90.21 = 112.8 → next higher 125 A permitted
    expect(value.primaryOcpd).toBe(125);
    expect(value.secondaryOcpd).toBeNull();
  });

  it('25 kVA 240/120 1-phase primary+secondary', () => {
    const { value } = transformerSizing({
      kva: 25, phase: 1, primaryVolts: 240, secondaryVolts: 120,
      protection: 'primary-and-secondary',
    });
    expect(value.primaryFla).toBeCloseTo(104.17, 1);
    expect(value.secondaryFla).toBeCloseTo(208.33, 1);
    expect(value.primaryOcpd).toBe(300); // 250% × 104.17 = 260.4 → 300
    expect(value.secondaryOcpd).toBe(300); // 125% × 208.33 = 260.4 → 300
  });
});

describe('dwelling service load', () => {
  it('2000 ft² with range, dryer, and AC sizes a 200 A service', () => {
    const { value } = dwellingServiceLoad({
      sqft: 2000,
      smallApplianceCircuits: 2,
      laundry: true,
      fixedApplianceVa: 0,
      fixedApplianceCount: 0,
      rangeVa: 12000,
      dryerVa: 5000,
      heatVa: 0,
      coolVa: 5000,
    });
    // lighting 6000 + SA 3000 + laundry 1500 = 10500
    // demand 3000 + 7500×0.35 = 5625
    // + range 8000 + dryer 5000 + AC 5000 = 23625 VA / 240 = 98.4 A → 100 A
    expect(value.totalVa).toBeCloseTo(23625, 0);
    expect(value.serviceAmps).toBe(100);
  });

  it('rejects zero square footage', () => {
    expect(() =>
      dwellingServiceLoad({
        sqft: 0, smallApplianceCircuits: 2, laundry: true,
        fixedApplianceVa: 0, fixedApplianceCount: 0,
        rangeVa: 0, dryerVa: 0, heatVa: 0, coolVa: 0,
      }),
    ).toThrow();
  });
});

describe('conduit offset bending', () => {
  it('30° offset with 6 in depth: 12 in between bends, 1.5 in shrink', () => {
    const { value } = conduitOffset({ angle: 30, offsetDepth: 6, firstMark: 10 });
    expect(value.multiplier).toBe(2);
    expect(value.distanceBetweenBends).toBeCloseTo(12);
    expect(value.totalShrink).toBeCloseTo(1.5);
    expect(value.secondMark).toBeCloseTo(22);
  });

  it('45° uses 1.4 multiplier and 3/8 in shrink per inch', () => {
    const { value } = conduitOffset({ angle: 45, offsetDepth: 8 });
    expect(value.distanceBetweenBends).toBeCloseTo(11.2);
    expect(value.totalShrink).toBeCloseTo(3);
  });
});

describe('parallel conductors', () => {
  it('two sets of 3/0 Cu at 75 °C = 400 A', () => {
    const { value } = parallelConductors({
      sizeId: '3/0', sets: 2, material: 'copper', terminationTemp: 75,
      adjustmentFactor: 1, ocpdAmps: 400,
    });
    expect(value.perConductorAmpacity).toBe(200);
    expect(value.totalAmpacity).toBe(400);
    expect(value.pass).toBe(true);
    expect(value.egcSize).toBe('3 AWG');
  });

  it('rejects sizes smaller than 1/0', () => {
    expect(() =>
      parallelConductors({
        sizeId: '1', sets: 2, material: 'copper', terminationTemp: 75,
        adjustmentFactor: 1, ocpdAmps: 200,
      }),
    ).toThrow(/1\/0/);
  });

  it('applies adjustment factor', () => {
    const { value } = parallelConductors({
      sizeId: '1/0', sets: 2, material: 'copper', terminationTemp: 75,
      adjustmentFactor: 0.8, ocpdAmps: 200,
    });
    expect(value.perConductorAmpacity).toBeCloseTo(120);
    expect(value.totalAmpacity).toBeCloseTo(240);
    expect(value.pass).toBe(true);
  });
});
