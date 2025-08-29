// src/App.tsx
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Login from "./components/Login/login";
import Signup from "./components/auth/Signup";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Cart from "./components/cart/Cart";
import { useAuthInit } from "./hooks/useAuthInit";

function App() {
  const { loading } = useAuthInit();
  return (
    <Router>
      <Routes>
        {/* Default route redirects to /cart (change as needed) */}
        {/* <Route path="/" element={<Navigate to="/cart" />} /> */}

        {/* Auth routes */}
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
      </Routes>
    </Router>
  );
}

export default App;
