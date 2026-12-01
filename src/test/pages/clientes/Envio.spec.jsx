import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import Envio from '../../../pages/clientes/Envio';
import { AuthProvider } from '../../../context/AuthContext';
import { CarritoProvider } from '../../../context/CarritoContext';

describe('Envio Component', () => {

    const productoEjemplo = {
        idProducto: 1,
        nombre: 'Perfume Prueba Envio',
        marca: 'Bergen',
        imagen: '/imagenes/perfume-prueba.webp',
        precio: 64000,
        precioAnterior: null,
        stock: 10,
        cantidad: 1,
        subtotal: 64000
    };

    let itemsCarrito;
    let estadoPedido;
    let mensajeError;
    let respaldoStorage;
    let solicitudesPedido;
    let consultasCarrito;

    // Preparar los datos simulados del backend.
    beforeEach(() => {
        respaldoStorage = {};

        for (let i = 0; i < localStorage.length; i++) {
            const clave = localStorage.key(i);
            respaldoStorage[clave] = localStorage.getItem(clave);
        }

        localStorage.clear();

        itemsCarrito = [];
        estadoPedido = 201;
        mensajeError = '';
        solicitudesPedido = 0;
        consultasCarrito = 0;

        spyOn(window, 'alert');

        spyOn(window, 'fetch').and.callFake(async (url, opciones) => {

            let datos;
            let estado = 200;

            if (url.endsWith('/autenticacion/sesion')) {
                datos = {
                    idUsuario: 6,
                    nombre: 'Cliente Prueba',
                    correo: 'cliente@bergen.cl',
                    rol: 'CLIENTE'
                };

            } else if (url.endsWith('/autenticacion/csrf')) {
                datos = {
                    token: 'token-prueba'
                };

            } else if (url.endsWith('/carrito')) {
                consultasCarrito++;

                const subtotal = itemsCarrito.reduce(
                    (total, item) => total + item.subtotal,
                    0
                );

                datos = {
                    idCarrito: 1,
                    items: itemsCarrito,
                    cantidadTotal: itemsCarrito.length,
                    subtotal: subtotal,
                    total: subtotal
                };

            } else if (url.endsWith('/regiones')) {
                datos = [
                    {
                        idRegion: 13,
                        nombre: 'Metropolitana de Santiago'
                    }
                ];

            } else if (url.endsWith('/comunas')) {
                datos = [
                    {
                        idComuna: 26,
                        nombre: 'Maipú',
                        idRegion: 13
                    }
                ];

            } else if (url.endsWith('/direcciones')) {
                datos = [
                    {
                        idDireccion: 1,
                        alias: 'Casa',
                        calle: 'Avenida Central',
                        numero: '123',
                        nombreComuna: 'Maipú'
                    }
                ];

            } else if (url.endsWith('/metodos-pago')) {
                datos = [
                    {
                        idMetodoPago: 3,
                        nombre: 'Transferencia bancaria'
                    }
                ];

            } else if (url.endsWith('/metodos-envio')) {
                datos = [
                    {
                        idMetodoEnvio: 1,
                        nombre: 'Despacho estándar',
                        costo: 3990
                    }
                ];

            } else if (
                url.endsWith('/pedidos') &&
                opciones?.method === 'POST'
            ) {
                solicitudesPedido++;

                if (estadoPedido === 0) {
                    throw new TypeError('Failed to fetch');
                }

                estado = estadoPedido;

                if (estado === 201) {
                    itemsCarrito = [];

                    datos = {
                        idPedido: 10,
                        estado: 'PENDIENTE_PAGO',
                        metodoPago: 'Transferencia bancaria',
                        metodoEnvio: 'Despacho estándar',
                        subtotal: 64000,
                        costoEnvio: 3990,
                        total: 67990
                    };

                } else {
                    datos = {
                        mensaje: mensajeError
                    };
                }

            } else {
                throw new Error(`Ruta no simulada: ${url}`);
            }

            return {
                ok: estado >= 200 && estado < 300,
                status: estado,
                json: async () => datos
            };
        });
    });

    // Restaurar el almacenamiento después de cada prueba.
    afterEach(() => {
        localStorage.clear();

        Object.keys(respaldoStorage).forEach((clave) => {
            localStorage.setItem(clave, respaldoStorage[clave]);
        });
    });

    // Renderizar la página con sus contextos.
    function renderEnvio() {
        return render(
            <MemoryRouter initialEntries={['/envio']}>
                <AuthProvider>
                    <CarritoProvider>
                        <Envio />
                    </CarritoProvider>
                </AuthProvider>
            </MemoryRouter>
        );
    }

    // Preparar el formulario con los datos del pedido.
    async function prepararCompra() {
        itemsCarrito = [{ ...productoEjemplo }];

        renderEnvio();

        await screen.findByRole('option', {
            name: 'Transferencia bancaria'
        });

        await screen.findByRole('option', {
            name: 'Casa - Avenida Central 123, Maipú'
        });

        fireEvent.change(
            screen.getByLabelText('Mis direcciones guardadas'),
            { target: { value: '1' } }
        );

        fireEvent.change(
            screen.getByLabelText('Selecciona tu método de pago'),
            { target: { value: '3' } }
        );

        fireEvent.change(
            screen.getByLabelText('Método de envío'),
            { target: { value: '1' } }
        );
    }

    // Enviar el formulario de compra.
    function confirmarCompra() {
        const boton = screen.getByRole('button', {
            name: 'Confirmar compra'
        });

        fireEvent.submit(boton.closest('form'));
    }

    it('muestra un mensaje cuando el carrito está vacío', async () => {
        renderEnvio();

        expect(
            await screen.findByText('Tu carrito está vacío')
        ).toBeTruthy();

        expect(
            screen.getByText(
                'Agrega productos antes de finalizar tu compra.'
            )
        ).toBeTruthy();

        const enlace = screen.getByRole('link', {
            name: 'Explorar catálogo'
        });

        expect(enlace.getAttribute('href')).toBe('/catalogo');
        expect(solicitudesPedido).toBe(0);
    });

    it('muestra el formulario cuando existen productos', async () => {
        await prepararCompra();

        expect(
            screen.getByText('Finalizar compra')
        ).toBeTruthy();

        expect(
            screen.getByLabelText('Nombre completo')
        ).toBeTruthy();

        expect(
            screen.getByText('Perfume Prueba Envio')
        ).toBeTruthy();

        expect(
            screen.getByRole('button', {
                name: 'Confirmar compra'
            })
        ).toBeTruthy();
    });

    it('confirma el pedido y actualiza el carrito', async () => {
        await prepararCompra();

        confirmarCompra();

        expect(
            await screen.findByText(
                '¡Pedido registrado correctamente!'
            )
        ).toBeTruthy();

        expect(
            screen.getByText('Pedido #10')
        ).toBeTruthy();

        expect(
            screen.getByText('Total: $67.990')
        ).toBeTruthy();

        const enlace = screen.getByRole('link', {
            name: 'Ver mi pedido'
        });

        expect(enlace.getAttribute('href')).toBe('/mis-pedidos/10');

        await waitFor(() => {
            expect(consultasCarrito).toBeGreaterThan(1);
        });

        expect(solicitudesPedido).toBe(1);
        expect(itemsCarrito.length).toBe(0);
    });

    it('muestra el error de stock insuficiente y conserva el carrito', async () => {
        estadoPedido = 400;
        mensajeError = 'Stock insuficiente';

        await prepararCompra();

        confirmarCompra();

        await waitFor(() => {
            if (!window.alert.calls.any()) {
                throw new Error('Esperando respuesta del pedido');
            }
        });

        expect(window.alert).toHaveBeenCalledWith(
            'Stock insuficiente'
        );

        expect(
            screen.getByText('Perfume Prueba Envio')
        ).toBeTruthy();

        expect(
            screen.queryByText('¡Pedido registrado correctamente!')
        ).toBeNull();

        expect(itemsCarrito.length).toBe(1);
        expect(solicitudesPedido).toBe(1);
    });

        it('rechaza la compra cuando la sesión ha expirado', async () => {
        estadoPedido = 401;

        await prepararCompra();

        confirmarCompra();

        await waitFor(() => {
            if (!window.alert.calls.any()) {
                throw new Error('Esperando respuesta del pedido');
            }
        });

        expect(window.alert).toHaveBeenCalledWith(
            'Debes iniciar sesión para continuar.'
        );

        expect(
            screen.queryByText('¡Pedido registrado correctamente!')
        ).toBeNull();

        expect(itemsCarrito.length).toBe(1);
        expect(solicitudesPedido).toBe(1);
    });

    it('conserva el carrito cuando falla la conexión', async () => {
        estadoPedido = 0;

        await prepararCompra();

        confirmarCompra();

        await waitFor(() => {
            if (!window.alert.calls.any()) {
                throw new Error('Esperando respuesta del pedido');
            }
        });

        expect(window.alert).toHaveBeenCalledWith(
            'Failed to fetch'
        );

        expect(
            screen.getByText('Perfume Prueba Envio')
        ).toBeTruthy();

        expect(
            screen.queryByText('¡Pedido registrado correctamente!')
        ).toBeNull();

        expect(itemsCarrito.length).toBe(1);
        expect(solicitudesPedido).toBe(1);
    });

});