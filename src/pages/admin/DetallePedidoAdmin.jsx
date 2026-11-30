import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { obtenerPedidoAdminAPI } from "../../services/pedidoService.js";
import Alerta from "../../components/molecules/Alerta";
import DetallePedido from "../../components/organisms/DetallePedido";
function DetallePedidoAdmin() {
    const { idPedido } = useParams();
    const [pedido, setPedido] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    // Cargar el detalle del pedido para administración y ventas
    useEffect(() => {
        let activo = true;

        async function cargarPedido() {
            setCargando(true);
            setError("");
            setPedido(null);

            try {
                const datos = await obtenerPedidoAdminAPI(idPedido);

                if (activo) {
                    setPedido(datos);
                }
            } catch (error) {
                if (activo) {
                    setError(error.message);
                }
            } finally {
                if (activo) {
                    setCargando(false);
                }
            }
        }

        cargarPedido();

        return () => {
            activo = false;
        };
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
                <Link to=".." relative="path">Volver a pedidos</Link>
            </div>
        );
    }

    // Verificar que exista información del pedido
    if (!pedido) {
        return (
            <div className="container py-4">
                <p>No se encontró el pedido.</p>
                <Link to=".." relative="path">Volver a pedidos</Link>
            </div>
        );
    }
    return (
        <div className="container py-4">
            <h1>Detalle del pedido</h1>

            <Link to=".." relative="path" className="btn btn-marca mb-4">
                Volver a pedidos
            </Link>

            <p>
                <strong>Identificador del cliente: </strong>
                {pedido.idUsuario}
            </p>

            <DetallePedido pedido={pedido} />
        </div>
    );
}

export default DetallePedidoAdmin;