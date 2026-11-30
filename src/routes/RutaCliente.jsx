
import RutaProtegida from "./RutaProtegida";

function RutaCliente() {

    return (
        <RutaProtegida
            rolesPermitidos={["CLIENTE"]}
        />
    );
}

export default RutaCliente;
