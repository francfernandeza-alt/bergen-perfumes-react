import { obtenerTokenCsrf } from "./autenticacionService.js";

const API_URL = import.meta.env.VITE_API_URL;

// Verifica la respuesta entregada por el backend.
async function verificarRespuesta(respuesta) {
    if (respuesta.status === 401) {
        throw new Error("Debes iniciar sesión para continuar.");
    }

    if (respuesta.status === 403) {
        throw new Error("No tienes permisos para realizar esta operación.");
    }

    if (!respuesta.ok) {
        const datos = await respuesta.json().catch(() => null);
        throw new Error(datos?.mensaje || "No se pudo completar la operación.");
    }

    return respuesta.json();
}

// Obtiene los métodos de pago disponibles.
export async function obtenerMetodosPagoAPI() {
    const respuesta = await fetch(`${API_URL}/metodos-pago`, {
        method: "GET",
        credentials: "include"
    });

    return verificarRespuesta(respuesta);
}

// Obtiene los métodos de envío disponibles.
export async function obtenerMetodosEnvioAPI() {
    const respuesta = await fetch(`${API_URL}/metodos-envio`, {
        method: "GET",
        credentials: "include"
    });

    return verificarRespuesta(respuesta);
}

// Obtiene las regiones disponibles.
export async function obtenerRegionesAPI() {
    const respuesta = await fetch(`${API_URL}/regiones`, {
        method: "GET",
        credentials: "include"
    });

    return verificarRespuesta(respuesta);
}

// Obtiene las comunas de una región.
export async function obtenerComunasAPI(idRegion) {
    const respuesta = await fetch(`${API_URL}/regiones/${idRegion}/comunas`, {
        method: "GET",
        credentials: "include"
    });

    return verificarRespuesta(respuesta);
}

// Obtiene las direcciones del cliente autenticado.
export async function obtenerDireccionesAPI() {
    const respuesta = await fetch(`${API_URL}/direcciones`, {
        method: "GET",
        credentials: "include"
    });

    return verificarRespuesta(respuesta);
}

// Registra una nueva dirección del cliente.
export async function crearDireccionAPI(datosDireccion) {
    const token = await obtenerTokenCsrf();

    const respuesta = await fetch(`${API_URL}/direcciones`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            "X-XSRF-TOKEN": token
        },
        body: JSON.stringify(datosDireccion)
    });

    return verificarRespuesta(respuesta);
}

// Registra un pedido para el cliente autenticado.
export async function crearPedidoAPI(datosPedido) {
    const token = await obtenerTokenCsrf();

    const respuesta = await fetch(`${API_URL}/pedidos`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            "X-XSRF-TOKEN": token
        },
        body: JSON.stringify(datosPedido)
    });

    return verificarRespuesta(respuesta);
}