
import {
    render,
    screen,
    fireEvent,
    waitFor
} from '@testing-library/react';

import { MemoryRouter } from 'react-router-dom';
import MenuCuenta from '../../../components/molecules/MenuCuenta';

describe('MenuCuenta Component', () => {

    const usuario = {
        idUsuario: 1,
        correo: 'usuario@bergen.com'
    };

    const renderMenu = (propiedades = {}) => {
        return render(
            <MemoryRouter>
                <MenuCuenta
                    usuario={usuario}
                    cargando={false}
                    esAdmin={false}
                    esCliente={false}
                    onNavegar={() => {}}
                    onCerrarSesion={async () => {}}
                    {...propiedades}
                />
            </MemoryRouter>
        );
    };

    it('muestra el enlace de acceso para invitados', () => {
        renderMenu({
            usuario: null
        });

        expect(
            screen.getByRole('link', {
                name: 'Cuenta'
            }).getAttribute('href')
        ).toBe('/login');
    });

    it('muestra el panel administrativo únicamente al administrador', () => {
        renderMenu({
            esAdmin: true
        });

        fireEvent.click(
            screen.getByRole('button', {
                name: 'Mi cuenta'
            })
        );

        expect(
            screen.getByText('Panel administrativo')
        ).toBeTruthy();

        expect(
            screen.queryByText('Mis pedidos')
        ).toBeNull();
    });

    it('muestra Mis pedidos al cliente', () => {
        const mockNavegar = jasmine.createSpy('onNavegar');

        renderMenu({
            esCliente: true,
            onNavegar: mockNavegar
        });

        fireEvent.click(
            screen.getByRole('button', {
                name: 'Mi cuenta'
            })
        );

        expect(
            screen.queryByText('Panel administrativo')
        ).toBeNull();

        fireEvent.click(
            screen.getByText('Mis pedidos')
        );

        expect(mockNavegar).toHaveBeenCalledWith('/mis-pedidos');
    });

    it('ejecuta la acción de cerrar sesión', async () => {
        const mockCerrarSesion = jasmine
            .createSpy('onCerrarSesion')
            .and.callFake(async () => {});

        renderMenu({
            esCliente: true,
            onCerrarSesion: mockCerrarSesion
        });

        fireEvent.click(
            screen.getByRole('button', {
                name: 'Mi cuenta'
            })
        );

        fireEvent.click(
            screen.getByText('Cerrar sesión')
        );

        await waitFor(() => {
            expect(
                screen.queryByText('Cerrar sesión')
            ).toBeNull();
        });

        expect(mockCerrarSesion).toHaveBeenCalledTimes(1);
    });

});
