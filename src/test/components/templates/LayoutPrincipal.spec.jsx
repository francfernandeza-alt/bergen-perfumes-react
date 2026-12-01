import { screen, fireEvent, within } from "@testing-library/react";
import { Routes, Route, Link } from "react-router-dom";

import LayoutPrincipal from "../../../components/templates/LayoutPrincipal";

import {
    renderConContextos,
    aislarStorage
} from "../../helpers/renderConContextos.jsx";

describe("LayoutPrincipal Component", () => {

    aislarStorage();

    const renderLayout = () => {
        return renderConContextos(
            <Routes>
                <Route path="/" element={<LayoutPrincipal />}>
                    <Route
                        index
                        element={
                            <div>
                                <h1>Página de inicio</h1>
                                <Link to="/catalogo">
                                    Ver catálogo
                                </Link>
                            </div>
                        }
                    />

                    <Route
                        path="catalogo"
                        element={<h1>Página de catálogo</h1>}
                    />
                </Route>
            </Routes>
        );
    };

    it("renderiza correctamente el Header y Footer", async () => {
        const { container } = await renderLayout();

        const header = container.querySelector(".header");
        const footer = container.querySelector(".footer-bergen");

        expect(header).toBeTruthy();
        expect(footer).toBeTruthy();

        expect(
            within(header).getByAltText("Bergen Perfumes")
        ).toBeTruthy();

        expect(
            within(footer).getByText("SOBRE NOSOTROS")
        ).toBeTruthy();
    });

    it("muestra correctamente el contenido de la página", async () => {
        const { container } = await renderLayout();

        const contenido = container.querySelector(
            ".layout-principal-contenido"
        );

        expect(contenido).toBeTruthy();

        expect(
            within(contenido).getByText("Página de inicio")
        ).toBeTruthy();
    });

    it("actualiza el contenido al navegar y mantiene el Header y Footer", async () => {
        const { container } = await renderLayout();

        fireEvent.click(
            screen.getByRole("link", {
                name: "Ver catálogo"
            })
        );

        expect(await screen.findByText("Página de catálogo")).toBeTruthy();

        expect(screen.queryByText("Página de inicio")).toBeNull();

        expect(container.querySelector(".header")).toBeTruthy();

        expect(container.querySelector(".footer-bergen")).toBeTruthy();
    });
});