
import RutaProtegida from "./RutaProtegida";

function RutaAdmin() {

    return (
        <RutaProtegida
            rolesPermitidos={["ADMIN"]}
        />
    );
}

export default RutaAdmin;
