import React from "react";
import { useGetOrders } from "../../hooks/useGetOrders";
import styles from "./Orders.module.scss";

const Orders: React.FC = () => {
  const { orders, loading, error } = useGetOrders();

  if (loading) return <div className={styles.loading}>Loading orders...</div>;
  if (error) return <div className={styles.error}>{error}</div>;
  if (!orders || orders.length === 0) {
    return <div className={styles.empty}>No orders found.</div>;
  }

  const getStatusClass = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return styles.pending;
      case "confirmed":
        return styles.confirmed;
      case "shipped":
        return styles.shipped;
      case "delivered":
        return styles.delivered;
      case "canceled":
        return styles.canceled;
      default:
        return "";
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>My Orders</h1>
      <div className={styles.ordersList}>
        {orders.map((order: any) => (
          <div key={order.id} className={styles.orderCard}>
            <div className={styles.orderHeader}>
              <div className={styles.orderInfo}>
                <h3>Order #{order.id}</h3>
                <p className={styles.orderDate}>
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div
                className={`${styles.status} ${getStatusClass(order.status)}`}
              >
                {order.status}
              </div>
            </div>

            <div className={styles.orderItems}>
              {order.items.map((item: any) => (
                <div key={item.id} className={styles.orderItem}>
                  <div className={styles.itemInfo}>
                    <span className={styles.itemName}>{item.product.name}</span>
                    <span className={styles.itemQuantity}>
                      Qty: {item.quantity}
                    </span>
                  </div>
                  <div className={styles.itemPrice}>
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.orderTotal}>
              <strong>Total: ${order.total}</strong>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
