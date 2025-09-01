import React from "react";
import { toast } from "react-hot-toast";
import styles from "./CustomToast.module.scss";

interface CustomToastProps {
  message: string;
  type: "success" | "error" | "info" | "warning";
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

  return (
    <div className={`${styles.toastContainer} ${styles[type]}`}>
      <span className={styles.toastMessage}>{message}</span>
      <button
        onClick={handleClose}
        className={styles.closeButton}
        aria-label="Close notification"
        type="button"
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
      position: "top-right",
    }
  );
};

export const showErrorToast = (message: string) => {
  return toast.custom(
    (t) => <CustomToast message={message} type="error" toastId={t.id} />,
    {
      duration: 6000,
      position: "top-right",
    }
  );
};

export const showInfoToast = (message: string) => {
  return toast.custom(
    (t) => <CustomToast message={message} type="info" toastId={t.id} />,
    {
      duration: 4000,
      position: "top-right",
    }
  );
};

export const showWarningToast = (message: string) => {
  return toast.custom(
    (t) => <CustomToast message={message} type="warning" toastId={t.id} />,
    {
      duration: 5000,
      position: "top-right",
    }
  );
};

export default CustomToast;
