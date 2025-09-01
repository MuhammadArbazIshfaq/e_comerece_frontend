import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import type { RootState } from "../../store/store";

interface AdminRouteProps {
  children: React.ReactNode;
  loading?: boolean;
}

const AdminRoute: React.FC<AdminRouteProps> = ({ children, loading }) => {
  const { isAuthenticated, user } = useSelector(
    (state: RootState) => state.auth
  );

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          fontSize: "1.2rem",
          color: "#667eea",
        }}
      >
        Loading...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check if user has admin role
  if (user?.role !== "admin") {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <h1
          style={{ color: "#e53e3e", fontSize: "3rem", marginBottom: "1rem" }}
        >
          🚫 Access Denied
        </h1>
        <p
          style={{ color: "#4a5568", fontSize: "1.2rem", marginBottom: "2rem" }}
        >
          You don't have permission to access the admin panel.
        </p>
        <button
          style={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
            border: "none",
            padding: "1rem 2rem",
            borderRadius: "8px",
            fontSize: "1rem",
            cursor: "pointer",
          }}
          onClick={() => window.history.back()}
        >
          Go Back
        </button>
      </div>
    );
  }

  return <>{children}</>;
};

export default AdminRoute;
