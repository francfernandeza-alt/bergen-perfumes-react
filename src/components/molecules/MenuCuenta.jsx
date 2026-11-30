
import { useState } from "react";

import Icono from "../atoms/Icono";
import Texto from "../atoms/Texto";
import EnlaceIcono from "./EnlaceIcono";

import "../../styles/molecules/MenuCuenta.css";

function MenuCuenta({
    usuario,
    cargando,
    esAdmin,
    esCliente,
    onNavegar,
    onCerrarSesion,
}) {
    const [cuentaAbierta, setCuentaAbierta] = useState(false);
    const [cerrandoSesion, setCerrandoSesion] = useState(false);
    const [errorSesion, setErrorSesion] = useState("");

    const manejarNavegacion = (ruta) => {
        setCuentaAbierta(false);
        onNavegar(ruta);
    };

    const manejarCierreSesion = async () => {
        if (cerrandoSesion) {
            return;
        }

        setErrorSesion("");
        setCerrandoSesion(true);

        try {
            await onCerrarSesion();
            setCuentaAbierta(false);
        } catch (error) {
            setErrorSesion(
                error.message || "No se pudo cerrar sesión."
            );
        } finally {
            setCerrandoSesion(false);
        }
    };

    if (cargando) {
        return (
            <Texto
                etiqueta="span"
                contenido="Verificando cuenta..."
                className="header-cuenta-cargando"
            />
        );
    }

    if (usuario === null) {
        return (
            <EnlaceIcono
                texto="Cuenta"
                icono="person"
                to="/login"
            />
        );
    }

    return (
        <div className="header-cuenta">

            <button
                type="button"
                className="header-cuenta-boton"
                onClick={() =>
                    setCuentaAbierta((anterior) => !anterior)
                }
                aria-expanded={cuentaAbierta}
                aria-controls="header-menu-cuenta"
            >
                <Icono nombre="person-circle" />
                <Texto etiqueta="span" contenido="Mi cuenta" />
                <Icono nombre="chevron-down" />
            </button>

            {cuentaAbierta && (
                <div
                    id="header-menu-cuenta"
                    className="header-cuenta-menu"
                >
                    <Texto
                        etiqueta="span"
                        contenido={usuario.correo}
                        className="header-cuenta-correo"
                    />

                    {esAdmin && (
                        <button
                            type="button"
                            className="header-cuenta-opcion"
                            onClick={() =>
                                manejarNavegacion("/admin")
                            }
                        >
                            Panel administrativo
                        </button>
                    )}

                    {esCliente && (
                        <button
                            type="button"
                            className="header-cuenta-opcion"
                            onClick={() =>
                                manejarNavegacion("/mis-pedidos")
                            }
                        >
                            Mis pedidos
                        </button>
                    )}

                    <button
                        type="button"
                        className="header-cuenta-opcion"
                        onClick={manejarCierreSesion}
                        disabled={cerrandoSesion}
                    >
                        {cerrandoSesion
                            ? "Cerrando sesión..."
                            : "Cerrar sesión"}
                    </button>

                    {errorSesion && (
                        <p
                            className="header-cuenta-error"
                            role="alert"
                        >
                            {errorSesion}
                        </p>
                    )}
                </div>
            )}

        </div>
    );
}

export default MenuCuenta;
