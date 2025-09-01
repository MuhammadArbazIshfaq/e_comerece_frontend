import React from "react";
import { useGetProducts } from "../../hooks/useGetProducts";
import styles from "./Products.module.scss";

const Products: React.FC = () => {
  const { products, loading, error, addToCart, addingToCart } =
    useGetProducts();

  if (loading) return <div className={styles.loading}>Loading products...</div>;
  if (error) return <div className={styles.error}>{error}</div>;
  if (!products || products.length === 0) {
    return <div className={styles.empty}>No products available.</div>;
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Our Products</h1>
      <div className={styles.productsGrid}>
        {products.map((product: any) => (
          <div key={product.id} className={styles.productCard}>
            <div className={styles.productImage}>
              <img
                src={product.imageUrls || "/placeholder.jpg"}
                alt={product.name}
              />
            </div>
            <div className={styles.productInfo}>
              <h3 className={styles.productName}>{product.name}</h3>
              <p className={styles.productDescription}>{product.description}</p>
              <div className={styles.productPrice}>${product.price}</div>
              <div className={styles.productStock}>
                Stock: {product.stock} items
              </div>
              <button
                className={styles.addToCartBtn}
                onClick={() => addToCart(product.id)}
                disabled={product.stock === 0 || addingToCart === product.id}
              >
                {addingToCart === product.id
                  ? "Adding..."
                  : product.stock === 0
                  ? "Out of Stock"
                  : "Add to Cart"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
