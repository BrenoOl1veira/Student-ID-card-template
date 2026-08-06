import { describe, expect, it } from 'vitest';
import { cpfMask, dateMask, formatDate } from './masks';
describe('masks', () => { it('formats CPF', () => expect(cpfMask('12345678909')).toBe('123.456.789-09')); it('formats date', () => expect(dateMask('01012000')).toBe('01/01/2000')); it('handles incomplete dates safely', () => expect(formatDate('03/03')).toBe('—')); });
