
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';

import DetalleProductoVendedor from '../../../pages/vendedor/DetalleProductoVendedor';

import {
    simularFetch,
    conEstado,
    productoDTO
} from '../../utils/fetchSimulado';

describe('DetalleProductoVendedor Component', () => {

    const renderPagina = (id = 1) => render(
        <MemoryRouter initialEntries={[`/vendedor/productos/${id}`]}>
            <Routes>
                <Route
                    path="/vendedor/productos/:id"
                    element={<DetalleProductoVendedor />}
                />

                <Route
                    path="/vendedor/productos"
                    element={<h1>Listado del vendedor</h1>}
                />
            </Routes>
        </MemoryRouter>
    );


    it('muestra la ficha del producto con sus datos principales', async () => {
        simularFetch({
            'GET /api/v2/productos/1': productoDTO({
                precio: 64000,
                precioOferta: 55000,
                volumenMl: 125,
                stock: 15,
                descripcion: 'Fragancia fresca y acuática.',
                imagenPrincipal: 'https://i.ibb.co/abc/polo-blue.png'
            })
        });

        renderPagina();

        expect(screen.getByText('Cargando producto...')).toBeTruthy();

        expect(await screen.findByRole('heading', { name: 'Polo Blue' })).toBeTruthy();
        expect(screen.getByText('Ralph Lauren')).toBeTruthy();
        expect(screen.getByText('125 ml')).toBeTruthy();
        expect(screen.getByText('15 disponibles')).toBeTruthy();
        expect(screen.getByText('$55.000')).toBeTruthy();
        expect(screen.getByText('$64.000')).toBeTruthy();
        expect(screen.getByText('Fragancia fresca y acuática.')).toBeTruthy();
        expect(screen.getByAltText('Polo Blue').getAttribute('src'))
            .toBe('https://i.ibb.co/abc/polo-blue.png');

        // Solo lectura: sin acciones de administración
        expect(screen.queryByRole('button', { name: 'Editar' })).toBeNull();
        expect(screen.queryByRole('button', { name: 'Desactivar' })).toBeNull();
    });


    it('muestra un mensaje si el producto no existe y permite volver', async () => {
        simularFetch({
            'GET /api/v2/productos/999': conEstado(404, { mensaje: 'Producto no encontrado: 999' })
        });

        renderPagina(999);

        expect(await screen.findByText('Producto no encontrado')).toBeTruthy();

        fireEvent.click(screen.getByRole('button', { name: 'Volver a productos' }));

        expect(screen.getByText('Listado del vendedor')).toBeTruthy();
    });


    it('muestra el error del backend si no se puede cargar', async () => {
        simularFetch({
            'GET /api/v2/productos/1': conEstado(500)
        });

        renderPagina();

        expect(await screen.findByText('No se pudo cargar el producto.')).toBeTruthy();
    });

});
