import { render, screen } from "@testing-library/react";
import FormUsuario from "../components/FormUsuario";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from 'vitest';

describe('Componente FormUsuario', () => {

    // a) Comprueba que se renderiza el botón
    it('se renderiza el botón', () => {
        render(<FormUsuario />);
        const button = screen.getByRole('button');
        expect(button).toBeInTheDocument();
    });

    // b) Comprueba que se renderiza el campo de texto
    it('se renderiza el campo de texto', () => {
        render(<FormUsuario />);
        // Los TextField suelen tener role 'textbox' 
        const textField = screen.getByRole('textbox');
        expect(textField).toBeInTheDocument();
    });

    // c) Comprueba que se renderiza la cabecera de nivel 2 
    it('se renderiza la cabecera h2', () => {
        render(<FormUsuario />);
        const header = screen.getByRole('heading', { level: 2 });
        expect(header).toBeInTheDocument();
    });

    // d) Comprobar interacción: escribir y borrar al clicar
    it('cuando el usuario escribe y pica el botón se borra el texto', async () => {
        // 1. Inicializar userEvent 
        const user = userEvent.setup();
        
        render(<FormUsuario />);
        
        const textField = screen.getByRole('textbox');
        const button = screen.getByRole('button');

        // 2. Simular que el usuario borra el campo de texto (clear) 
        await user.clear(textField);

        // 3. Simular que el usuario escribe algo (type)
        await user.type(textField, 'Nombre');
        
        // (Opcional) Verificar que se escribió antes de borrar
        expect(textField).toHaveValue('Nombre');

        // 4. Simular que el usuario pica el botón (click)
        await user.click(button);

        // Verificamos que el campo está vacío tras el click
        expect(textField).toHaveValue('');
    });
});