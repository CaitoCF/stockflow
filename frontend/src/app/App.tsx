import LoginPage from "../features/auth/LoginPage";
import { BrowserRouter, Route, Routes } from "react-router";
import RegisterPage from "../features/register/RegisterPage";
import { AppLayout } from "../components/layout/AppLayout";
import ClientPage from "../features/clients/ClientPage";
import { CreateClientPage } from "../features/clients/CreateClientPage";
import { ProductPage } from "../features/products/ProductPage";
import { CreateProductPage } from "../features/products/CreateProductPage";
import UnitOfMeasurePage from "../features/units-of-measure/UnitOfMeasurePage";
import { CreateUnitOfMeasurePage } from "../features/units-of-measure/CreateUnitOfMeasurePage";
import OrderPage from "../features/orders/OrderPage";
import { CreateOrderPage } from "../features/orders/CreateOrderPage";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/cadastro" element={<RegisterPage />} />

          <Route element={<AppLayout />}>
            <Route path="/clientes" element={<ClientPage />} />
            <Route path="/clientes/novo" element={<CreateClientPage />} />

            <Route path="/produtos" element={<ProductPage />} />
            <Route path="/produtos/novo" element={<CreateProductPage />} />

            <Route path="/unidades" element={<UnitOfMeasurePage />} />
            <Route path="/unidades/novo" element={<CreateUnitOfMeasurePage />} />

            <Route path="/pedidos" element={<OrderPage />} />
            <Route path="/pedidos/novo" element={<CreateOrderPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
