
import { Routes, Route, Navigate } from "react-router-dom";

import LayoutPrincipal from "./components/templates/LayoutPrincipal";
import LayoutAdmin from "./components/templates/LayoutAdmin";

import Inicio from "./pages/publicas/Inicio";
import Catalogo from "./pages/publicas/Catalogo";
import DetalleProducto from "./pages/publicas/DetalleProducto";
import Login from "./pages/publicas/Login";
import Registro from "./pages/publicas/Registro";

import Carrito from "./pages/clientes/Carrito";
import Envio from "./pages/clientes/Envio";
import MisPedidos from "./pages/clientes/MisPedidos";
import DetallePedidoCliente from "./pages/clientes/DetallePedidoCliente";

import Dashboard from "./pages/admin/Dashboard";
import ProductosAdmin from "./pages/admin/ProductosAdmin";
import FormularioProductoAdmin from "./pages/admin/FormularioProductoAdmin";
import PedidosAdmin from "./pages/admin/PedidosAdmin";
import DetallePedidoAdmin from "./pages/admin/DetallePedidoAdmin";

import ProductosVendedor from "./pages/vendedor/ProductosVendedor";
import DetalleProductoVendedor from "./pages/vendedor/DetalleProductoVendedor";

import RutaAdmin from "./routes/RutaAdmin";
import RutaCliente from "./routes/RutaCliente";
import RutaProtegida from "./routes/RutaProtegida";

function App() {
    return (
        <Routes>

            {/* TIENDA: INVITADOS, CLIENTES Y ADMIN */}

            <Route element={
                <RutaProtegida
                    rolesPermitidos={["CLIENTE", "ADMIN"]}
                    permitirInvitado={true}
                />
            }>

                <Route element={<LayoutPrincipal />}>

                    <Route
                        path="/"
                        element={<Inicio />}
                    />

                    <Route
                        path="/catalogo"
                        element={<Catalogo />}
                    />

                    <Route
                        path="/producto/:id"
                        element={<DetalleProducto />}
                    />

                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    <Route
                        path="/registro"
                        element={<Registro />}
                    />

                    {/* Carrito para invitados y clientes */}

                    <Route element={
                        <RutaProtegida
                            rolesPermitidos={["CLIENTE"]}
                            permitirInvitado={true}
                        />
                    }>
                        <Route
                            path="/carrito"
                            element={<Carrito />}
                        />
                    </Route>

                    {/* Funcionalidades exclusivas del cliente */}

                    <Route element={<RutaCliente />}>

                        <Route
                            path="/envio"
                            element={<Envio />}
                        />

                        <Route
                            path="/mis-pedidos"
                            element={<MisPedidos />}
                        />

                        <Route
                            path="/mis-pedidos/:idPedido"
                            element={<DetallePedidoCliente />}
                        />

                    </Route>

                </Route>

            </Route>

            {/* PANEL ADMINISTRATIVO */}

            <Route element={<RutaAdmin />}>

                <Route path="/admin" element={<LayoutAdmin />}>

                    <Route
                        index
                        element={<Dashboard />}
                    />

                    <Route
                        path="productos"
                        element={<ProductosAdmin />}
                    />

                    <Route
                        path="productos/nuevo"
                        element={<FormularioProductoAdmin />}
                    />

                    <Route
                        path="productos/editar/:id"
                        element={<FormularioProductoAdmin />}
                    />

                    <Route
                        path="pedidos"
                        element={<PedidosAdmin />}
                    />

                    <Route
                        path="pedidos/:idPedido"
                        element={<DetallePedidoAdmin />}
                    />

                </Route>

            </Route>

            {/* PANEL DEL VENDEDOR */}

            <Route element={
                <RutaProtegida
                    rolesPermitidos={["VENDEDOR"]}
                />
            }>

                <Route path="/vendedor" element={<LayoutAdmin />}>

                    <Route
                        index
                        element={
                            <Navigate to="productos" replace />
                        }
                    />

                    <Route
                        path="productos"
                        element={<ProductosVendedor />}
                    />

                    <Route
                        path="productos/:id"
                        element={<DetalleProductoVendedor />}
                    />

                    <Route
                        path="pedidos"
                        element={<PedidosAdmin />}
                    />

                    <Route
                        path="pedidos/:idPedido"
                        element={<DetallePedidoAdmin />}
                    />

                </Route>

            </Route>

            {/* RUTAS INEXISTENTES */}

            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />

        </Routes>
    );
}

export default App;
