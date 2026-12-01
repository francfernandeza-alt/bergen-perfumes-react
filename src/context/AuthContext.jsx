
import {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState
} from "react";

import { useLocation } from "react-router-dom";

import {
    iniciarSesion,
    obtenerSesionActual,
    cerrarSesionActual
} from "../services/autenticacionService.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [usuario, setUsuario] = useState(null);
    const [cargando, setCargando] = useState(true);
    const { pathname } = useLocation();
    const rutaAnterior = useRef(pathname);

    useEffect(() => {
        let activo = true;

        async function verificarSesion() {
            try {
                const sesion = await obtenerSesionActual();

                if (activo) {
                    setUsuario(sesion);
                }
            } catch (error) {
                console.error(
                    "Error al verificar la sesión:",
                    error
                );
            } finally {
                if (activo) {
                    setCargando(false);
                }
            }
        }

        verificarSesion();

        return () => {
            activo = false;
        };
    }, []);


    // Verificar la sesión al cambiar de página
    useEffect(() => {

        if (rutaAnterior.current === pathname) {
            return;
        }

        rutaAnterior.current = pathname;

        // Los invitados no necesitan verificar su sesión
        if (usuario === null) {
            return;
        }

        let activo = true;

        async function comprobarSesion() {

            try {
                const sesion = await obtenerSesionActual();

                if (!activo) {
                    return;
                }

                setUsuario((actual) => {

                    // Evitar modificar una sesión que haya cambiado
                    if (actual !== usuario) {
                        return actual;
                    }

                    if (sesion === null) {
                        return null;
                    }

                    if (
                        sesion.idUsuario !== actual.idUsuario ||
                        sesion.rol !== actual.rol
                    ) {
                        return sesion;
                    }

                    return actual;
                });

            } catch (error) {
                console.error(
                    "Error al comprobar la sesión:",
                    error
                );
            }
        }

        comprobarSesion();

        return () => {
            activo = false;
        };

    }, [pathname, usuario]);


    async function ingresar(correo, contrasena) {
        const usuarioAutenticado = await iniciarSesion(
            correo,
            contrasena
        );

        setUsuario(usuarioAutenticado);

        return usuarioAutenticado;
    }

    async function salir() {

        try {
            await cerrarSesionActual();

        } catch (error) {

            const sesion = await obtenerSesionActual()
                .catch(() => undefined);

            if (sesion !== null) {
                throw error;
            }
        }

        setUsuario(null);
    }

    // Rol del usuario autenticado
    const rol = usuario?.rol ?? null;

    // Identificación de perfiles
    const esAdmin = rol === "ADMIN";
    const esVendedor = rol === "VENDEDOR";
    const esCliente = rol === "CLIENTE";

    // Comprobar uno o varios roles permitidos
    function tieneRol(...rolesPermitidos) {
        return rol !== null
            && rolesPermitidos.includes(rol);
    }

    const valor = {
        usuario,
        cargando,
        autenticado: usuario !== null,
        rol,
        esAdmin,
        esVendedor,
        esCliente,
        tieneRol,
        ingresar,
        salir
    };

    return (
        <AuthContext.Provider value={valor}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const contexto = useContext(AuthContext);

    if (contexto === null) {
        throw new Error(
            "useAuth debe utilizarse dentro de AuthProvider."
        );
    }

    return contexto;
}
