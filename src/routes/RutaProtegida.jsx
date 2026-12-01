
import {
    Navigate,
    Outlet,
    useLocation
} from "react-router-dom";

import { useAuth } from "../context/AuthContext.jsx";

function RutaProtegida({
    rolesPermitidos = [],
    permitirInvitado = false
}) {

    const {
        usuario,
        cargando,
        tieneRol,
        esVendedor
    } = useAuth();

    const location = useLocation();

    // Esperar la verificación de sesión
    if (cargando) {
        return (
            <div className="container py-5 text-center">
                <p>Verificando sesión...</p>
            </div>
        );
    }

    // Comprobar acceso de invitados
    if (usuario === null) {

        if (permitirInvitado) {
            return <Outlet />;
        }

        return (
            <Navigate
                to="/login"
                state={{ desde: location }}
                replace
            />
        );
    }

    // Comprobar permisos del usuario autenticado
    if (!tieneRol(...rolesPermitidos)) {
        return (
            <Navigate
                to={esVendedor ? "/vendedor" : "/"}
                replace
            />
        );
    }

    // Permitir acceso al usuario autorizado
    return <Outlet />;
}

export default RutaProtegida;
