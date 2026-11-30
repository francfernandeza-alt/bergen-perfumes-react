import { Link } from "react-router-dom";
import { formatearPrecio } from "../../scripts/formato/moneda";

// Mostrar el historial de pedidos del cliente
function TablaPedidosCliente({ pedidos }) {
    return (
        <div className="table-responsive">
            <table className="table align-middle">
                <thead>
                    <tr>
                        <th>Pedido</th>
                        <th>Fecha</th>
                        <th>Estado</th>
                        <th>Total</th>
                        <th>Detalle</th>
                    </tr>
                </thead>

                <tbody>
                    {pedidos.map((pedido) => (
                        <tr key={pedido.idPedido}>
                            <td>#{pedido.idPedido}</td>
                            <td>
                                {new Date(pedido.fechaCreacion).toLocaleDateString("es-CL")}
                            </td>
                            <td>{pedido.estado}</td>
                            <td>{formatearPrecio(pedido.total)}</td>
                            <td>
                                <Link
                                    to={`/mis-pedidos/${pedido.idPedido}`}
                                    className="btn btn-marca"
                                >
                                    Ver detalle
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TablaPedidosCliente;