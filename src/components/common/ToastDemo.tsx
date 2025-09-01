// ToastDemo.tsx - Temporary component for testing toasts
import React from "react";
import {
  showSuccessToast,
  showErrorToast,
  showInfoToast,
  showWarningToast,
} from "./CustomToast";
import styles from "./ToastDemo.module.scss";

const ToastDemo: React.FC = () => {
  const handleSuccessToast = () => {
    showSuccessToast("Successfully saved your changes!");
  };

  const handleErrorToast = () => {
    showErrorToast("Failed to connect to the server. Please try again.");
  };

  const handleInfoToast = () => {
    showInfoToast("New features are available in the latest update.");
  };

  const handleWarningToast = () => {
    showWarningToast(
      "Your session will expire in 5 minutes. Please save your work."
    );
  };

  return (
    <div className={styles.demo}>
      <h3>Toast Demo</h3>
      <div className={styles.buttons}>
        <button onClick={handleSuccessToast} className={styles.success}>
          Success Toast
        </button>
        <button onClick={handleErrorToast} className={styles.error}>
          Error Toast
        </button>
        <button onClick={handleInfoToast} className={styles.info}>
          Info Toast
        </button>
        <button onClick={handleWarningToast} className={styles.warning}>
          Warning Toast
        </button>
      </div>
    </div>
  );
};

export default ToastDemo;
