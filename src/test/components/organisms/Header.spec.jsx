
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';

import Header from '../../../components/organisms/Header';
import { AuthProvider } from '../../../context/AuthContext.jsx';

function MostrarUbicacion() {
    const location = useLocation();

    return (
        <div data-testid="ubicacion">
            {location.pathname + location.search}
        </div>
    );
}

describe('Header Component', () => {

    beforeEach(() => {
        spyOn(window, 'fetch').and.callFake(async () => {
            return new Response(null, {
                status: 401
            });
        });
    });

    const renderHeader = async () => {
        const resultado = render(
            <MemoryRouter initialEntries={['/']}>
                <AuthProvider>
                    <Header />
                    <MostrarUbicacion />
                </AuthProvider>
            </MemoryRouter>
        );

        await screen.findByText('Cuenta');

        return resultado;
    };

    it('renderiza correctamente el logo y los enlaces de navegación', async () => {
        await renderHeader();

        const logo = screen.getByAltText('Bergen Perfumes');
        const inicio = screen.getByText('Inicio');
        const catalogo = screen.getByText('Catálogo');

        expect(logo).toBeTruthy();
        expect(inicio.getAttribute('href')).toBe('/');
        expect(catalogo.getAttribute('href')).toBe('/catalogo');
    });

    it('abre y cierra el menú de navegación', async () => {
        const { container } = await renderHeader();

        const botonMenu = container.querySelector('.header-boton-menu');
        const navegacion = container.querySelector('.header-navegacion');
        const acciones = container.querySelector('.header-acciones');

        expect(
            navegacion.classList.contains('header-navegacion-abierta')
        ).toBe(false);

        fireEvent.click(botonMenu);

        expect(
            navegacion.classList.contains('header-navegacion-abierta')
        ).toBe(true);

        expect(
            acciones.classList.contains('header-acciones-abiertas')
        ).toBe(true);

        fireEvent.click(botonMenu);

        expect(
            navegacion.classList.contains('header-navegacion-abierta')
        ).toBe(false);

        expect(
            acciones.classList.contains('header-acciones-abiertas')
        ).toBe(false);
    });

    it('navega al catálogo al buscar un producto', async () => {
        const { container } = await renderHeader();

        const buscador = container.querySelector('.header-buscador input');

        fireEvent.change(buscador, {
            target: { value: 'Polo Blue' }
        });

        const formulario = buscador.closest('form');

        fireEvent.submit(formulario);

        expect(
            screen.getByTestId('ubicacion').textContent
        ).toBe('/catalogo?buscar=Polo%20Blue');
    });

    it('permite navegar al catálogo mediante React Router', async () => {
        await renderHeader();

        fireEvent.click(
            screen.getByText('Catálogo')
        );

        expect(
            screen.getByTestId('ubicacion').textContent
        ).toBe('/catalogo');
    });

});
