import Texto from "../atoms/Texto";
import Icono from "../atoms/Icono";
import ItemResumen from "../molecules/ItemResumen";
import { formatearPrecio } from "../../scripts/formato/moneda";

import "../../styles/organisms/ResumenCompra.css";

function ResumenPedido({ productos = [], costoEnvio = null }) {

    // Calcular el subtotal de los productos.
    const subtotal = productos.reduce(
        (total, producto) =>
            total + producto.precio * producto.cantidad,
        0
    );

    // Calcular el total estimado del pedido.
    const totalEstimado = subtotal + Number(costoEnvio ?? 0);

    return (
        <section className="resumen-compra">

            <div className="resumen-compra-encabezado">
                <Texto
                    etiqueta="h2"
                    contenido="Resumen del pedido"
                    className="resumen-compra-titulo"
                />

                <Icono nombre="bag-check" />
            </div>

            <div className="resumen-compra-linea"></div>

            <div className="resumen-compra-lista">

                {productos.map((producto) => (
                    <ItemResumen
                        key={producto.id}
                        nombre={producto.nombre}
                        precio={producto.precio}
                        cantidad={producto.cantidad}
                    />
                ))}

            </div>

            <div className="resumen-compra-totales">

                <div className="resumen-compra-fila">
                    <Texto contenido="Subtotal" />
                    <Texto contenido={formatearPrecio(subtotal)} />
                </div>

                <div className="resumen-compra-fila">
                    <Texto contenido="Costo de envío" />
                    <Texto
                        contenido={
                            costoEnvio === null
                                ? "Por seleccionar"
                                : formatearPrecio(Number(costoEnvio))
                        }
                    />
                </div>

                <div className="resumen-compra-fila resumen-compra-total">
                    <Texto contenido="Total estimado" />
                    <Texto
                        contenido={
                            costoEnvio === null
                                ? "Por calcular"
                                : formatearPrecio(totalEstimado)
                        }
                    />
                </div>

            </div>

        </section>
    );
}

export default ResumenPedido;