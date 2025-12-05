import { describe, it, expect } from 'vitest';
import isapple from '../helper/isapple';

describe('Tests de la función isapple', () => {

    // I. Comprobar que devuelve un boolean 
    it('debe devolver un resultado de tipo boolean', () => {
        const result = isapple('manzana');
        expect(typeof result).toBe('boolean');
    });

    // II. Comprobar si entra manzana devuelve true 
    it('debe devolver true si entra la string manzana', () => {
        expect(isapple('manzana')).toBe(true);
    });

    // III. Comprobar si entra algo distinto devuelve false
    it('debe devolver false si no es manzana', () => {
        expect(isapple('pera')).toBe(false);
    });
});