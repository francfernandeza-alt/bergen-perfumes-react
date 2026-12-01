
import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';

import ProductosVendedor from '../../../pages/vendedor/ProductosVendedor';

import {
    simularFetch,
    solicitudes,
    conEstado,
    productoDTO
} from '../../utils/fetchSimulado';

describe('ProductosVendedor Component', () => {

    const productosBackend = [
        productoDTO(),
        productoDTO({
            idProducto: 2,
            nombre: 'Versace Eros',
            idMarca: 4,
            nombreMarca: 'Versace'
        })
    ];

    const renderPagina = () => render(
        <MemoryRouter initialEntries={['/vendedor/productos']}>
            <Routes>
                <Route
                    path="/vendedor/productos"
                    element={<ProductosVendedor />}
                />

                <Route
                    path="/vendedor/productos/:id"
                    element={<h1>Detalle del producto</h1>}
                />
            </Routes>
        </MemoryRouter>
    );


    it('muestra los productos del backend en modo solo lectura', async () => {
        const espia = simularFetch({
            'GET /api/v2/productos': productosBackend
        });

        renderPagina();

        expect(screen.getByText('Cargando productos...')).toBeTruthy();

        expect(await screen.findByText('Polo Blue')).toBeTruthy();
        expect(screen.getByText('Versace Eros')).toBeTruthy();
        expect(screen.getByText('Catálogo de productos')).toBeTruthy();

        expect(screen.queryByRole('button', { name: 'Agregar producto' })).toBeNull();
        expect(screen.queryByRole('button', { name: 'Editar' })).toBeNull();
        expect(screen.queryByRole('button', { name: 'Desactivar' })).toBeNull();

        // Solo consulta: no se envía ninguna solicitud que modifique datos
        expect(
            solicitudes(espia).every((s) => s.metodo === 'GET')
        ).toBeTrue();
    });


    it('navega al detalle del producto', async () => {
        simularFetch({
            'GET /api/v2/productos': productosBackend
        });

        renderPagina();

        const fila = (await screen.findByText('Polo Blue')).closest('tr');

        fireEvent.click(within(fila).getByRole('button', { name: 'Ver detalle' }));

        expect(screen.getByText('Detalle del producto')).toBeTruthy();
    });


    it('muestra un error si el backend falla y permite reintentar', async () => {
        let intentos = 0;

        simularFetch({
            'GET /api/v2/productos': () => {
                intentos++;
                return intentos === 1
                    ? conEstado(500)
                    : productosBackend;
            }
        });

        renderPagina();

        expect(
            await screen.findByText('No se pudieron cargar los productos.')
        ).toBeTruthy();

        fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));

        expect(await screen.findByText('Polo Blue')).toBeTruthy();
    });

});
