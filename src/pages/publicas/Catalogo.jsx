
import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import ListaProductos from "../../components/organisms/ListaProductos";
import Buscador from "../../components/molecules/Buscador";
import Texto from "../../components/atoms/Texto";
import Icono from "../../components/atoms/Icono";

import { obtenerProductosAPI } from "../../services/productoService";
import { useCarrito } from "../../context/CarritoContext.jsx";
import { usePermisoCarrito } from "../../hooks/usePermisoCarrito.js";

import "../../styles/pages/Catalogo.css";

function Catalogo() {

    const navigate = useNavigate();

    const [searchParams] = useSearchParams();

    const { agregarAlCarrito } = useCarrito();
    const puedeAgregarAlCarrito = usePermisoCarrito();

    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [agregando, setAgregando] = useState(false);

    const [busqueda, setBusqueda] = useState(
        () => searchParams.get("buscar") || ""
    );

    const [marcaSeleccionada, setMarcaSeleccionada] = useState("");

    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(
        () => searchParams.get("categoria") || ""
    );

    useEffect(() => {

        let activo = true;

        async function cargarProductos() {

            try {
                const datos = await obtenerProductosAPI();

                if (activo) {
                    setProductos(datos);
                }

            } catch (error) {

                console.error("Error al cargar productos:", error);

                if (activo) {
                    setError(
                        "No fue posible cargar los productos. Intenta nuevamente."
                    );
                }

            } finally {

                if (activo) {
                    setCargando(false);
                }
            }
        }

        cargarProductos();

        return () => {
            activo = false;
        };

    }, []);

    const marcasDisponibles = [
        ...new Set(
            productos
                .map((producto) => producto.marca)
                .filter(Boolean)
        )
    ].sort();

    const categoriasDisponibles = [
        ...new Set(
            productos
                .map((producto) => producto.categoria)
                .filter(Boolean)
        )
    ].sort();

    useEffect(() => {
        setCategoriaSeleccionada(
            searchParams.get("categoria") || ""
        );

        setBusqueda(
            searchParams.get("buscar") || ""
        );
    }, [searchParams]);

    const manejarBusqueda = (texto) => {
        setBusqueda(texto);
    };

    const soloOfertas = searchParams.get("ofertas") === "true";

    const productosFiltrados = productos.filter((producto) => {

        const coincideNombre = producto.nombre
            .toLowerCase()
            .includes(busqueda.toLowerCase().trim());

        const coincideMarca =
            marcaSeleccionada === "" ||
            producto.marca === marcaSeleccionada;

        const coincideCategoria =
            categoriaSeleccionada === "" ||
            producto.categoria === categoriaSeleccionada;

        const coincideOferta = !soloOfertas ||
        (
            producto.precioAnterior != null &&
            producto.precioAnterior > producto.precio
        );

        return coincideNombre &&
            coincideMarca &&
            coincideCategoria &&
            coincideOferta;
    });

    const verDetalle = (id) => {
        navigate(`/producto/${id}`);
    };

    const manejarAgregarAlCarrito = async (producto) => {

        if (!puedeAgregarAlCarrito || agregando) {
            return;
        }

        setAgregando(true);

        try {

            const agregado = await agregarAlCarrito(
                producto.id,
                1,
                producto
            );

            if (agregado) {
                alert(
                    "Producto agregado al carrito correctamente."
                );
            } else {
                alert(
                    "No se pudo agregar el producto. Revisa el stock disponible."
                );
            }

        } catch (error) {

            console.error(
                "Error al agregar producto desde catálogo:",
                error
            );

            alert(
                error.message ||
                "No fue posible agregar el producto al carrito."
            );

        } finally {
            setAgregando(false);
        }
    };

    return (
        <div className="catalogo">

            <section className="catalogo-encabezado">

                <div className="container">

                    <div className="catalogo-encabezado-contenido">

                        <Texto
                            etiqueta="p"
                            contenido="BERGEN PERFUMES"
                            className="catalogo-etiqueta"
                        />

                        <Texto
                            etiqueta="h1"
                            contenido="Nuestro catálogo"
                            className="catalogo-titulo"
                        />

                        <Texto
                            contenido="Explora nuestra colección de fragancias y encuentra el perfume ideal para ti."
                            className="catalogo-descripcion"
                        />

                    </div>

                </div>

            </section>

            <section className="catalogo-productos">

                <div className="container">

                    <div className="catalogo-herramientas">

                        <div className="catalogo-buscador">

                            <Buscador onBuscar={manejarBusqueda} />

                        </div>

                        <div className="catalogo-marcas">

                            <select
                                className="form-select"
                                value={marcaSeleccionada}
                                onChange={(evento) =>
                                    setMarcaSeleccionada(evento.target.value)
                                }
                            >
                                <option value="">
                                    Todas las marcas
                                </option>

                                {marcasDisponibles.map((marca) => (
                                    <option
                                        key={marca}
                                        value={marca}
                                    >
                                        {marca}
                                    </option>
                                ))}
                            </select>

                        </div>

                        <div className="catalogo-categorias">

                            <select
                                className="form-select"
                                value={categoriaSeleccionada}
                                onChange={(evento) =>
                                    setCategoriaSeleccionada(
                                        evento.target.value
                                    )
                                }
                            >
                                <option value="">
                                    Todas las categorías
                                </option>

                                {categoriasDisponibles.map((categoria) => (
                                    <option
                                        key={categoria}
                                        value={categoria}
                                    >
                                        {categoria}
                                    </option>
                                ))}
                            </select>

                        </div>

                        <Texto
                            contenido={`${productosFiltrados.length} productos encontrados`}
                            className="catalogo-contador"
                        />

                    </div>

                    {cargando ? (

                        <p>Cargando productos...</p>

                    ) : error ? (

                        <p role="alert">{error}</p>

                    ) : (

                        <ListaProductos
                            productos={productosFiltrados}
                            onDetalle={verDetalle}
                            onAgregar={
                                puedeAgregarAlCarrito
                                    ? manejarAgregarAlCarrito
                                    : undefined
                            }
                        />

                    )}

                </div>

            </section>

            <section className="catalogo-informacion">

                <div className="container">

                    <Icono nombre="stars" />

                    <Texto
                        contenido="Encuentra tu esencia en Bergen Perfumes."
                    />

                </div>

            </section>

        </div>
    );
}

export default Catalogo;
