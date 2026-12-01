function Select({
    nombre,
    id,
    valor,
    onChange,
    opciones = [],
    placeholder = "Selecciona una opción",
    requerido = false,
    deshabilitado = false
}) {
    return (
        <select
            className="form-select"
            name={nombre}
            id={id}
            value={valor}
            onChange={onChange}
            required={requerido}
            disabled={deshabilitado}
        >
            <option value="">{placeholder}</option>

            {opciones.map((opcion) => (
                <option
                    key={opcion.valor}
                    value={opcion.valor}
                >
                    {opcion.texto}
                </option>
            ))}
        </select>
    );
}

export default Select;