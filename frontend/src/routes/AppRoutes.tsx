import { Route, Routes } from "react-router-dom";

import { ProtectedRoute } from "../auth/ProtectedRoute.tsx";
import AddProductPage from "../pages/AddProductPage.tsx";
import CartPage from "../pages/CartPage.tsx";
import CatalogPage from "../pages/CatalogPage";
import CheckoutPage from "../pages/CheckoutPage.tsx";
import EditProductPage from "../pages/EditProductPage.tsx";
import Login from "../pages/LoginPage.tsx";
import MainPage from "../pages/MainPage";
import OrderPage from "../pages/OrderPage.tsx";
import ProductPage from "../pages/ProductPage";
import Profile from "../pages/ProfilePage.tsx";
import Register from "../pages/RegisterPage.tsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/catalog" element={<CatalogPage />} />
      <Route path="product/:id" element={<ProductPage />} />
      <Route path="/add-product" element={<AddProductPage />} />
      <Route path="/edit-product/:id" element={<EditProductPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/order/:id" element={<OrderPage />} />
      <Route
        path="/profile"
        element={(
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        )}
      />
    </Routes>
  );
}
