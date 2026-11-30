
import { useState } from "react";

import {
    Link,
    NavLink,
    Outlet,
    useNavigate
} from "react-router-dom";

import Icono from "../atoms/Icono";
import Texto from "../atoms/Texto";

import { useAuth } from "../../context/AuthContext.jsx";

import "../../styles/templates/LayoutAdmin.css";

function LayoutAdmin() {

    const navigate = useNavigate();

    const {
        esAdmin,
        esVendedor,
        salir
    } = useAuth();

    const [cerrandoSesion, setCerrandoSesion] = useState(false);
    const [errorSesion, setErrorSesion] = useState("");

    const rutaBase = esVendedor
        ? "/vendedor"
        : "/admin";

    const claseEnlace = ({ isActive }) =>
        `layout-admin-enlace ${isActive ? "activo" : ""}`;

    const manejarCierreSesion = async () => {

        if (cerrandoSesion) {
            return;
        }

        setErrorSesion("");
        setCerrandoSesion(true);

        try {
            await salir();
            navigate("/", { replace: true });

        } catch (error) {
            setErrorSesion(
                error.message || "No se pudo cerrar sesión."
            );

        } finally {
            setCerrandoSesion(false);
        }
    };

    return (
        <div className="layout-admin">

            {/* ENCABEZADO DEL PANEL */}

            <header className="layout-admin-header">

                <Link
                    to={rutaBase}
                    className="layout-admin-logo"
                >
                    <Icono nombre="gem" />

                    <span>BERGEN PERFUMES</span>
                </Link>

                <Texto
                    etiqueta="span"
                    contenido={
                        esVendedor
                            ? "Panel de vendedor"
                            : "Panel de administración"
                    }
                    className="layout-admin-header-texto"
                />

            </header>

            <div className="layout-admin-cuerpo">

                {/* MENÚ LATERAL */}

                <aside className="layout-admin-sidebar">

                    <Texto
                        etiqueta="h2"
                        contenido={
                            esVendedor
                                ? "Ventas"
                                : "Administración"
                        }
                        className="layout-admin-sidebar-titulo"
                    />

                    <nav
                        className="layout-admin-menu"
                        aria-label="Navegación del panel"
                    >

                        {esAdmin && (
                            <NavLink
                                to="/admin"
                                end
                                className={claseEnlace}
                            >
                                <Icono nombre="speedometer2" />
                                <span>Dashboard</span>
                            </NavLink>
                        )}

                        <NavLink
                            to={`${rutaBase}/productos`}
                            className={claseEnlace}
                        >
                            <Icono nombre="box-seam" />
                            <span>Productos</span>
                        </NavLink>

                        <NavLink
                            to={`${rutaBase}/pedidos`}
                            className={claseEnlace}
                        >
                            <Icono nombre="clipboard-check" />
                            <span>Pedidos</span>
                        </NavLink>

                        {esAdmin && (
                            <Link
                                to="/"
                                className="layout-admin-enlace"
                            >
                                <Icono nombre="shop" />
                                <span>Volver a la tienda</span>
                            </Link>
                        )}

                        <button
                            type="button"
                            className="layout-admin-enlace border-0 bg-transparent w-100 text-start"
                            onClick={manejarCierreSesion}
                            disabled={cerrandoSesion}
                        >
                            <Icono nombre="box-arrow-right" />

                            <span>
                                {cerrandoSesion
                                    ? "Cerrando sesión..."
                                    : "Cerrar sesión"}
                            </span>
                        </button>

                        {errorSesion && (
                            <p
                                className="text-danger"
                                role="alert"
                            >
                                {errorSesion}
                            </p>
                        )}

                    </nav>

                </aside>

                {/* CONTENIDO DE LAS PÁGINAS */}

                <main className="layout-admin-contenido">
                    <Outlet />
                </main>

            </div>

        </div>
    );
}

export default LayoutAdmin;
