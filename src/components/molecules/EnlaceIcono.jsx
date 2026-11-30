
import Enlace from "../atoms/Enlace";
import Icono from "../atoms/Icono";
import "../../styles/molecules/EnlaceIcono.css";

function EnlaceIcono({
    texto,
    icono,
    href,
    to,
    target = "_self",
}) {
    return (
        <Enlace
            href={href}
            to={to}
            target={target}
            className="enlace-icono"
            texto={
                <>
                    <Icono nombre={icono} />
                    <span>{texto}</span>
                </>
            }
        />
    );
}

export default EnlaceIcono;
