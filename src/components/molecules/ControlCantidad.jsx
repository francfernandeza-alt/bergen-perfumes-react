
import Boton from "../atoms/Boton";
import Texto from "../atoms/Texto";
import "../../styles/molecules/ControlCantidad.css";

function ControlCantidad({
    cantidad,
    onAumentar,
    onDisminuir,
    minimo = 1,
    maximo = Infinity,
}) {
    return (
        <div className="control-cantidad">

            <Boton
                texto="-"
                variante="blanco"
                onClick={onDisminuir}
                deshabilitado={cantidad <= minimo}
                etiquetaAria="Disminuir cantidad"
            />

            <Texto
                etiqueta="span"
                contenido={cantidad}
                className="control-cantidad-valor"
            />

            <Boton
                texto="+"
                variante="blanco"
                onClick={onAumentar}
                deshabilitado={cantidad >= maximo}
                etiquetaAria="Aumentar cantidad"
            />

        </div>
    );
}

export default ControlCantidad;
