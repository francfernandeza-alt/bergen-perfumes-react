import { screen, fireEvent } from "@testing-library/react";
import { Routes, Route } from "react-router-dom";

import LayoutAdmin from "../../../components/templates/LayoutAdmin";

import {
    renderConContextos,
    aislarStorage
} from "../../helpers/renderConContextos.jsx";

describe("LayoutAdmin Component", () => {

    aislarStorage();

    const usuarioAdmin = {
        idUsuario: 1,
        correo: "admin@bergen.com",
        rol: "ADMIN"
    };

    const renderLayout = (ruta = "/admin") => {
        return renderConContextos(
            <Routes>
                <Route path="/admin" element={<LayoutAdmin />}>
                    <Route
                        index
                        element={<div>Contenido Dashboard</div>}
                    />
                    <Route
                        path="productos"
                        element={<div>Contenido Productos</div>}
                    />
                </Route>
            </Routes>,
            {
                ruta,
                usuario: usuarioAdmin
            }
        );
    };

    it("renderiza correctamente el panel administrativo", async () => {
        await renderLayout();

        expect(screen.getByText("BERGEN PERFUMES")).toBeTruthy();
        expect(screen.getByText("Panel de administración")).toBeTruthy();
        expect(screen.getByText("Dashboard")).toBeTruthy();
        expect(screen.getByText("Productos")).toBeTruthy();
    });

    it("marca como activa la sección de productos", async () => {
        await renderLayout("/admin/productos");

        const enlaceProductos = screen.getByRole("link", {
            name: "Productos"
        });

        const enlaceDashboard = screen.getByRole("link", {
            name: "Dashboard"
        });

        expect(enlaceProductos.classList.contains("activo")).toBe(true);
        expect(enlaceDashboard.classList.contains("activo")).toBe(false);

        expect(screen.getByText("Contenido Productos")).toBeTruthy();
    });

    it("permite navegar entre Dashboard y Productos", async () => {
        await renderLayout();

        const enlaceProductos = screen.getByRole("link", {
            name: "Productos"
        });

        expect(screen.getByText("Contenido Dashboard")).toBeTruthy();

        fireEvent.click(enlaceProductos);

        expect(await screen.findByText("Contenido Productos")).toBeTruthy();

        expect(enlaceProductos.classList.contains("activo")).toBe(true);

        expect(screen.queryByText("Contenido Dashboard")).toBeNull();
    });
});