
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Imagen from "../atoms/Imagen";
import Enlace from "../atoms/Enlace";
import Boton from "../atoms/Boton";
import Icono from "../atoms/Icono";

import Buscador from "../molecules/Buscador";
import EnlaceIcono from "../molecules/EnlaceIcono";
import MenuCuenta from "../molecules/MenuCuenta";

import { useAuth } from "../../context/AuthContext.jsx";

import "../../styles/organisms/Header.css";

function Header() {
    const navigate = useNavigate();

    const {
        usuario,
        cargando,
        salir,
        esAdmin,
        esCliente
    } = useAuth();

    const [menuAbierto, setMenuAbierto] = useState(false);

    const alternarMenu = () => {
        setMenuAbierto((anterior) => !anterior);
    };

    const manejarNavegacion = (ruta) => {
        setMenuAbierto(false);
        navigate(ruta);
    };

    const manejarBusqueda = (texto) => {
        const busqueda = texto.trim();

        if (busqueda === "") {
            manejarNavegacion("/catalogo");
            return;
        }

        manejarNavegacion(
            `/catalogo?buscar=${encodeURIComponent(busqueda)}`
        );
    };

    const manejarCierreSesion = async () => {
        await salir();
        setMenuAbierto(false);
        navigate("/", { replace: true });
    };

    return (
        <header className="header">
            <div className="header-contenido">

                <Enlace
                    to="/"
                    className="header-logo"
                    texto={
                        <Imagen
                            src="/imagenes/LogoPeque.jpg"
                            alt="Bergen Perfumes"
                            className="header-logo-imagen"
                        />
                    }
                />

                <nav
                    className={
                        `header-navegacion ${
                            menuAbierto
                                ? "header-navegacion-abierta"
                                : ""
                        }`
                    }
                >
                    <Enlace
                        texto="Inicio"
                        to="/"
                        className="header-enlace"
                    />

                    <Enlace
                        texto="Catálogo"
                        to="/catalogo"
                        className="header-enlace"
                    />
                </nav>

                <div className="header-buscador">
                    <Buscador onBuscar={manejarBusqueda} />
                </div>

                <div
                    className={
                        `header-acciones ${
                            menuAbierto
                                ? "header-acciones-abiertas"
                                : ""
                        }`
                    }
                >
                    <MenuCuenta
                        key={usuario?.idUsuario ?? "invitado"}
                        usuario={usuario}
                        cargando={cargando}
                        esAdmin={esAdmin}
                        esCliente={esCliente}
                        onNavegar={manejarNavegacion}
                        onCerrarSesion={manejarCierreSesion}
                    />

                    {!cargando && (usuario === null || esCliente) && (
                        <EnlaceIcono
                            texto="Carrito"
                            icono="cart3"
                            to="/carrito"
                        />
                    )}
                </div>

                <Boton
                    variante="menu"
                    className="header-boton-menu"
                    onClick={alternarMenu}
                    texto={
                        <>
                            <Icono
                                nombre={
                                    menuAbierto ? "x-lg" : "list"
                                }
                            />

                            <span className="header-texto-menu">
                                Menú
                            </span>
                        </>
                    }
                />

            </div>
        </header>
    );
}

export default Header;
