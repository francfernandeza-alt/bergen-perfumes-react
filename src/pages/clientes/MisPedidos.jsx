import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { obtenerMisPedidosAPI } from "../../services/pedidoService.js";
import Alerta from "../../components/molecules/Alerta";
import TablaPedidosCliente from "../../components/organisms/TablaPedidosCliente";


function MisPedidos() {
    const [pedidos, setPedidos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    // Cargar el historial de pedidos del cliente
    useEffect(() => {
        async function cargarPedidos() {
            try {
                const datos = await obtenerMisPedidosAPI();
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

    // Mostrar mensaje cuando no existen pedidos
    if (pedidos.length === 0) {
        return (
            <div className="container py-4">
                <h1>Mis pedidos</h1>
                <p>Aún no tienes pedidos registrados.</p>
                <Link to="/catalogo">Ver catálogo</Link>
            </div>
        );
    }

    return (
    <div className="container py-4">
        <h1>Mis pedidos</h1>
        <p>Consulta el historial de tus compras.</p>

        <TablaPedidosCliente pedidos={pedidos} />
    </div>
    );
}

export default MisPedidos;