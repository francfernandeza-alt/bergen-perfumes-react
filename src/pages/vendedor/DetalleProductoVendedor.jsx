
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Texto from "../../components/atoms/Texto";
import Boton from "../../components/atoms/Boton";
import Mensaje from "../../components/atoms/Mensaje";
import Imagen from "../../components/atoms/Imagen";
import Icono from "../../components/atoms/Icono";

import { obtenerProductoAdmin } from "../../services/adminProductoService.js";
import { formatearPrecio } from "../../scripts/formato/moneda";

import "../../styles/pages/DetalleProductoVendedor.css";

// Detalle de un producto para el VENDEDOR: solo lectura
function DetalleProductoVendedor() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [producto, setProducto] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let activo = true;

        obtenerProductoAdmin(id)
            .then((encontrado) => {
                if (activo) {
                    setProducto(encontrado);
                }
            })
            .catch((e) => {
                if (activo) {
                    setError(e.message);
                }
            })
            .finally(() => {
                if (activo) {
                    setCargando(false);
                }
            });

        return () => {
            activo = false;
        };
    }, [id]);

    const volver = () => {
        navigate("/vendedor/productos");
    };

    if (cargando) {
        return (
            <div className="detalle-producto-vendedor">
                <Mensaje texto="Cargando producto..." variante="secondary" />
            </div>
        );
    }

    if (error || !producto) {
        return (
            <div className="detalle-producto-vendedor">

                <Texto
                    etiqueta="h1"
                    contenido="Producto no encontrado"
                    className="detalle-producto-vendedor-titulo"
                />

                <Mensaje
                    texto={error || "El producto que buscas no existe o fue desactivado."}
                    variante="warning"
                />

                <Boton
                    texto="Volver a productos"
                    variante="outline-secondary"
                    onClick={volver}
                />

            </div>
        );
    }

    // Filas de la ficha: solo se muestran los datos que existen
    const datos = [
        { etiqueta: "Marca", valor: producto.marca },
        { etiqueta: "Categoría", valor: producto.categoria },
        {
            etiqueta: "Volumen",
            valor: producto.volumenMl != null ? `${producto.volumenMl} ml` : null
        },
        {
            etiqueta: "Stock",
            valor: producto.stock > 0
                ? `${producto.stock} disponibles`
                : "Sin stock"
        },
        { etiqueta: "Estado", valor: producto.activo ? "Activo" : "Inactivo" },
        { etiqueta: "Destacado", valor: producto.destacado ? "Sí" : "No" }
    ].filter((dato) => dato.valor != null && dato.valor !== "");

    return (
        <div className="detalle-producto-vendedor">

            <Boton
                texto="Volver a productos"
                variante="outline-secondary"
                className="detalle-producto-vendedor-volver"
                onClick={volver}
            />

            <div className="detalle-producto-vendedor-contenido">

                {/* IMAGEN */}

                <div className="detalle-producto-vendedor-imagen">
                    {producto.imagen ? (
                        <Imagen
                            src={producto.imagen}
                            alt={producto.nombre}
                        />
                    ) : (
                        <span
                            className="detalle-producto-vendedor-sin-imagen"
                            title="Sin imagen"
                        >
                            <Icono nombre="image" />
                        </span>
                    )}
                </div>

                {/* INFORMACIÓN */}

                <div className="detalle-producto-vendedor-informacion">

                    <Texto
                        etiqueta="h1"
                        contenido={producto.nombre}
                        className="detalle-producto-vendedor-titulo"
                    />

                    <div className="detalle-producto-vendedor-precio">
                        {producto.precioOferta != null ? (
                            <>
                                <Texto
                                    contenido={formatearPrecio(producto.precioOferta)}
                                    className="detalle-producto-vendedor-precio-actual"
                                />
                                <del>{formatearPrecio(producto.precio)}</del>
                            </>
                        ) : (
                            <Texto
                                contenido={formatearPrecio(producto.precio)}
                                className="detalle-producto-vendedor-precio-actual"
                            />
                        )}
                    </div>

                    <dl className="detalle-producto-vendedor-datos">
                        {datos.map((dato) => (
                            <div key={dato.etiqueta}>
                                <dt>{dato.etiqueta}</dt>
                                <dd>{dato.valor}</dd>
                            </div>
                        ))}
                    </dl>

                    {producto.descripcion && (
                        <>
                            <Texto
                                etiqueta="h2"
                                contenido="Descripción"
                                className="detalle-producto-vendedor-subtitulo"
                            />
                            <Texto contenido={producto.descripcion} />
                        </>
                    )}

                </div>

            </div>

        </div>
    );
}

export default DetalleProductoVendedor;
