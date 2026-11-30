import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { obtenerMiPedidoAPI } from "../../services/pedidoService.js";
import Alerta from "../../components/molecules/Alerta";
import DetallePedido from "../../components/organisms/DetallePedido";

function DetallePedidoCliente() {

    const { idPedido } = useParams();
    const [pedido, setPedido] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    // Cargar el detalle del pedido del cliente
    useEffect(() => {
        async function cargarPedido() {
            setCargando(true);
            setError("");
            setPedido(null);

            try {
                const datos = await obtenerMiPedidoAPI(idPedido);
                setPedido(datos);
            } catch (error) {
                setError(error.message);
            } finally {
                setCargando(false);
            }
        }

        cargarPedido();
    }, [idPedido]);
    // Mostrar el estado de carga
    if (cargando) {
        return (
            <div className="container py-4">
                <p>Cargando detalle del pedido...</p>
            </div>
        );
    }

    // Mostrar errores de la consulta
    if (error) {
        return (
            <div className="container py-4">
                <Alerta mensaje={error} tipo="error" />
                <Link to="/mis-pedidos">Volver a mis pedidos</Link>
            </div>
        );
    }

    // Verificar que exista información del pedido
    if (!pedido) {
        return (
            <div className="container py-4">
                <p>No se encontró el pedido.</p>
                <Link to="/mis-pedidos">Volver a mis pedidos</Link>
            </div>
        );
    }
    return (
    <div className="container py-4">
        <h1>Detalle de mi pedido</h1>

        <Link to="/mis-pedidos" className="btn btn-marca mb-4">
            Volver a mis pedidos
        </Link>

        <DetallePedido pedido={pedido} />
    </div>
    );
}

export default DetallePedidoCliente;