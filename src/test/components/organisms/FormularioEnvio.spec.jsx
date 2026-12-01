import { render, screen, fireEvent } from '@testing-library/react';
import FormularioEnvio from '../../../components/organisms/FormularioEnvio';

describe('FormularioEnvio Component', () => {

    // Simular las respuestas del backend.
    beforeEach(() => {
        spyOn(window, 'alert');

        spyOn(window, 'fetch').and.callFake(async (url) => {
            let datos = [];

            if (url.endsWith('/regiones')) {
                datos = [
                    { idRegion: 13, nombre: 'Metropolitana de Santiago' }
                ];
            } else if (url.endsWith('/comunas')) {
                datos = [
                    { idComuna: 26, nombre: 'Maipú', idRegion: 13 }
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
                    { idMetodoPago: 3, nombre: 'Transferencia bancaria' }
                ];
            } else if (url.endsWith('/metodos-envio')) {
                datos = [
                    {
                        idMetodoEnvio: 1,
                        nombre: 'Despacho estándar',
                        costo: 3990
                    },
                    {
                        idMetodoEnvio: 3,
                        nombre: 'Retiro en tienda',
                        costo: 0
                    }
                ];
            }

            return {
                ok: true,
                status: 200,
                json: async () => datos
            };
        });
    });

    // Esperar que se carguen los datos del checkout.
    async function cargarFormulario(propiedades = {}) {
        render(<FormularioEnvio {...propiedades} />);

        await screen.findByRole('option', {
            name: 'Transferencia bancaria'
        });

        await screen.findByRole('option', {
            name: 'Casa - Avenida Central 123, Maipú'
        });

        await screen.findByRole('option', {
            name: 'Metropolitana de Santiago'
        });
    }

    it('renderiza correctamente los campos del formulario', async () => {
        await cargarFormulario();

        expect(screen.getByLabelText('Nombre completo')).toBeTruthy();
        expect(screen.getByLabelText('Correo electrónico')).toBeTruthy();
        expect(screen.getByLabelText('Teléfono')).toBeTruthy();
        expect(screen.getByLabelText('Región')).toBeTruthy();
        expect(screen.getByLabelText('Comuna')).toBeTruthy();
        expect(screen.getByLabelText('Calle')).toBeTruthy();
        expect(screen.getByLabelText('Número')).toBeTruthy();
        expect(screen.getByLabelText('Mis direcciones guardadas')).toBeTruthy();
        expect(screen.getByLabelText('Selecciona tu método de pago')).toBeTruthy();
        expect(screen.getByLabelText('Método de envío')).toBeTruthy();

        expect(screen.getByRole('button', {
            name: 'Confirmar compra'
        })).toBeTruthy();
    });

    it('actualiza los datos cuando el usuario escribe', async () => {
        await cargarFormulario();

        const nombre = screen.getByLabelText('Nombre completo');
        const correo = screen.getByLabelText('Correo electrónico');

        fireEvent.change(nombre, {
            target: { value: 'Juan Pérez' }
        });

        fireEvent.change(correo, {
            target: { value: 'juan@bergen.cl' }
        });

        expect(nombre.value).toBe('Juan Pérez');
        expect(correo.value).toBe('juan@bergen.cl');
    });

    it('carga las comunas de la región seleccionada', async () => {
        await cargarFormulario();

        fireEvent.change(screen.getByLabelText('Región'), {
            target: { value: '13' }
        });

        await screen.findByRole('option', {
            name: 'Maipú'
        });

        fireEvent.change(screen.getByLabelText('Comuna'), {
            target: { value: '26' }
        });

        expect(screen.getByLabelText('Comuna').value).toBe('26');
    });

    it('ejecuta onConfirmar con los identificadores del pedido', async () => {
        const mockConfirmar = jasmine.createSpy('onConfirmar');

        await cargarFormulario({
            onConfirmar: mockConfirmar
        });

        fireEvent.change(screen.getByLabelText('Mis direcciones guardadas'), {
            target: { value: '1' }
        });

        fireEvent.change(screen.getByLabelText('Selecciona tu método de pago'), {
            target: { value: '3' }
        });

        fireEvent.change(screen.getByLabelText('Método de envío'), {
            target: { value: '1' }
        });

        const boton = screen.getByRole('button', {
            name: 'Confirmar compra'
        });

        fireEvent.submit(boton.closest('form'));

        expect(mockConfirmar).toHaveBeenCalledTimes(1);

        expect(mockConfirmar).toHaveBeenCalledWith({
            idDireccion: 1,
            idMetodoPago: 3,
            idMetodoEnvio: 1
        });
    });

    it('impide confirmar un pedido sin dirección guardada', async () => {
        const mockConfirmar = jasmine.createSpy('onConfirmar');

        await cargarFormulario({
            onConfirmar: mockConfirmar
        });

        fireEvent.change(screen.getByLabelText('Selecciona tu método de pago'), {
            target: { value: '3' }
        });

        fireEvent.change(screen.getByLabelText('Método de envío'), {
            target: { value: '1' }
        });

        const boton = screen.getByRole('button', {
            name: 'Confirmar compra'
        });

        fireEvent.submit(boton.closest('form'));

        expect(window.alert).toHaveBeenCalledWith(
            'Debes seleccionar una dirección guardada.'
        );

        expect(mockConfirmar).not.toHaveBeenCalled();
    });

    it('permite retirar en tienda sin una dirección guardada', async () => {
        const mockConfirmar = jasmine.createSpy('onConfirmar');

        await cargarFormulario({
            onConfirmar: mockConfirmar
        });

        fireEvent.change(screen.getByLabelText('Selecciona tu método de pago'), {
            target: { value: '3' }
        });

        fireEvent.change(screen.getByLabelText('Método de envío'), {
            target: { value: '3' }
        });

        const boton = screen.getByRole('button', {
            name: 'Confirmar compra'
        });

        fireEvent.submit(boton.closest('form'));

        expect(mockConfirmar).toHaveBeenCalledWith({
            idDireccion: null,
            idMetodoPago: 3,
            idMetodoEnvio: 3
        });
    });

    it('actualiza el costo del envío seleccionado', async () => {
        const mockCosto = jasmine.createSpy('onCambioCostoEnvio');

        await cargarFormulario({
            onCambioCostoEnvio: mockCosto
        });

        fireEvent.change(screen.getByLabelText('Método de envío'), {
            target: { value: '1' }
        });

        expect(mockCosto).toHaveBeenCalledWith(3990);
    });

    it('deshabilita la confirmación mientras se procesa la compra', async () => {
        await cargarFormulario({
            procesandoCompra: true
        });

        const boton = screen.getByRole('button', {
            name: 'Procesando compra...'
        });

        expect(boton.disabled).toBe(true);
    });

});