import { useState, useEffect } from "react";
import { obtenerPedidosAdminAPI } from "../../services/pedidoService.js";
import Alerta from "../../components/molecules/Alerta";
import TablaPedidosAdmin from "../../components/organisms/TablaPedidosAdmin";

function PedidosAdmin() {
    const [pedidos, setPedidos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    // Cargar los pedidos para administración y ventas
    useEffect(() => {
        async function cargarPedidos() {
            try {
                const datos = await obtenerPedidosAdminAPI();
                setPedidos(datos);
            } catch (error) {
                setError(error.message);
            } finally {
                setCargando(false);
            }
        }

        cargarPedidos();
    }, []);
    // Mostrar el estado de carga
    if (cargando) {
        return (
            <div className="container py-4">
                <p>Cargando pedidos...</p>
            </div>
        );
    }

    // Mostrar errores de la consulta
    if (error) {
        return (
            <div className="container py-4">
                <Alerta mensaje={error} tipo="error" />
            </div>
        );
    }

    // Verificar si existen pedidos registrados
    if (pedidos.length === 0) {
        return (
            <div className="container py-4">
                <h1>Pedidos</h1>
                <p>No existen pedidos registrados.</p>
            </div>
        );
    }
    return (
        <div className="container py-4">
            <h1>Pedidos</h1>
            <p>Consulta los pedidos registrados en la tienda.</p>

            <TablaPedidosAdmin pedidos={pedidos} />
        </div>
    );
}

export default PedidosAdmin;