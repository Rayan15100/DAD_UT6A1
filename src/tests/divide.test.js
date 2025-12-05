import { describe, it, expect } from 'vitest';
import divide from '../helper/divide'; // Importación de la función

describe('Tests de la función divide', () => {

    // 1. Comprobar que el tipo que devuelve es un número 
    it('debe devolver un número', () => {
        const result = divide(10, 2);
        expect(typeof result).toBe('number');
    });

    // 2. Comprobar que si entra una string devuelve null 
    it('debe devolver null si entra una string', () => {
        const result = divide(10, 'hola');
        expect(result).toBe(null);
    });

    // 3. Comprobar la división de 10 y 2 (debe dar 5) 
    it('la división de 10 y 2 debe ser 5', () => {
        expect(divide(10, 2)).toBe(5);
    });

    // 4. Comprobar la división de 10 y 4 (debe dar 2.5)
    it('la división de 10 y 4 debe ser 2.5', () => {
        expect(divide(10, 4)).toBe(2.5);
    });

    // 5. Comprobar división por 0 devuelve null 
    it('la división de cualquier número por 0 devuelve null', () => {
        expect(divide(5, 0)).toBe(null);
    });
});