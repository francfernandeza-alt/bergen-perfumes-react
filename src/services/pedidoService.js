import { obtenerTokenCsrf } from "./autenticacionService.js";

const API_URL = import.meta.env.VITE_API_URL;
const PEDIDOS_URL = `${API_URL}/pedidos`;
const PEDIDOS_ADMIN_URL = `${API_URL}/vendedor/pedidos`;


// Verificar la respuesta del backend
async function verificarRespuesta(respuesta) {
    if (respuesta.status === 401) {
         throw new Error("Debes iniciar sesión para continuar.");
    }

    if (respuesta.status === 403) {
         throw new Error("No tienes permisos para realizar esta operación.");
    }

    if (!respuesta.ok) {
        const datos = await respuesta.json().catch(() => null);

        throw new Error(
            datos?.mensaje || "No se pudo completar la operación."
       );
    }

    return respuesta.json();

}

// Crear un pedido desde el carrito del cliente
export async function crearPedidoAPI(datosPedido) {
    const token = await obtenerTokenCsrf();

    const respuesta = await fetch(PEDIDOS_URL, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            "X-XSRF-TOKEN": token
        },
        body: JSON.stringify({
            idDireccion: datosPedido.idDireccion,
            idMetodoPago: datosPedido.idMetodoPago,
            idMetodoEnvio: datosPedido.idMetodoEnvio
        })
    });

    return verificarRespuesta(respuesta);
}

// Obtener el historial de pedidos del cliente
export async function obtenerMisPedidosAPI() {
    const respuesta = await fetch(PEDIDOS_URL, {
        method: "GET",
        credentials: "include"
    });

    return verificarRespuesta(respuesta);
}

// Obtener el detalle de un pedido del cliente
export async function obtenerMiPedidoAPI(idPedido) {
    const respuesta = await fetch(`${PEDIDOS_URL}/${idPedido}`, {
        method: "GET",
        credentials: "include"
    });

    return verificarRespuesta(respuesta);
}

// Obtener todos los pedidos para administración y ventas
export async function obtenerPedidosAdminAPI() {
    const respuesta = await fetch(PEDIDOS_ADMIN_URL, {
        method: "GET",
        credentials: "include"
    });

    return verificarRespuesta(respuesta);
}

// Obtener el detalle de un pedido para administración y ventas
export async function obtenerPedidoAdminAPI(idPedido) {
    const respuesta = await fetch(`${PEDIDOS_ADMIN_URL}/${idPedido}`, {
        method: "GET",
        credentials: "include"
    });

    return verificarRespuesta(respuesta);
}