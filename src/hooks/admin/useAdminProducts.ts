import { useState, useCallback } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import {
  GET_PRODUCTS,
  GET_CATEGORIES,
  CREATE_PRODUCT,
  UPDATE_PRODUCT,
  DELETE_PRODUCT,
} from "../../apis/admin/products";
import { useImageUpload } from "./useImageUpload";
import {
  showSuccessToast,
  showWarningToast,
} from "../../components/common/CustomToast";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrls?: string[]; // Backend uses imageUrls field - should be array
  createdAt?: string;
  updatedAt?: string;
}

interface Category {
  id: string;
  name: string;
}

interface ProductInput {
  name: string;
  description: string;
  price: number;
  stock: number;
  images?: File[]; // Array of files for upload
  categoryIds?: number[];
}

interface ProductsQueryResult {
  products: Product[];
}

interface CategoriesQueryResult {
  categories: Category[];
}

interface CreateProductResponse {
  createProduct: {
    product: Product;
    errors?: string[];
  };
}

interface UpdateProductResponse {
  updateProduct: {
    product: Product;
    errors?: string[];
  };
}

interface DeleteProductResponse {
  deleteProduct: {
    success: boolean;
    errors?: string[];
  };
}

export const useAdminProducts = () => {
  const { data, loading, error, refetch } =
    useQuery<ProductsQueryResult>(GET_PRODUCTS);
  const { data: categoriesData, loading: categoriesLoading } =
    useQuery<CategoriesQueryResult>(GET_CATEGORIES);
  const [createProductMutation] = useMutation(CREATE_PRODUCT);
  const [updateProductMutation] = useMutation(UPDATE_PRODUCT);
  const [deleteProductMutation] = useMutation(DELETE_PRODUCT);

  // Use the image upload hook
  const { uploadImages, isUploading } = useImageUpload();

  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  const createProduct = useCallback(
    async (productData: ProductInput) => {
      setIsCreating(true);
      try {
        // Step 1: Create product without images
        const { images, ...inputData } = productData;

        const result = await createProductMutation({
          variables: {
            input: inputData, // Send without images
          },
        });

        console.log("Product creation result:", result);
        const response = (result.data as CreateProductResponse)?.createProduct;
        if (response?.errors?.length) {
          throw new Error(response.errors.join(", "));
        }

        const createdProduct = response?.product;

        // Step 2: Upload images if any using the upload hook
        if (images && images.length > 0 && createdProduct?.id) {
          const uploadResult = await uploadImages(createdProduct.id, images);

          if (uploadResult.success) {
            showSuccessToast(
              `Product created successfully with ${images.length} image(s)!`
            );
          } else {
            showWarningToast(
              `Product created but image upload failed: ${
                uploadResult.errors?.join(", ") || "Unknown error"
              }`
            );
          }
        } else {
          showSuccessToast("Product created successfully!");
        }

        await refetch();
        return createdProduct;
      } catch (error: any) {
        console.error("Failed to create product:", error);
        throw error;
      } finally {
        setIsCreating(false);
      }
    },
    [createProductMutation, uploadImages, refetch]
  );

  const updateProduct = useCallback(
    async (id: string, productData: Partial<ProductInput>) => {
      setIsUpdating(id);
      try {
        // Step 1: Update product without images
        const { images, ...inputData } = productData;

        const result = await updateProductMutation({
          variables: {
            input: { id, ...inputData }, // Send without images
          },
        });

        const response = (result.data as UpdateProductResponse)?.updateProduct;
        if (response?.errors?.length) {
          throw new Error(response.errors.join(", "));
        }

        const updatedProduct = response?.product;

        // Step 2: Upload new images if any using the upload hook
        if (images && images.length > 0 && updatedProduct?.id) {
          const uploadResult = await uploadImages(updatedProduct.id, images);

          if (uploadResult.success) {
            showSuccessToast(
              `Product updated successfully with ${images.length} new image(s)!`
            );
          } else {
            showWarningToast(
              `Product updated but image upload failed: ${
                uploadResult.errors?.join(", ") || "Unknown error"
              }`
            );
          }
        } else {
          showSuccessToast("Product updated successfully!");
        }

        await refetch();
        return updatedProduct;
      } catch (error: any) {
        console.error("Failed to update product:", error);
        throw error;
      } finally {
        setIsUpdating(null);
      }
    },
    [updateProductMutation, uploadImages, refetch]
  );

  const deleteProduct = useCallback(
    async (id: string) => {
      setIsDeleting(id);
      try {
        const result = await deleteProductMutation({
          variables: {
            id: id,
          },
        });

        const response = (result.data as DeleteProductResponse)?.deleteProduct;
        if (response?.errors?.length) {
          throw new Error(response.errors.join(", "));
        }

        await refetch();
        return response?.success;
      } catch (error: any) {
        console.error("Failed to delete product:", error);

        // Handle foreign key constraint violations
        if (
          error.message?.includes("foreign key constraint") ||
          error.message?.includes("ForeignKeyViolation") ||
          error.message?.includes("still referenced")
        ) {
          throw new Error(
            "Cannot delete this product because it's associated with categories. Please remove the product from all categories first, or contact your administrator."
          );
        }

        // Handle other GraphQL errors
        if (error.graphQLErrors?.length) {
          const errorMessages = error.graphQLErrors.map(
            (err: any) => err.message
          );
          throw new Error(errorMessages.join(", "));
        }

        throw error;
      } finally {
        setIsDeleting(null);
      }
    },
    [deleteProductMutation, refetch]
  );

  return {
    products: data?.products || [],
    categories: categoriesData?.categories || [],
    loading: loading || categoriesLoading,
    error: error?.message,
    refetch,
    createProduct,
    updateProduct,
    deleteProduct,
    isCreating,
    isUpdating,
    isDeleting,
    isUploading, // Include image upload state
  };
};
