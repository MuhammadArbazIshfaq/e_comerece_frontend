import React from "react";
import { useGetCart } from "../../hooks/useGetCart";
import { useUpdateCart } from "../../hooks/useUpdateCart";
import styles from "./Cart.module.scss";

const Cart: React.FC = () => {
  const { cart, loading, error, checkout, placingOrder, orderSuccess } =
    useGetCart();
  const { updateQuantity, removeItem, updating } = useUpdateCart();

  if (loading) return <div className={styles.loading}>Loading cart...</div>;
  if (
    error &&
    error.includes("Cannot return null for non-nullable field Cart")
  ) {
    return "Your cart seems to be empty or invalid. Please add items before checkout.";
  }

  // Show success message when order is placed
  if (orderSuccess) {
    return (
      <div className={styles.container}>
        <div className={styles.success}>
          <h2>🎉 Order Placed Successfully!</h2>
          <p>Order ID: {orderSuccess.id}</p>
          <p>Total: ${orderSuccess.total}</p>
          <p>Status: {orderSuccess.status}</p>
          <button
            className={styles.checkoutBtn}
            onClick={() => window.location.reload()}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className={styles.emptyCart}>
        <h2>Your cart is empty</h2>
        <p>Add some products to get started!</p>
      </div>
    );
  }

  const total = cart.items.reduce(
    (sum: number, item: any) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Shopping Cart</h1>
      <div className={styles.cartContent}>
        <div className={styles.cartItems}>
          {cart.items.map((item: any) => (
            <div key={item.id} className={styles.cartItem}>
              <div className={styles.itemImage}>
                <img
                  src={item.product.image || "/placeholder.jpg"}
                  alt={item.product.name}
                />
              </div>
              <div className={styles.itemDetails}>
                <h3 className={styles.itemName}>{item.product.name}</h3>
                <p className={styles.itemPrice}>${item.product.price}</p>
              </div>
              <div className={styles.itemControls}>
                <div className={styles.quantityControls}>
                  <button
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity - 1)
                    }
                    disabled={
                      updating === item.product.id || item.quantity <= 1
                    }
                    className={styles.quantityBtn}
                  >
                    -
                  </button>
                  <span className={styles.quantity}>{item.quantity}</span>
                  <button
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity + 1)
                    }
                    disabled={updating === item.product.id}
                    className={styles.quantityBtn}
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => removeItem(item.product.id)}
                  disabled={updating === item.product.id}
                  className={styles.removeBtn}
                >
                  Remove
                </button>
              </div>
              <div className={styles.itemTotal}>
                ${(item.product.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.cartSummary}>
          <h3>Order Summary</h3>
          <div className={styles.summaryRow}>
            <span>Subtotal:</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div className={`${styles.summaryRow} ${styles.total}`}>
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button
            className={styles.checkoutBtn}
            onClick={checkout}
            disabled={updating !== null || placingOrder}
          >
            {placingOrder ? "Placing Order..." : "Proceed to Checkout"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
