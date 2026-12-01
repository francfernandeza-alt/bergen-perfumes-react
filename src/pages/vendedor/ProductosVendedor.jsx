
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import TablaProductosAdmin from "../../components/organisms/TablaProductosAdmin";
import Texto from "../../components/atoms/Texto";
import Boton from "../../components/atoms/Boton";
import Mensaje from "../../components/atoms/Mensaje";

import { listarProductosAdmin } from "../../services/adminProductoService.js";

import "../../styles/pages/ProductosAdmin.css";

// Listado de productos para el VENDEDOR: solo consulta, sin crear, editar ni desactivar
function ProductosVendedor() {

    const navigate = useNavigate();

    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    // Cada cambio de "recarga" vuelve a consultar la API
    const [recarga, setRecarga] = useState(0);

    useEffect(() => {
        let activo = true;

        listarProductosAdmin()
            .then((lista) => {
                if (activo) {
                    setProductos(lista);
                    setError("");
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
    }, [recarga]);

    const reintentar = () => {
        setCargando(true);
        setError("");
        setRecarga((anterior) => anterior + 1);
    };

    const verDetalle = (producto) => {
        navigate(`/vendedor/productos/${producto.id}`);
    };

    return (
        <div className="productos-admin">

            {/* ENCABEZADO */}

            <div className="productos-admin-encabezado">

                <div className="productos-admin-informacion">

                    <Texto
                        etiqueta="h1"
                        contenido="Productos"
                        className="productos-admin-titulo"
                    />

                    <Texto
                        contenido="Consulta los perfumes disponibles, sus precios y su stock."
                        className="productos-admin-descripcion"
                    />

                </div>

            </div>

            {/* TABLA DE PRODUCTOS */}

            <div className="productos-admin-contenido">

                {cargando ? (

                    <Mensaje
                        texto="Cargando productos..."
                        variante="secondary"
                    />

                ) : error ? (

                    <div>
                        <Mensaje texto={error} variante="danger" />

                        <Boton
                            texto="Reintentar"
                            variante="outline-secondary"
                            onClick={reintentar}
                        />
                    </div>

                ) : (

                    <TablaProductosAdmin
                        productos={productos}
                        titulo="Catálogo de productos"
                        puedeAdministrar={false}
                        onVerDetalle={verDetalle}
                    />

                )}

            </div>

        </div>
    );
}

export default ProductosVendedor;
