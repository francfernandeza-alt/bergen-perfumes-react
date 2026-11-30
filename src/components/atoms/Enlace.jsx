
import { Link } from "react-router-dom";

function Enlace({
    texto,
    href,
    to,
    target = "_self",
    className = "",
}) {
    const rel =
        target === "_blank"
            ? "noopener noreferrer"
            : undefined;

    if (to != null) {
        return (
            <Link
                to={to}
                target={target}
                rel={rel}
                className={className}
            >
                {texto}
            </Link>
        );
    }

    return (
        <a
            href={href}
            target={target}
            rel={rel}
            className={className}
        >
            {texto}
        </a>
    );
}

export default Enlace;
