
import Texto from "../atoms/Texto";
import { formatearPrecio } from "../../scripts/formato/moneda";

import "../../styles/molecules/PrecioProducto.css";

function PrecioProducto({
    precio,
    precioAnterior,
}) {
    return (
        <div className="precio-producto">

            {precioAnterior != null && precioAnterior > precio && (
                <Texto
                    etiqueta="span"
                    contenido={formatearPrecio(precioAnterior)}
                    className="precio-anterior"
                />
            )}

            <Texto
                etiqueta="span"
                contenido={formatearPrecio(precio)}
                className="precio-actual"
            />

        </div>
    );
}

export default PrecioProducto;
