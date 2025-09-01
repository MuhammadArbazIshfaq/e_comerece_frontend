// src/App.tsx
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Login from "./components/auth/Login/login";
import Signup from "./components/auth/SignUp/Signup";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import AdminRoute from "./components/auth/AdminRoute";
import Cart from "./components/cart/Cart";
import Products from "./components/products/Products";
import Orders from "./components/orders/Orders";
import AdminDashboard from "./components/admin/AdminDashboard";
import Navbar from "./components/common/Navbar";
import { useAuthInit } from "./hooks/useAuthInit";
import { Toaster } from "react-hot-toast";

function App() {
  const { loading } = useAuthInit();

  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Default route redirects to products */}
        <Route path="/" element={<Navigate to="/products" />} />

        {/* Public routes */}
        <Route path="/products" element={<Products />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected routes */}
        <Route
          path="/cart"
          element={
            <ProtectedRoute loading={loading}>
              <Cart />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute loading={loading}>
              <Orders />
            </ProtectedRoute>
          }
        />

        {/* Admin routes */}
        <Route
          path="/admin"
          element={
            <AdminRoute loading={loading}>
              <AdminDashboard />
            </AdminRoute>
          }
        />
      </Routes>

      {/* Toast notifications */}
      <Toaster
        position="top-right"
        reverseOrder={false}
        gutter={8}
        containerStyle={{
          top: 20,
          right: 20,
        }}
      />
    </Router>
  );
}

export default App;
