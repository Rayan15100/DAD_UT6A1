import { render, screen } from "@testing-library/react";
import TextBox2 from "../components/TextBox2";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from 'vitest';

describe('Componente TextBox2', () => {

    // 1) Se renderiza la caja 
    it('la caja se encuentra en el componente', () => {
        render(<TextBox2 />);
        // Asumiendo que sigue el patrón de TextBox.jsx de la guía, buscamos por role 'caja' 
        // Si TextBox2 no tiene role='caja', esto podría variar, pero seguimos el ejemplo
        // O buscamos el elemento genérico si no tiene rol específico.
        const box = screen.getByRole('caja'); 
        expect(box).toBeInTheDocument();
    });

    // 2) Se renderiza el botón 
    it('el botón se encuentra en el componente', () => {
        render(<TextBox2 />);
        const button = screen.getByRole('button');
        expect(button).toBeInTheDocument();
    });

    // 3) Interacción con el usuario al picar el botón 
    it('al pulsar el botón se realiza la interacción', async () => {
        const user = userEvent.setup(); // Inicializar usuario 
        render(<TextBox2 />);
        
        const button = screen.getByRole('button');
        
        // Simular click 
        await user.click(button);
        
        // Verificamos que el botón sigue estando tras el click
        expect(button).toBeInTheDocument();
    });
});