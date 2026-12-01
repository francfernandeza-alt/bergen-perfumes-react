import Etiqueta from "../atoms/Etiqueta";
import Select from "../atoms/Select";
import "../../styles/molecules/CampoFormulario.css";

function CampoSelect({
    etiqueta,
    nombre,
    valor,
    onChange,
    opciones = [],
    placeholder = "Selecciona una opción",
    requerido = false,
    deshabilitado = false
}) {
    return (
        <div className="campo-formulario">
            <Etiqueta
                texto={etiqueta}
                htmlFor={nombre}
            />

            <Select
                nombre={nombre}
                id={nombre}
                valor={valor}
                onChange={onChange}
                opciones={opciones}
                placeholder={placeholder}
                requerido={requerido}
                deshabilitado={deshabilitado}
            />
        </div>
    );
}

export default CampoSelect;