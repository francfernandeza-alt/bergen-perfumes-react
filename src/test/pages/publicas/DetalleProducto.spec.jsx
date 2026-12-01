import { screen, fireEvent, waitFor } from "@testing-library/react";
import { Routes, Route } from "react-router-dom";

import DetalleProducto from "../../../pages/publicas/DetalleProducto";

import {
    obtenerCarrito
} from "../../../scripts/storage/carritoStorage";

import {
    renderConContextos,
    respuestaJSON,
    aislarStorage
} from "../../helpers/renderConContextos.jsx";

describe("DetalleProducto Component", () => {

    aislarStorage();

    const productoEjemplo = {
        idProducto: 1,
        nombre: "Perfume Prueba Detalle",
        descripcion: "Fragancia de prueba",
        imagenPrincipal: "/imagenes/perfume-prueba.webp",
        precio: 80000,
        precioOferta: 64000,
        stock: 5,
        nombreMarca: "Marca de prueba",
        nombreCategoria: "Masculino",
        destacado: true,
        activo: true
    };

    const renderDetalle = (id) => {

        return renderConContextos(
            <Routes>
                <Route
                    path="/producto/:id"
                    element={<DetalleProducto />}
                />
            </Routes>,
            {
                ruta: `/producto/${id}`,

                responderAPI: ({ ruta, metodo }) => {

                    if (
                        metodo === "GET" &&
                        ruta === "/api/v2/productos/1"
                    ) {
                        return respuestaJSON(productoEjemplo);
                    }

                    if (
                        metodo === "GET" &&
                        ruta.startsWith("/api/v2/productos/")
                    ) {
                        return new Response(null, { status: 404 });
                    }
                }
            }
        );
    };

    it("muestra un mensaje cuando el producto no existe", async () => {

        await renderDetalle(999999);

        expect(
            await screen.findByText("Producto no encontrado")
        ).toBeTruthy();

        expect(
            screen.getByText(
                "El perfume que buscas no está disponible."
            )
        ).toBeTruthy();

        const enlace = screen.getByRole("link", {
            name: "Volver al catálogo"
        });

        expect(enlace.getAttribute("href")).toBe("/catalogo");
    });

    it("muestra correctamente la información del producto", async () => {

        await renderDetalle(1);

        expect(
            await screen.findByText("Perfume Prueba Detalle")
        ).toBeTruthy();

        expect(
            screen.getByText("Fragancia de prueba")
        ).toBeTruthy();

        expect(
            screen.getByText("Stock disponible: 5")
        ).toBeTruthy();

        const imagen = screen.getByAltText(
            "Perfume Prueba Detalle"
        );

        expect(imagen.getAttribute("src")).toBe(
            "/imagenes/perfume-prueba.webp"
        );

        expect(
            screen.getByRole("button", {
                name: "Agregar al carrito"
            })
        ).toBeTruthy();
    });

    it("permite modificar la cantidad y agregar el producto al carrito", async () => {

        const mockAlert = spyOn(window, "alert");

        await renderDetalle(1);

        await screen.findByText("Perfume Prueba Detalle");

        fireEvent.click(
            screen.getByRole("button", {
                name: "Aumentar cantidad"
            })
        );

        fireEvent.click(
            screen.getByRole("button", {
                name: "Agregar al carrito"
            })
        );

        await waitFor(() => {
            if (!mockAlert.calls.any()) {
                throw new Error("Esperando que termine la operación del carrito.");
            }
        });

        const carrito = obtenerCarrito();

        expect(carrito.length).toBe(1);
        expect(carrito[0]?.id).toBe(1);
        expect(carrito[0]?.cantidad).toBe(2);

        expect(mockAlert).toHaveBeenCalledWith(
            "2 unidad(es) de Perfume Prueba Detalle agregada(s) al carrito."
        );
    });
});