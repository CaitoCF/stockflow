import { BrowserRouter, Route, Routes } from "react-router";
import LoginPage from "../features/auth/LoginPage";
import RegisterPage from "../features/register/RegisterPage";
import { AppLayout } from "../components/layout/AppLayout";
import ClientPage from "../features/clients/ClientPage";
import { ClientFormPage } from "../features/clients/ClientFormPage";
import { ProductPage } from "../features/products/ProductPage";
import { ProductFormPage } from "../features/products/ProductFormPage";
import UnitOfMeasurePage from "../features/units-of-measure/UnitOfMeasurePage";
import { UnitOfMeasureFormPage } from "../features/units-of-measure/UnitOfMeasureFormPage";
import OrderPage from "../features/orders/OrderPage";
import { OrderFormPage } from "../features/orders/OrderFormPage";
import HomePage from "../features/home/HomePage";
import { PrivateRoutes } from "./PrivateRoutes";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/cadastro" element={<RegisterPage />} />

        <Route element={<PrivateRoutes />}>
          <Route element={<AppLayout />}>
            <Route index element={<HomePage />} />

            <Route path="clientes" element={<ClientPage />} />
            <Route path="clientes/novo" element={<ClientFormPage />} />
            <Route path="clientes/:id" element={<ClientFormPage />} />

            <Route path="produtos" element={<ProductPage />} />
            <Route path="produtos/novo" element={<ProductFormPage />} />
            <Route path="produtos/:id" element={<ProductFormPage />} />

            <Route path="unidades" element={<UnitOfMeasurePage />} />
            <Route path="unidades/novo" element={<UnitOfMeasureFormPage />} />
            <Route path="unidades/:id" element={<UnitOfMeasureFormPage />} />

            <Route path="pedidos" element={<OrderPage />} />
            <Route path="pedidos/novo" element={<OrderFormPage />} />
            <Route path="pedidos/:id" element={<OrderFormPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
