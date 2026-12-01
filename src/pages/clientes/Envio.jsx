
import { Link } from "react-router-dom";

import FormularioEnvio from "../../components/organisms/FormularioEnvio";
import ResumenPedido from "../../components/organisms/ResumenPedido";
import Texto from "../../components/atoms/Texto";
import Icono from "../../components/atoms/Icono";
import Enlace from "../../components/atoms/Enlace";
import { useState } from "react";
import { useCarrito } from "../../context/CarritoContext.jsx";
import { crearPedidoAPI } from "../../services/checkoutService.js";
import "../../styles/pages/Envio.css";

function Envio() {

    const [procesandoCompra, setProcesandoCompra] = useState(false);
    const [pedidoConfirmado, setPedidoConfirmado] = useState(null);
    const [costoEnvio, setCostoEnvio] = useState(null);
    const {
        productos,
        cargando,
        error,
        cargarCarrito
    } = useCarrito();

    // Registrar el pedido y actualizar el carrito.
    const confirmarCompra = async (datosPedido) => {

        if (productos.length === 0) {
            alert("Tu carrito está vacío.");
            return;
        }

        if (procesandoCompra || pedidoConfirmado) {
            return;
        }

        setProcesandoCompra(true);

        try {
            const pedido = await crearPedidoAPI(datosPedido);

            setPedidoConfirmado(pedido);

            try {
                await cargarCarrito();
            } catch {
                alert(
                    "Tu pedido fue registrado, pero no pudimos actualizar " +
                    "la información del carrito. Recarga la página."
                );
            }

        } catch (error) {
            alert(error.message);
        } finally {
            setProcesandoCompra(false);
        }
    };
    // Mostrar la confirmación del pedido registrado.
    if (pedidoConfirmado) {
        return (
            <div className="envio-confirmacion">
                <div className="container">
                    <div className="envio-confirmacion-contenido">

                        <Icono nombre="check-circle" />

                        <Texto
                            etiqueta="h1"
                            contenido="¡Pedido registrado correctamente!"
                        />

                        <Texto
                            contenido={`Pedido #${pedidoConfirmado.idPedido}`}
                        />

                        <Texto
                            contenido={`Estado: ${pedidoConfirmado.estado}`}
                        />

                        <Texto
                            contenido={`Método de pago: ${pedidoConfirmado.metodoPago}`}
                        />

                        <Texto
                            contenido={`Método de envío: ${pedidoConfirmado.metodoEnvio}`}
                        />

                        <Texto
                            contenido={`Total: $${Number(pedidoConfirmado.total).toLocaleString("es-CL")}`}
                        />

                        <div className="envio-confirmacion-acciones">

                            <Enlace
                                to={`/mis-pedidos/${pedidoConfirmado.idPedido}`}
                                texto="Ver mi pedido"
                                className="envio-boton-volver envio-boton-principal"
                            />

                            <Enlace
                                to="/catalogo"
                                texto="Continuar comprando"
                                className="envio-boton-volver envio-boton-secundario"
                            />

                        </div>

                    </div>
                </div>
            </div>
        );
    }
    if (cargando) {
        return (
            <div className="envio-confirmacion">

                <div className="container">

                    <div className="envio-confirmacion-contenido">

                        <Texto
                            etiqueta="h1"
                            contenido="Cargando tu carrito..."
                        />

                        <Texto
                            contenido="Estamos preparando el resumen de tu compra."
                        />

                    </div>

                </div>

            </div>
        );
    }

    if (error) {
        return (
            <div className="envio-confirmacion">

                <div className="container">

                    <div className="envio-confirmacion-contenido">

                        <Icono nombre="exclamation-triangle" />

                        <Texto
                            etiqueta="h1"
                            contenido="No pudimos cargar tu carrito"
                        />

                        <Texto
                            contenido={error}
                        />

                        <Link
                            to="/carrito"
                            className="envio-boton-volver"
                        >
                            Volver al carrito
                        </Link>

                    </div>

                </div>

            </div>
        );
    }

    if (productos.length === 0) {
        return (
            <div className="envio-confirmacion">

                <div className="container">

                    <div className="envio-confirmacion-contenido">

                        <Icono nombre="cart-x" />

                        <Texto
                            etiqueta="h1"
                            contenido="Tu carrito está vacío"
                        />

                        <Texto
                            contenido="Agrega productos antes de finalizar tu compra."
                        />

                        <Link
                            to="/catalogo"
                            className="envio-boton-volver"
                        >
                            Explorar catálogo
                        </Link>

                    </div>

                </div>

            </div>
        );
    }

    return (
        <div className="envio">

            <div className="container">

                <div className="envio-encabezado">

                    <Texto
                        etiqueta="h1"
                        contenido="Finalizar compra"
                        className="envio-titulo"
                    />

                    <Texto
                        contenido="Completa tus datos para confirmar tu pedido."
                        className="envio-descripcion"
                    />

                </div>

                <Link
                    to="/carrito"
                    className="envio-volver"
                >
                    <Icono nombre="arrow-left" />
                    Volver al carrito
                </Link>

                <div className="envio-contenido">

                    <div className="envio-formulario">

                        <FormularioEnvio
                            onConfirmar={confirmarCompra}
                            procesandoCompra={procesandoCompra}
                            onCambioCostoEnvio={setCostoEnvio}
                        />

                    </div>

                    <div className="envio-resumen">

                        <ResumenPedido
                            productos={productos}
                            costoEnvio={costoEnvio}
                        />

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Envio;
