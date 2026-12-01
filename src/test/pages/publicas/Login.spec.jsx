import { screen, fireEvent, waitFor } from "@testing-library/react";
import { Routes, Route } from "react-router-dom";

import Login from "../../../pages/publicas/Login";
import { useAuth } from "../../../context/AuthContext.jsx";

import {
    renderConContextos,
    respuestaJSON,
    aislarStorage
} from "../../helpers/renderConContextos.jsx";

function InicioPrueba() {

    const { usuario } = useAuth();

    return (
        <>
            <h1>Página de inicio de prueba</h1>

            {usuario && (
                <>
                    <p>{usuario.correo}</p>
                    <p>{usuario.rol}</p>
                </>
            )}
        </>
    );
}

describe("Login Component", () => {

    aislarStorage();

    const usuarioCliente = {
        idUsuario: 1,
        correo: "cliente@bergen.com",
        rol: "CLIENTE"
    };

    const renderLogin = () => {

        let sesion = null;

        return renderConContextos(
            <Routes>
                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/"
                    element={<InicioPrueba />}
                />
            </Routes>,
            {
                ruta: "/login",

                responderAPI: ({ ruta, metodo, opciones }) => {

                    if (
                        metodo === "GET" &&
                        ruta === "/api/v2/autenticacion/sesion"
                    ) {
                        return sesion
                            ? respuestaJSON(sesion)
                            : new Response(null, { status: 401 });
                    }

                    if (
                        metodo === "GET" &&
                        ruta === "/api/v2/autenticacion/csrf"
                    ) {
                        return respuestaJSON({
                            token: "csrf-prueba"
                        });
                    }

                    if (
                        metodo === "POST" &&
                        ruta === "/api/v2/autenticacion/login"
                    ) {

                        const datos = JSON.parse(opciones.body);

                        if (
                            datos.correo === usuarioCliente.correo &&
                            datos.contrasena === "BergenDemo2026" &&
                            opciones.headers["X-XSRF-TOKEN"] === "csrf-prueba"
                        ) {
                            sesion = usuarioCliente;

                            return respuestaJSON(sesion);
                        }

                        return new Response(null, { status: 401 });
                    }

                    if (
                        metodo === "GET" &&
                        ruta === "/api/v2/carrito"
                    ) {
                        return respuestaJSON({
                            idCarrito: 1,
                            items: [],
                            cantidadTotal: 0,
                            subtotal: 0,
                            total: 0
                        });
                    }
                }
            }
        );
    };

    it("renderiza correctamente el formulario de inicio de sesión", async () => {

        await renderLogin();

        expect(
            screen.getByText("Bienvenido nuevamente")
        ).toBeTruthy();

        expect(
            screen.getByLabelText("Correo electrónico")
        ).toBeTruthy();

        expect(
            screen.getByLabelText("Contraseña")
        ).toBeTruthy();

        expect(
            screen.getByRole("button", { name: "Ingresar" })
        ).toBeTruthy();

        expect(
            screen.getByText("Tu información está protegida.")
        ).toBeTruthy();
    });

    it("permite volver a la página de inicio", async () => {

        await renderLogin();

        const enlace = screen.getByRole("link", {
            name: "Volver al inicio"
        });

        expect(enlace.getAttribute("href")).toBe("/");

        fireEvent.click(enlace);

        expect(
            await screen.findByText("Página de inicio de prueba")
        ).toBeTruthy();

        expect(
            screen.queryByText("Bienvenido nuevamente")
        ).toBeNull();
    });

    it("permite iniciar sesión como cliente y guarda su rol", async () => {

        await renderLogin();

        fireEvent.change(
            screen.getByLabelText("Correo electrónico"),
            {
                target: {
                    value: "cliente@bergen.com"
                }
            }
        );

        fireEvent.change(
            screen.getByLabelText("Contraseña"),
            {
                target: {
                    value: "BergenDemo2026"
                }
            }
        );

        fireEvent.click(
            screen.getByRole("button", {
                name: "Ingresar"
            })
        );

        expect(
            await screen.findByText("Página de inicio de prueba")
        ).toBeTruthy();

        expect(
            screen.getByText("cliente@bergen.com")
        ).toBeTruthy();

        expect(
            screen.getByText("CLIENTE")
        ).toBeTruthy();

        await waitFor(() => {
            expect(window.fetch).toHaveBeenCalledWith(
                "/api/v2/autenticacion/login",
                jasmine.objectContaining({
                    method: "POST",
                    credentials: "include",
                    headers: jasmine.objectContaining({
                        "X-XSRF-TOKEN": "csrf-prueba"
                    })
                })
            );
        });

        await screen.findByTestId("contextos-listos");
    });
});