import React, { useState } from "react";
import { useAdminProducts } from "../../hooks/admin/useAdminProducts";
import { useAdminOrders } from "../../hooks/admin/useAdminOrders";
import { useAdminCategories } from "../../hooks/admin/useAdminCategories";
import ImageUpload from "../common/ImageUpload";
import styles from "./AdminDashboard.module.scss";

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    "overview" | "products" | "categories" | "orders"
  >("overview");
  const { orderStats } = useAdminOrders();
  const { products } = useAdminProducts();
  const { categories } = useAdminCategories();

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Admin Dashboard</h1>
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${
              activeTab === "overview" ? styles.active : ""
            }`}
            onClick={() => setActiveTab("overview")}
          >
            Overview
          </button>
          <button
            className={`${styles.tab} ${
              activeTab === "products" ? styles.active : ""
            }`}
            onClick={() => setActiveTab("products")}
          >
            Products
          </button>
          <button
            className={`${styles.tab} ${
              activeTab === "categories" ? styles.active : ""
            }`}
            onClick={() => setActiveTab("categories")}
          >
            Categories
          </button>
          <button
            className={`${styles.tab} ${
              activeTab === "orders" ? styles.active : ""
            }`}
            onClick={() => setActiveTab("orders")}
          >
            Orders
          </button>
        </div>
      </div>

      <div className={styles.content}>
        {activeTab === "overview" && (
          <div className={styles.overview}>
            <h2>Dashboard Overview</h2>

            {/* Orders Statistics */}
            <div className={styles.sectionTitle}>
              <h3>Orders & Revenue</h3>
            </div>
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <h3>Total Orders</h3>
                <p className={styles.statNumber}>
                  {orderStats?.totalOrders || 0}
                </p>
                <span className={styles.statLabel}>All time</span>
              </div>
              <div className={styles.statCard}>
                <h3>Total Revenue</h3>
                <p className={styles.statNumber}>
                  ${orderStats?.totalRevenue?.toLocaleString() || 0}
                </p>
                <span className={styles.statLabel}>All time</span>
              </div>
              <div className={styles.statCard}>
                <h3>Pending Orders</h3>
                <p className={styles.statNumber}>
                  {orderStats?.pendingOrders || 0}
                </p>
                <span className={styles.statLabel}>Awaiting processing</span>
              </div>
              <div className={styles.statCard}>
                <h3>Completed Orders</h3>
                <p className={styles.statNumber}>
                  {orderStats?.completedOrders || 0}
                </p>
                <span className={styles.statLabel}>Successfully delivered</span>
              </div>
              <div className={styles.statCard}>
                <h3>Cancelled Orders</h3>
                <p className={styles.statNumber}>
                  {orderStats?.cancelledOrders || 0}
                </p>
                <span className={styles.statLabel}>Cancelled by users</span>
              </div>
            </div>

            {/* Products & Categories Statistics */}
            <div className={styles.sectionTitle}>
              <h3>Inventory & Catalog</h3>
            </div>
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <h3>Total Products</h3>
                <p className={styles.statNumber}>{products?.length || 0}</p>
                <span className={styles.statLabel}>Active products</span>
              </div>
              <div className={styles.statCard}>
                <h3>Total Categories</h3>
                <p className={styles.statNumber}>{categories?.length || 0}</p>
                <span className={styles.statLabel}>Product categories</span>
              </div>
              <div className={styles.statCard}>
                <h3>Low Stock Items</h3>
                <p className={styles.statNumber}>
                  {products?.filter((product: any) => product.stock < 10)
                    .length || 0}
                </p>
                <span className={styles.statLabel}>Less than 10 units</span>
              </div>
              <div className={styles.statCard}>
                <h3>Out of Stock</h3>
                <p className={styles.statNumber}>
                  {products?.filter((product: any) => product.stock === 0)
                    .length || 0}
                </p>
                <span className={styles.statLabel}>Needs restocking</span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className={styles.sectionTitle}>
              <h3>Quick Actions</h3>
            </div>
            <div className={styles.quickActions}>
              <button
                className={styles.actionBtn}
                onClick={() => setActiveTab("products")}
              >
                Manage Products
              </button>
              <button
                className={styles.actionBtn}
                onClick={() => setActiveTab("orders")}
              >
                View Orders
              </button>
              <button
                className={styles.actionBtn}
                onClick={() => setActiveTab("categories")}
              >
                Manage Categories
              </button>
            </div>
          </div>
        )}

        {activeTab === "products" && <ProductsManagement />}
        {activeTab === "categories" && <CategoriesManagement />}
        {activeTab === "orders" && <OrdersManagement />}
      </div>
    </div>
  );
};

// Products Management Component
const ProductsManagement: React.FC = () => {
  const {
    products,
    categories,
    loading,
    error,
    createProduct,
    updateProduct,
    deleteProduct,
    isCreating,
    isUpdating,
    isDeleting,
  } = useAdminProducts();

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    categoryIds: [] as number[],
  });

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      price: "",
      stock: "",
      categoryIds: [] as number[],
    });
    setSelectedImages([]);
    setExistingImages([]);
    setShowCreateForm(false);
    setEditingProduct(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const productData: any = {
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        categoryIds: formData.categoryIds,
        images: selectedImages.length > 0 ? selectedImages : undefined, // Include new selected images
      };

      if (editingProduct) {
        await updateProduct(editingProduct.id, productData);
      } else {
        await createProduct(productData);
      }
      resetForm();
    } catch (error) {
      console.error("Failed to save product:", error);
    }
  };

  const handleEdit = (product: any) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      stock: product.stock.toString(),
      categoryIds: product.categories?.map((cat: any) => cat.id) || [],
    });
    setSelectedImages([]); // Reset new selected images when editing
    // Set existing images from the product
    setExistingImages(
      Array.isArray(product.imageUrls) ? product.imageUrls : []
    );
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await deleteProduct(id);
        // Show success message (optional)
        console.log("Product deleted successfully");
      } catch (error: any) {
        console.error("Failed to delete product:", error);
        // Show user-friendly error message
        const errorMessage =
          error.message || "Failed to delete product. Please try again.";
        alert(`Error: ${errorMessage}`);
      }
    }
  };

  if (loading) return <div className={styles.loading}>Loading products...</div>;
  if (error) return <div className={styles.error}>{error}</div>;

  return (
    <div className={styles.productsManagement}>
      <div className={styles.sectionHeader}>
        <h2>Products Management</h2>
        <button
          className={styles.createBtn}
          onClick={() => setShowCreateForm(true)}
          disabled={isCreating}
        >
          {isCreating ? "Creating..." : "Add New Product"}
        </button>
      </div>

      {(showCreateForm || editingProduct) && (
        <div className={styles.formModal}>
          <div className={styles.formContainer}>
            <h3>{editingProduct ? "Edit Product" : "Create New Product"}</h3>
            <form onSubmit={handleSubmit} className={styles.productForm}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Name:</label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="description">Description:</label>
                <textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="price">Price:</label>
                <input
                  id="price"
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="stock">Stock:</label>
                <input
                  id="stock"
                  type="number"
                  value={formData.stock}
                  onChange={(e) =>
                    setFormData({ ...formData, stock: e.target.value })
                  }
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label>Product Images:</label>

                {/* Show existing images when editing */}
                {editingProduct && existingImages.length > 0 && (
                  <div className={styles.existingImages}>
                    <h4>Current Images:</h4>
                    <p className={styles.imageNote}>
                      Note: To remove existing images, you'll need to delete and
                      recreate the product. New images will be added to existing
                      ones.
                    </p>
                    <div className={styles.imageGrid}>
                      {existingImages.map((imageUrl, index) => (
                        <div key={index} className={styles.existingImageItem}>
                          <img
                            src={imageUrl}
                            alt={`Product ${index + 1}`}
                            className={styles.existingImage}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Image upload component for new images */}
                <div className={styles.newImagesSection}>
                  <h4>
                    {editingProduct ? "Add New Images:" : "Product Images:"}
                  </h4>
                  <ImageUpload
                    onImageUpload={(imageUrl) => {
                      // This is just for preview, actual files are handled separately
                      console.log("Preview URL:", imageUrl);
                    }}
                    onFileSelect={(file) => {
                      if (file) {
                        // Check if file is already selected to avoid duplicates
                        setSelectedImages((prev) => {
                          const exists = prev.some(
                            (existing) =>
                              existing.name === file.name &&
                              existing.size === file.size
                          );
                          return exists ? prev : [...prev, file];
                        });
                      }
                    }}
                    disabled={isCreating || !!isUpdating}
                  />
                  {selectedImages.length > 0 && (
                    <div className={styles.selectedFiles}>
                      <p>Selected new files: {selectedImages.length}</p>
                      <ul>
                        {selectedImages.map((file, index) => (
                          <li key={index}>
                            {file.name}
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedImages((prev) =>
                                  prev.filter((_, i) => i !== index)
                                );
                              }}
                              className={styles.removeFileBtn}
                            >
                              Remove
                            </button>
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={() => setSelectedImages([])}
                        className={styles.clearAllBtn}
                      >
                        Clear All New Images
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="categories">Categories:</label>
                <div className={styles.categorySelection}>
                  {categories.map((category: any) => (
                    <label key={category.id} className={styles.checkboxLabel}>
                      <input
                        type="checkbox"
                        checked={formData.categoryIds.includes(category.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFormData({
                              ...formData,
                              categoryIds: [
                                ...formData.categoryIds,
                                category.id,
                              ],
                            });
                          } else {
                            setFormData({
                              ...formData,
                              categoryIds: formData.categoryIds.filter(
                                (id) => id !== category.id
                              ),
                            });
                          }
                        }}
                      />
                      <span>{category.name}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className={styles.formActions}>
                <button type="submit" disabled={isCreating || !!isUpdating}>
                  {isCreating || isUpdating ? "Saving..." : "Save Product"}
                </button>
                <button type="button" onClick={resetForm}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className={styles.productsTable}>
        <table>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Description</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Categories</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product: any) => (
              <tr key={product.id}>
                <td className={styles.imageCell}>
                  {product.imageUrls ? (
                    <img
                      src={product.imageUrls}
                      alt={product.name}
                      className={styles.productImage}
                    />
                  ) : (
                    <div className={styles.noImage}>No Image</div>
                  )}
                </td>
                <td>{product.name}</td>
                <td className={styles.description}>{product.description}</td>
                <td>${product.price}</td>
                <td>{product.stock}</td>
                <td className={styles.categories}>
                  {product.categories?.map((cat: any) => (
                    <span key={cat.id} className={styles.categoryTag}>
                      {cat.name}
                    </span>
                  )) || "No categories"}
                </td>
                <td className={styles.actions}>
                  <button
                    onClick={() => handleEdit(product)}
                    disabled={isUpdating === product.id}
                    className={styles.editBtn}
                  >
                    {isUpdating === product.id ? "Updating..." : "Edit"}
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    disabled={isDeleting === product.id}
                    className={styles.deleteBtn}
                  >
                    {isDeleting === product.id ? "Deleting..." : "Delete"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Categories Management Component
const CategoriesManagement: React.FC = () => {
  const {
    categories,
    loading,
    error,
    createCategory,
    updateCategory,
    deleteCategory,
    isCreating,
    isUpdating,
    isDeleting,
  } = useAdminCategories();

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: "",
  });

  const resetForm = () => {
    setFormData({ name: "" });
    setShowCreateForm(false);
    setEditingCategory(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingCategory) {
        await updateCategory(editingCategory.id, formData);
      } else {
        await createCategory(formData);
      }
      resetForm();
    } catch (error) {
      console.error("Failed to save category:", error);
    }
  };

  const handleEdit = (category: any) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
    });
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        await deleteCategory(id);
      } catch (error) {
        console.error("Failed to delete category:", error);
      }
    }
  };

  if (loading)
    return <div className={styles.loading}>Loading categories...</div>;
  if (error) return <div className={styles.error}>{error}</div>;

  return (
    <div className={styles.categoriesManagement}>
      <div className={styles.sectionHeader}>
        <h2>Categories Management</h2>
        <button
          className={styles.createBtn}
          onClick={() => setShowCreateForm(true)}
          disabled={isCreating}
        >
          {isCreating ? "Creating..." : "Add New Category"}
        </button>
      </div>

      {(showCreateForm || editingCategory) && (
        <div className={styles.formModal}>
          <div className={styles.formContainer}>
            <h3>{editingCategory ? "Edit Category" : "Create New Category"}</h3>
            <form onSubmit={handleSubmit} className={styles.categoryForm}>
              <div className={styles.formGroup}>
                <label htmlFor="categoryName">Category Name:</label>
                <input
                  id="categoryName"
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  placeholder="Enter category name"
                />
              </div>
              <div className={styles.formActions}>
                <button type="submit" disabled={isCreating || !!isUpdating}>
                  {isCreating || isUpdating ? "Saving..." : "Save Category"}
                </button>
                <button type="button" onClick={resetForm}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className={styles.categoriesTable}>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category: any) => (
              <tr key={category.id}>
                <td>#{category.id}</td>
                <td>{category.name}</td>
                <td className={styles.actions}>
                  <button
                    onClick={() => handleEdit(category)}
                    disabled={isUpdating === category.id}
                    className={styles.editBtn}
                  >
                    {isUpdating === category.id ? "Updating..." : "Edit"}
                  </button>
                  <button
                    onClick={() => handleDelete(category.id)}
                    disabled={isDeleting === category.id}
                    className={styles.deleteBtn}
                  >
                    {isDeleting === category.id ? "Deleting..." : "Delete"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Orders Management Component
const OrdersManagement: React.FC = () => {
  const { orders, loading, error, updateOrderStatus, isUpdating } =
    useAdminOrders();

  const handleStatusChange = async (orderId: string, status: string) => {
    try {
      await updateOrderStatus(orderId, status as any);
    } catch (error) {
      console.error("Failed to update order status:", error);
    }
  };

  if (loading) return <div className={styles.loading}>Loading orders...</div>;
  if (error) return <div className={styles.error}>{error}</div>;

  return (
    <div className={styles.ordersManagement}>
      <h2>Orders Management</h2>
      <div className={styles.ordersTable}>
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order: any) => (
              <tr key={order.id}>
                <td>#{order.id}</td>
                <td>{order.user?.name || "Unknown"}</td>
                <td>${order.total}</td>
                <td>
                  <span className={`${styles.status} ${styles[order.status]}`}>
                    {order.status}
                  </span>
                </td>
                <td className={styles.actions}>
                  <select
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(order.id, e.target.value)
                    }
                    disabled={isUpdating === order.id}
                    className={styles.statusSelect}
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
