import { useAuth } from "../context/AuthContext.jsx";

export function usePermisoCarrito() {

    const {
        usuario,
        cargando,
        esCliente
    } = useAuth();

    return !cargando && (
        usuario === null || esCliente
    );
}