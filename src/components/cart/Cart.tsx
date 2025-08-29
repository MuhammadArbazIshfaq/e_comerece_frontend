import React from "react";
import { useGetCart } from "../../hooks/useGetCart";
import styles from "./Cart.module.scss";

const Cart: React.FC = () => {
  const { cart, loading, error, checkout } = useGetCart();

  if (loading) return <div>Loading cart...</div>;
  if (error) return <div className={styles.error}>{error}</div>;
  if (!cart || cart.items.length === 0) return <div>Your cart is empty.</div>;

  return (
    <div className={styles.cartContainer}>
      <h2>Your Cart</h2>
      <ul className={styles.cartList}>
        {cart.items.map((item: any) => (
          <li key={item.id} className={styles.cartItem}>
            <span>{item.product.name}</span>
            <span>Qty: {item.quantity}</span>
            <span>${item.product.price}</span>
          </li>
        ))}
      </ul>
      <button className={styles.checkoutBtn} onClick={checkout}>
        Checkout
      </button>
    </div>
  );
};

export default Cart;
