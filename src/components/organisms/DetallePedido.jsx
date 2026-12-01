import { formatearPrecio } from "../../scripts/formato/moneda";

// Mostrar la información del pedido
function DetallePedido({ pedido }) {
    return (
        <div>
            {/* Información general */}
            <div className="card mb-4">
                <div className="card-body">
                    <h2>Pedido #{pedido.idPedido}</h2>

                    <p>
                        <strong>Fecha: </strong>
                        {new Date(pedido.fechaCreacion).toLocaleDateString("es-CL")}
                    </p>

                    <p>
                        <strong>Estado: </strong>
                        {pedido.estado}
                    </p>

                    <p>
                        <strong>Método de pago: </strong>
                        {pedido.metodoPago}
                    </p>

                    <p>
                        <strong>Método de envío: </strong>
                        {pedido.metodoEnvio}
                    </p>
                    {pedido.idDireccion != null && (
                    <p>
                        <strong>Identificador de dirección: </strong>
                        {pedido.idDireccion}
                    </p>
                )}
                </div>
            </div>

            {/* Productos comprados */}
            <div className="card mb-4">
                <div className="card-body">
                    <h3>Productos comprados</h3>

                    <div className="table-responsive">
                        <table className="table align-middle">
                            <thead>
                                <tr>
                                    <th>Producto</th>
                                    <th>Cantidad</th>
                                    <th>Precio unitario</th>
                                    <th>Subtotal</th>
                                </tr>
                            </thead>

                            <tbody>
                                {pedido.detalles.map((detalle) => (
                                    <tr key={detalle.idDetalle}>
                                        <td>{detalle.nombreProducto}</td>
                                        <td>{detalle.cantidad}</td>
                                        <td>{formatearPrecio(detalle.precioUnitario)}</td>
                                        <td>{formatearPrecio(detalle.subtotal)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            {/* Resumen del pedido */}
            <div className="card mb-4">
                <div className="card-body">
                    <h3>Resumen del pedido</h3>

                    <p>
                        <strong>Subtotal: </strong>
                        {formatearPrecio(pedido.subtotal)}
                    </p>

                    <p>
                        <strong>Costo de envío: </strong>
                        {formatearPrecio(pedido.costoEnvio)}
                    </p>

                    <hr />

                    <h4>Total: {formatearPrecio(pedido.total)}</h4>
                </div>
            </div>
        </div>
    );
}

export default DetallePedido;