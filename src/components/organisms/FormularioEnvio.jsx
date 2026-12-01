
import { useEffect, useState } from "react";

import CampoFormulario from "../molecules/CampoFormulario";
import CampoSelect from "../molecules/CampoSelect";
import Boton from "../atoms/Boton";
import Texto from "../atoms/Texto";
import Icono from "../atoms/Icono";

import {
    obtenerRegionesAPI,
    obtenerComunasAPI,
    obtenerDireccionesAPI,
    obtenerMetodosPagoAPI,
    obtenerMetodosEnvioAPI,
    crearDireccionAPI
} from "../../services/checkoutService.js";
import "../../styles/organisms/FormularioEnvio.css";




function FormularioEnvio({
    onConfirmar,
    procesandoCompra,
    onCambioCostoEnvio
}) {

    const [datos, setDatos] = useState({
        nombre: "",
        correo: "",
        telefono: "",
        region: "",
        comuna: "",
        direccion: "",
        numero: "",
        alias: "",
        departamento: "",
        indicaciones: "",
        codigoPostal: "",
        metodoPago: "",
        metodoEnvio: ""
    });

    const [regiones, setRegiones] = useState([]);
    const [comunas, setComunas] = useState([]);
    const [direcciones, setDirecciones] = useState([]);
    const [metodosPago, setMetodosPago] = useState([]);
    const [metodosEnvio, setMetodosEnvio] = useState([]);
    const [direccionSeleccionada, setDireccionSeleccionada] = useState("");
    const [cargandoRegiones, setCargandoRegiones] = useState(false);
    const [cargandoComunas, setCargandoComunas] = useState(false);
    const [cargandoDirecciones, setCargandoDirecciones] = useState(false);
    const [cargandoMetodos, setCargandoMetodos] = useState(false);
    const [guardandoDireccion, setGuardandoDireccion] = useState(false);

    // Cargar regiones desde el backend.
    useEffect(() => {

        const cargarRegiones = async () => {
            try {
                setCargandoRegiones(true);

                const resultado = await obtenerRegionesAPI();

                setRegiones(resultado);

            } catch (error) {
                alert(error.message);
            } finally {
                setCargandoRegiones(false);
            }
        };

        cargarRegiones();

    }, []);

    // Cargar métodos de pago y envío desde el backend.
    useEffect(() => {

        const cargarMetodos = async () => {
            try {
                setCargandoMetodos(true);

                const [pagos, envios] = await Promise.all([
                    obtenerMetodosPagoAPI(),
                    obtenerMetodosEnvioAPI()
                ]);

                setMetodosPago(pagos);
                setMetodosEnvio(envios);

            } catch (error) {
                alert(error.message);
            } finally {
                setCargandoMetodos(false);
            }
        };

        cargarMetodos();

    }, []);
    // Cargar direcciones guardadas del cliente.
    useEffect(() => {

        const cargarDirecciones = async () => {
            try {
                setCargandoDirecciones(true);

                const resultado = await obtenerDireccionesAPI();

                setDirecciones(resultado);

            } catch (error) {
                alert(error.message);
            } finally {
                setCargandoDirecciones(false);
            }
        };

        cargarDirecciones();

    }, []);

    // Cargar comunas según la región seleccionada.
    useEffect(() => {

        const cargarComunas = async () => {

            setComunas([]);

            setDatos((anteriores) => ({
                ...anteriores,
                comuna: ""
            }));

            if (!datos.region) {
                return;
            }

            try {
                setCargandoComunas(true);

                const resultado = await obtenerComunasAPI(datos.region);

                setComunas(resultado);

            } catch (error) {
                alert(error.message);
            } finally {
                setCargandoComunas(false);
            }
        };

        cargarComunas();

    }, [datos.region]);
    const manejarCambio = (evento) => {

    const { name, value } = evento.target;

        setDatos((anteriores) => ({
            ...anteriores,
            [name]: value
        }));

        // Actualizar el costo del método de envío seleccionado.
        if (name === "metodoEnvio") {
            const metodoSeleccionado = metodosEnvio.find(
                (metodo) => String(metodo.idMetodoEnvio) === value
            );

            onCambioCostoEnvio?.(metodoSeleccionado?.costo ?? null);
        }
    };

    // Seleccionar una dirección guardada del cliente.
    const manejarSeleccionDireccion = (evento) => {
        setDireccionSeleccionada(evento.target.value);
    };
   // Registrar una nueva dirección del cliente.
    const guardarDireccion = async () => {

        if (guardandoDireccion || procesandoCompra) {
            return;
        }

        if (!datos.region || !datos.comuna) {
            alert("Debes seleccionar una región y comuna.");
            return;
        }

        if (!datos.direccion.trim() || !datos.numero.trim()) {
            alert("Debes ingresar la calle y el número.");
            return;
        }

        try {
            setGuardandoDireccion(true);

            const nuevaDireccion = await crearDireccionAPI({
                idComuna: Number(datos.comuna),
                alias: datos.alias.trim(),
                calle: datos.direccion.trim(),
                numero: datos.numero.trim(),
                departamento: datos.departamento.trim(),
                referencia: datos.indicaciones.trim(),
                codigoPostal: datos.codigoPostal.trim()
            });

            // Actualizar las direcciones disponibles.
            setDirecciones((anteriores) => [
                ...anteriores,
                nuevaDireccion
            ]);

            // Seleccionar automáticamente la dirección registrada.
            setDireccionSeleccionada(String(nuevaDireccion.idDireccion));

            alert("Dirección registrada correctamente.");

        } catch (error) {
            alert(error.message);
        } finally {
            setGuardandoDireccion(false);
        }
    };

    const manejarEnvio = (evento) => {
    evento.preventDefault();

    if (!datos.metodoPago) {
        alert("Debes seleccionar un método de pago.");
        return;
    }

    if (!datos.metodoEnvio) {
        alert("Debes seleccionar un método de envío.");
        return;
    }

    const metodoEnvioSeleccionado = metodosEnvio.find(
        (metodo) =>
            String(metodo.idMetodoEnvio) === String(datos.metodoEnvio)
    );

    if (!metodoEnvioSeleccionado) {
        alert("El método de envío seleccionado no es válido.");
        return;
    }

    const esRetiroEnTienda =
        metodoEnvioSeleccionado.nombre.toLowerCase() === "retiro en tienda";

    if (!esRetiroEnTienda && !direccionSeleccionada) {
        alert("Debes seleccionar una dirección guardada.");
        return;
    }

    const datosPedido = {
        idDireccion: esRetiroEnTienda
            ? null
            : Number(direccionSeleccionada),
        idMetodoPago: Number(datos.metodoPago),
        idMetodoEnvio: Number(datos.metodoEnvio)
    };

    onConfirmar?.(datosPedido);
    };

    return (
        <section className="formulario-envio">

            <div className="formulario-envio-encabezado">

                <Icono nombre="truck" />

                <Texto
                    etiqueta="h2"
                    contenido="Datos de envío"
                    className="formulario-envio-titulo"
                />

            </div>

            <div className="formulario-envio-linea"></div>

            <form onSubmit={manejarEnvio}>
                {direcciones.length > 0 && (
                <div className="mb-4">
                    <CampoSelect
                        etiqueta="Mis direcciones guardadas"
                        nombre="direccionGuardada"
                        valor={direccionSeleccionada}
                        onChange={manejarSeleccionDireccion}
                        placeholder="Selecciona una dirección"
                        deshabilitado={cargandoDirecciones}
                        opciones={direcciones.map((direccion) => ({
                            valor: direccion.idDireccion,
                            texto: `${direccion.alias || "Sin alias"} - ${direccion.calle} ${direccion.numero}, ${direccion.nombreComuna}`
                        }))}
                    />
                </div>
            )}
                <div className="row g-3">

                    <div className="col-12 col-md-6">
                        <CampoFormulario
                            etiqueta="Nombre completo"
                            nombre="nombre"
                            placeholder="Ingresa tu nombre"
                            valor={datos.nombre}
                            onChange={manejarCambio}
                            requerido={true}
                        />
                    </div>

                    <div className="col-12 col-md-6">
                        <CampoFormulario
                            etiqueta="Correo electrónico"
                            tipo="email"
                            nombre="correo"
                            placeholder="ejemplo@correo.cl"
                            valor={datos.correo}
                            onChange={manejarCambio}
                            requerido={true}
                        />
                    </div>

                    <div className="col-12 col-md-6">
                        <CampoFormulario
                            etiqueta="Teléfono"
                            tipo="tel"
                            nombre="telefono"
                            placeholder="+56 9 1234 5678"
                            valor={datos.telefono}
                            onChange={manejarCambio}
                            requerido={true}
                        />
                    </div>

                    <div className="col-12 col-md-6">
                        <CampoSelect
                            etiqueta="Región"
                            nombre="region"
                            valor={datos.region}
                            onChange={manejarCambio}
                            placeholder="Selecciona una región"
                            requerido={true}
                            deshabilitado={cargandoRegiones}
                            opciones={regiones.map((region) => ({
                                valor: region.idRegion,
                                texto: region.nombre
                            }))}
                        />
                    </div>

                    <div className="col-12 col-md-6">
                        <CampoSelect
                            etiqueta="Comuna"
                            nombre="comuna"
                            valor={datos.comuna}
                            onChange={manejarCambio}
                            placeholder="Selecciona una comuna"
                            requerido={true}
                            deshabilitado={!datos.region || cargandoComunas}
                            opciones={comunas.map((comuna) => ({
                                valor: comuna.idComuna,
                                texto: comuna.nombre
                            }))}
                        />
                    </div>

                    <div className="col-12 col-md-6">
                        <CampoFormulario
                            etiqueta="Calle"
                            nombre="direccion"
                            placeholder="Ej: Avenida Central"
                            valor={datos.direccion}
                            onChange={manejarCambio}
                            deshabilitado={guardandoDireccion || procesandoCompra}
                        />
                    </div>

                    <div className="col-12 col-md-6">
                        <CampoFormulario
                            etiqueta="Número"
                            nombre="numero"
                            placeholder="Ej: 1234"
                            valor={datos.numero}
                            onChange={manejarCambio}
                            deshabilitado={guardandoDireccion || procesandoCompra}
                        />
                    </div>

                    <div className="col-12 col-md-6">
                        <CampoFormulario
                            etiqueta="Alias de dirección"
                            nombre="alias"
                            placeholder="Ej: Casa o Trabajo"
                            valor={datos.alias}
                            onChange={manejarCambio}
                            deshabilitado={guardandoDireccion || procesandoCompra}
                        />
                    </div>

                    <div className="col-12 col-md-6">
                        <CampoFormulario
                            etiqueta="Departamento"
                            nombre="departamento"
                            placeholder="Ej: 302"
                            valor={datos.departamento}
                            onChange={manejarCambio}
                            deshabilitado={guardandoDireccion || procesandoCompra}
                        />
                    </div>

                    <div className="col-12 col-md-6">
                        <CampoFormulario
                            etiqueta="Código postal"
                            nombre="codigoPostal"
                            placeholder="Ingresa tu código postal"
                            valor={datos.codigoPostal}
                            onChange={manejarCambio}
                            deshabilitado={guardandoDireccion || procesandoCompra}
                        />
                    </div>

                    <div className="col-12">
                        <CampoFormulario
                            etiqueta="Indicaciones adicionales"
                            nombre="indicaciones"
                            placeholder="Departamento o referencias"
                            valor={datos.indicaciones}
                            onChange={manejarCambio}
                        />
                    </div>

                    <div className="col-12">
                        <Boton
                            texto={guardandoDireccion ? "Guardando dirección..." : "Guardar dirección"}
                            tipo="button"
                            variante="marca"
                            onClick={guardarDireccion}
                            deshabilitado={
                                guardandoDireccion ||
                                procesandoCompra ||
                                cargandoDirecciones ||
                                cargandoComunas
                            }
                        />
                    </div>
                </div>

                <div className="formulario-envio-pago">

                    <Texto
                        etiqueta="h3"
                        contenido="Método de pago"
                    />

                    <CampoSelect
                        etiqueta="Selecciona tu método de pago"
                        nombre="metodoPago"
                        valor={datos.metodoPago}
                        onChange={manejarCambio}
                        placeholder="Selecciona un método de pago"
                        requerido={true}
                        deshabilitado={cargandoMetodos}
                        opciones={metodosPago.map((metodo) => ({
                            valor: metodo.idMetodoPago,
                            texto: metodo.nombre
                        }))}
                    />

                    <div className="mt-4">

                        <CampoSelect
                            etiqueta="Método de envío"
                            nombre="metodoEnvio"
                            valor={datos.metodoEnvio}
                            onChange={manejarCambio}
                            placeholder="Selecciona un método de envío"
                            requerido={true}
                            deshabilitado={cargandoMetodos}
                            opciones={metodosEnvio.map((metodo) => ({
                                valor: metodo.idMetodoEnvio,
                                texto: `${metodo.nombre} - $${metodo.costo}`
                            }))}
                        />

                    </div>

                </div>

                <Boton
                    texto={procesandoCompra ? "Procesando compra..." : "Confirmar compra"}
                    tipo="submit"
                    variante="marca"
                    className="formulario-envio-boton"
                    deshabilitado={
                        procesandoCompra ||
                        guardandoDireccion ||
                        cargandoDirecciones ||
                        cargandoMetodos
                    }
                />

            </form>

        </section>
    );
}

export default FormularioEnvio;
