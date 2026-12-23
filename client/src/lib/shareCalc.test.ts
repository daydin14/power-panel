import { describe, expect, it } from 'vitest';
import { calcSharePath, decodeCalcQuery, encodeCalcQuery } from './shareCalc';

describe('calculator share links', () => {
  it('round-trips inputs through a query string', () => {
    const inputs = { sizeId: '12', length: '100', amps: '20', phase: '1' };
    const encoded = encodeCalcQuery(inputs);
    expect(decodeCalcQuery(encoded)).toEqual(inputs);
    expect(calcSharePath('voltage-drop', inputs)).toBe(
      '/load-calc/voltage-drop?sizeId=12&length=100&amps=20&phase=1',
    );
  });

  it('skips empty values and accepts a leading ?', () => {
    expect(encodeCalcQuery({ a: '1', b: '' })).toBe('a=1');
    expect(decodeCalcQuery('?hp=10&volts=230')).toEqual({ hp: '10', volts: '230' });
  });
});
