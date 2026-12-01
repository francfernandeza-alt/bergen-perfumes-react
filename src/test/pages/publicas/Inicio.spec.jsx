import { screen, fireEvent, within } from "@testing-library/react";
import { Routes, Route } from "react-router-dom";

import Inicio from "../../../pages/publicas/Inicio";

import {
    renderConContextos,
    respuestaJSON,
    aislarStorage
} from "../../helpers/renderConContextos.jsx";

describe("Inicio Component", () => {

    aislarStorage();

    const nombres = [
        "Uno",
        "Dos",
        "Tres",
        "Cuatro",
        "Cinco",
        "Seis"
    ];

    const productosEjemplo = nombres.map((nombre, indice) => ({
        idProducto: indice + 1,
        nombre: `Perfume ${nombre}`,
        descripcion: `Fragancia ${nombre.toLowerCase()}`,
        imagenPrincipal: `/imagenes/${nombre.toLowerCase()}.webp`,
        precio: 60000 + indice * 10000,
        precioOferta: null,
        stock: 10,
        nombreMarca: "Marca de prueba",
        nombreCategoria: "Masculino",
        destacado: true,
        activo: true
    }));

    const renderInicio = () => {

        return renderConContextos(
            <Routes>
                <Route
                    path="/"
                    element={<Inicio />}
                />

                <Route
                    path="/catalogo"
                    element={<h1>Catálogo de prueba</h1>}
                />

                <Route
                    path="/producto/:id"
                    element={<h1>Detalle de producto de prueba</h1>}
                />
            </Routes>,
            {
                ruta: "/",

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

    it("renderiza correctamente la página de inicio", async () => {

        await renderInicio();

        expect(
            screen.getByText("BIENVENIDO A BERGEN PERFUMES")
        ).toBeTruthy();

        expect(
            screen.getByText("Encuentra tu próxima fragancia")
        ).toBeTruthy();

        expect(
            screen.getByText("Perfumes destacados")
        ).toBeTruthy();

        expect(
            screen.getByText("Descubre toda nuestra colección")
        ).toBeTruthy();

        expect(
            await screen.findByText("Perfume Uno")
        ).toBeTruthy();
    });

    it("muestra solamente los primeros cuatro perfumes destacados", async () => {

        await renderInicio();

        await screen.findByText("Perfume Uno");

        const seccion = screen.getByText(
            "Perfumes destacados"
        ).closest("section");

        const tarjetas = seccion.querySelectorAll(
            ".tarjeta-producto"
        );

        expect(tarjetas.length).toBe(4);

        expect(
            within(seccion).getByText("Perfume Uno")
        ).toBeTruthy();

        expect(
            within(seccion).getByText("Perfume Cuatro")
        ).toBeTruthy();

        expect(
            within(seccion).queryByText("Perfume Cinco")
        ).toBeNull();

        expect(
            within(seccion).queryByText("Perfume Seis")
        ).toBeNull();
    });

    it("permite navegar al detalle de un perfume destacado", async () => {

        await renderInicio();

        const producto = await screen.findByText("Perfume Uno");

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
            screen.queryByText("Encuentra tu próxima fragancia")
        ).toBeNull();
    });
});