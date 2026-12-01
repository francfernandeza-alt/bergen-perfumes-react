import { screen, fireEvent } from "@testing-library/react";
import { Routes, Route } from "react-router-dom";

import Carrito from "../../../pages/clientes/Carrito";

import {
    renderConContextos,
    aislarStorage
} from "../../helpers/renderConContextos.jsx";

describe("Carrito Component", () => {

    aislarStorage();

    const renderCarrito = () => {
        return renderConContextos(
            <Routes>
                <Route
                    path="/carrito"
                    element={<Carrito />}
                />

                <Route
                    path="/catalogo"
                    element={<h1>Catálogo de prueba</h1>}
                />

                <Route
                    path="/envio"
                    element={<h1>Envío de prueba</h1>}
                />
            </Routes>,
            {
                ruta: "/carrito"
            }
        );
    };

    it("renderiza correctamente la página del carrito", async () => {
        await renderCarrito();

        expect(screen.getByText("Mi carrito")).toBeTruthy();

        expect(
            screen.getByText("Revisa los productos de tu compra.")
        ).toBeTruthy();

        expect(screen.getByText("Continuar comprando")).toBeTruthy();
    });

    it("muestra un mensaje cuando el carrito está vacío", async () => {
        await renderCarrito();

        expect(screen.getByText("Tu carrito está vacío")).toBeTruthy();

        expect(screen.getByText("Tu carrito está vacío.")).toBeTruthy();

        expect(
            screen.queryByRole("button", {
                name: "Proceder al pago"
            })
        ).toBeNull();
    });

    it("permite regresar al catálogo para continuar comprando", async () => {
        await renderCarrito();

        const enlace = screen.getByRole("link", {
            name: "Continuar comprando"
        });

        expect(enlace.getAttribute("href")).toBe("/catalogo");

        fireEvent.click(enlace);

        expect(await screen.findByText("Catálogo de prueba")).toBeTruthy();

        expect(screen.queryByText("Mi carrito")).toBeNull();
    });
});