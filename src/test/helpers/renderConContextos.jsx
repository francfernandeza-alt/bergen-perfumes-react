import { render, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import {
    AuthProvider,
    useAuth
} from "../../context/AuthContext.jsx";

import {
    CarritoProvider,
    useCarrito
} from "../../context/CarritoContext.jsx";

// Crear respuestas simuladas de la API
export function respuestaJSON(datos, status = 200) {
    return new Response(JSON.stringify(datos), {
        status,
        headers: {
            "Content-Type": "application/json"
        }
    });
}

// Aislar el almacenamiento entre pruebas
export function aislarStorage() {
    let respaldo;

    beforeEach(() => {
        respaldo = Object.entries(localStorage);
        localStorage.clear();
    });

    afterEach(() => {
        cleanup();
        localStorage.clear();

        respaldo.forEach(([clave, valor]) => {
            localStorage.setItem(clave, valor);
        });
    });
}

// Esperar la inicialización de ambos contextos
function EstadoContextos() {
    const auth = useAuth();
    const carrito = useCarrito();

    if (auth.cargando || carrito.cargando) {
        return null;
    }

    return (
        <span data-testid="contextos-listos" hidden />
    );
}

// Renderizar componentes con los proveedores reales
export async function renderConContextos(
    componente,
    {
        ruta = "/",
        usuario = null,
        responderAPI
    } = {}
) {
    spyOn(window, "fetch").and.callFake(
        async (entrada, opciones = {}) => {

            const url = new URL(
                entrada.url ?? String(entrada),
                window.location.origin
            );

            const metodo = (
                opciones.method ?? entrada.method ?? "GET"
            ).toUpperCase();

            const respuesta = await responderAPI?.({
                ruta: url.pathname,
                metodo,
                opciones
            });

            if (respuesta !== undefined) {
                return respuesta;
            }

            if (
                metodo === "GET" &&
                url.pathname === "/api/v2/autenticacion/sesion"
            ) {
                return usuario
                    ? respuestaJSON(usuario)
                    : new Response(null, { status: 401 });
            }

            throw new Error(
                `Petición no simulada: ${metodo} ${url.pathname}`
            );
        }
    );

    const resultado = render(
        <MemoryRouter initialEntries={[ruta]}>
            <AuthProvider>
                <CarritoProvider>
                    {componente}
                    <EstadoContextos />
                </CarritoProvider>
            </AuthProvider>
        </MemoryRouter>
    );

    await resultado.findByTestId("contextos-listos");

    return resultado;
}