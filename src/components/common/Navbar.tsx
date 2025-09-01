import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useMutation } from "@apollo/client/react";
import { logout } from "../../store/authSlice";
import { LOGOUT_MUTATION } from "../../apis/auth";
import type { RootState } from "../../store/store";
import styles from "./Navbar.module.scss";

const Navbar: React.FC = () => {
  const { isAuthenticated, user } = useSelector(
    (state: RootState) => state.auth
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [logoutMutation] = useMutation(LOGOUT_MUTATION);

  const handleLogout = async () => {
    try {
      await logoutMutation();
      dispatch(logout());
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          ShopEase
        </Link>

        <div
          className={`${styles.navLinks} ${isMenuOpen ? styles.active : ""}`}
        >
          <Link to="/products" className={styles.navLink}>
            Products
          </Link>

          {isAuthenticated && (
            <Link to="/cart" className={styles.navLink}>
              Cart
            </Link>
          )}

          {isAuthenticated && (
            <Link to="/orders" className={styles.navLink}>
              Orders
            </Link>
          )}

          {isAuthenticated && user?.role === "admin" && (
            <Link to="/admin" className={styles.navLink}>
              Admin Panel
            </Link>
          )}

          <div className={styles.authSection}>
            {isAuthenticated ? (
              <div className={styles.userSection}>
                <span className={styles.userName}>Hi, {user?.name}</span>
                <button onClick={handleLogout} className={styles.logoutBtn}>
                  Logout
                </button>
              </div>
            ) : (
              <div className={styles.authButtons}>
                <Link to="/login" className={styles.loginBtn}>
                  Login
                </Link>
                <Link to="/signup" className={styles.signupBtn}>
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>

        <button className={styles.hamburger} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
