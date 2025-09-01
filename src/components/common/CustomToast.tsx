import React from "react";
import { toast } from "react-hot-toast";

interface CustomToastProps {
  message: string;
  type: "success" | "error" | "info";
  toastId: string;
}

const CustomToast: React.FC<CustomToastProps> = ({
  message,
  type,
  toastId,
}) => {
  const handleClose = () => {
    toast.dismiss(toastId);
  };

  const getStyles = () => {
    switch (type) {
      case "success":
        return {
          backgroundColor: "#10B981",
          borderColor: "#059669",
          color: "#fff",
        };
      case "error":
        return {
          backgroundColor: "#EF4444",
          borderColor: "#dc2626",
          color: "#fff",
        };
      default:
        return {
          backgroundColor: "#3B82F6",
          borderColor: "#2563eb",
          color: "#fff",
        };
    }
  };

  const styles = getStyles();

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 16px",
        borderRadius: "8px",
        border: `1px solid ${styles.borderColor}`,
        backgroundColor: styles.backgroundColor,
        color: styles.color,
        minWidth: "300px",
        maxWidth: "500px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
        position: "relative",
      }}
    >
      <span style={{ flex: 1, marginRight: "12px" }}>{message}</span>
      <button
        onClick={handleClose}
        style={{
          background: "transparent",
          border: "none",
          color: "inherit",
          cursor: "pointer",
          padding: "4px",
          borderRadius: "4px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "20px",
          height: "20px",
          opacity: 0.8,
          transition: "all 0.2s ease",
          fontSize: "16px",
          fontWeight: "bold",
          lineHeight: 1,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.opacity = "1";
          e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.15)";
          e.currentTarget.style.borderRadius = "50%";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.opacity = "0.8";
          e.currentTarget.style.backgroundColor = "transparent";
          e.currentTarget.style.borderRadius = "4px";
        }}
        aria-label="Close notification"
      >
        ×
      </button>
    </div>
  );
};

// Helper functions to show custom toasts
export const showSuccessToast = (message: string) => {
  return toast.custom(
    (t) => <CustomToast message={message} type="success" toastId={t.id} />,
    {
      duration: 3000,
    }
  );
};

export const showErrorToast = (message: string) => {
  return toast.custom(
    (t) => <CustomToast message={message} type="error" toastId={t.id} />,
    {
      duration: 6000,
    }
  );
};

export const showInfoToast = (message: string) => {
  return toast.custom(
    (t) => <CustomToast message={message} type="info" toastId={t.id} />,
    {
      duration: 4000,
    }
  );
};

export default CustomToast;
