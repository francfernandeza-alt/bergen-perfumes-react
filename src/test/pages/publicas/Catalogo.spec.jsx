import { screen, fireEvent, within } from "@testing-library/react";
import { Routes, Route } from "react-router-dom";

import Catalogo from "../../../pages/publicas/Catalogo";

import {
    renderConContextos,
    respuestaJSON,
    aislarStorage
} from "../../helpers/renderConContextos.jsx";

describe("Catalogo Component", () => {

    aislarStorage();

    const productosEjemplo = [
        {
            idProducto: 1,
            nombre: "Polo Blue",
            descripcion: "Perfume para hombre",
            imagenPrincipal: "/imagenes/polo-blue.webp",
            precio: 80000,
            precioOferta: 64000,
            stock: 10,
            nombreMarca: "Ralph Lauren",
            nombreCategoria: "Masculino",
            destacado: true,
            activo: true
        },
        {
            idProducto: 2,
            nombre: "Versace Eros",
            descripcion: "Perfume masculino",
            imagenPrincipal: "/imagenes/versace-eros.webp",
            precio: 70000,
            precioOferta: 50000,
            stock: 5,
            nombreMarca: "Versace",
            nombreCategoria: "Masculino",
            destacado: true,
            activo: true
        }
    ];

    const renderCatalogo = () => {

        return renderConContextos(
            <Routes>
                <Route
                    path="/catalogo"
                    element={<Catalogo />}
                />

                <Route
                    path="/producto/:id"
                    element={<h1>Detalle de producto de prueba</h1>}
                />
            </Routes>,
            {
                ruta: "/catalogo",

                responderAPI: ({ ruta, metodo }) => {

                    if (
                        metodo === "GET" &&
                        ruta === "/api/v2/productos"
                    ) {
                        return respuestaJSON(productosEjemplo);
                    }
                }
            }
        );
    };

    it("renderiza correctamente los productos del catálogo", async () => {

        await renderCatalogo();

        expect(
            screen.getByText("Nuestro catálogo")
        ).toBeTruthy();

        expect(
            await screen.findByText("Polo Blue")
        ).toBeTruthy();

        expect(
            screen.getByText("Versace Eros")
        ).toBeTruthy();

        expect(
            screen.getByText("2 productos encontrados")
        ).toBeTruthy();
    });

    it("filtra correctamente los productos mediante el buscador", async () => {

        await renderCatalogo();

        await screen.findByText("Polo Blue");

        const buscador = screen.getByPlaceholderText(
            "Buscar perfume..."
        );

        fireEvent.change(buscador, {
            target: {
                value: "Versace"
            }
        });

        fireEvent.submit(buscador.closest("form"));

        expect(
            screen.getByText("Versace Eros")
        ).toBeTruthy();

        expect(
            screen.queryByText("Polo Blue")
        ).toBeNull();

        expect(
            screen.getByText("1 productos encontrados")
        ).toBeTruthy();
    });

    it("permite navegar al detalle de un producto", async () => {

        await renderCatalogo();

        const producto = await screen.findByText("Polo Blue");

        const tarjeta = producto.closest("article");

        const botonDetalle = within(tarjeta).getByRole(
            "button",
            {
                name: /detalle/i
            }
        );

        fireEvent.click(botonDetalle);

        expect(
            await screen.findByText("Detalle de producto de prueba")
        ).toBeTruthy();

        expect(
            screen.queryByText("Nuestro catálogo")
        ).toBeNull();
    });
});