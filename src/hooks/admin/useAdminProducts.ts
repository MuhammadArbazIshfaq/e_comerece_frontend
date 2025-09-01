import { useState, useCallback } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import {
  GET_PRODUCTS,
  GET_CATEGORIES,
  CREATE_PRODUCT,
  UPDATE_PRODUCT,
  DELETE_PRODUCT,
  UPLOAD_PRODUCT_IMAGES,
} from "../../apis/admin/products";
import { executeMultipartGraphQL } from "../../utils/graphqlMultipartUpload";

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
  const [uploadProductImagesMutation] = useMutation(UPLOAD_PRODUCT_IMAGES);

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

        // Step 2: Upload images if any using custom multipart GraphQL
        if (images && images.length > 0 && createdProduct?.id) {
          try {
            console.log("Uploading images for product:", createdProduct.id);
            console.log("Images to upload:", images);

            const uploadResult = await executeMultipartGraphQL(
              "http://localhost:3000/graphql",
              {
                query: `
                  mutation ($productId: ID!, $images: [Upload!]!) { 
                    uploadProductImages(input: { productId: $productId, images: $images }) { 
                      product { 
                        id 
                        name 
                        imageUrls 
                      } 
                      errors 
                    }
                  }
                `,
                variables: {
                  productId: createdProduct.id,
                  images: images,
                },
              }
            );

            console.log("Image upload result:", uploadResult);

            if (uploadResult.errors) {
              console.error("GraphQL errors:", uploadResult.errors);
              // Log detailed error information
              uploadResult.errors.forEach((error: any, index: number) => {
                console.error(`Error ${index}:`, error.message);
                if (error.locations) {
                  console.error(`  Locations:`, error.locations);
                }
                if (error.extensions) {
                  console.error(`  Extensions:`, error.extensions);
                }
              });
            }

            const uploadResponse = uploadResult.data?.uploadProductImages;
            console.log("Upload response:", uploadResponse);

            if (uploadResponse?.errors?.length) {
              console.warn(
                "Image upload failed:",
                uploadResponse.errors.join(", ")
              );
            } else if (uploadResponse?.product) {
              console.log(
                "Images uploaded successfully:",
                uploadResponse.product.imageUrls
              );
              console.log("Full product with images:", uploadResponse.product);

              // Also check what type imageUrls is
              console.log(
                "imageUrls type:",
                typeof uploadResponse.product.imageUrls
              );
              console.log(
                "imageUrls is array:",
                Array.isArray(uploadResponse.product.imageUrls)
              );

              // Force a refetch to get updated product list with images
              console.log("Refetching products to get updated data...");
              await refetch();
            } else {
              console.warn("No product data in upload response");
            }
          } catch (uploadError) {
            console.error("Image upload failed:", uploadError);
            // Don't throw error as product was created successfully
          }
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
    [createProductMutation, uploadProductImagesMutation, refetch]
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

        // Step 2: Upload new images if any using custom multipart GraphQL
        if (images && images.length > 0 && updatedProduct?.id) {
          try {
            console.log(
              "Uploading images for updated product:",
              updatedProduct.id
            );
            console.log("Images to upload:", images);

            const uploadResult = await executeMultipartGraphQL(
              "http://localhost:3000/graphql",
              {
                query: `
                  mutation ($productId: ID!, $images: [Upload!]!) { 
                    uploadProductImages(input: { productId: $productId, images: $images }) { 
                      product { 
                        id 
                        name 
                        imageUrls 
                      } 
                      errors 
                    }
                  }
                `,
                variables: {
                  productId: updatedProduct.id,
                  images: images,
                },
              }
            );

            console.log("Image upload result for update:", uploadResult);

            if (uploadResult.errors) {
              console.error("GraphQL errors:", uploadResult.errors);
              // Log detailed error information
              uploadResult.errors.forEach((error: any, index: number) => {
                console.error(`Error ${index}:`, error.message);
                if (error.locations) {
                  console.error(`  Locations:`, error.locations);
                }
                if (error.extensions) {
                  console.error(`  Extensions:`, error.extensions);
                }
              });
            }

            const uploadResponse = uploadResult.data?.uploadProductImages;
            console.log("Upload response for update:", uploadResponse);

            if (uploadResponse?.errors?.length) {
              console.warn(
                "Image upload failed during update:",
                uploadResponse.errors.join(", ")
              );
            } else if (uploadResponse?.product) {
              console.log(
                "Images uploaded successfully during update:",
                uploadResponse.product.imageUrls
              );
            } else {
              console.warn("No product data in upload response during update");
            }
          } catch (uploadError) {
            console.error("Image upload failed during update:", uploadError);
            // Don't throw error as product was updated successfully
          }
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
    [updateProductMutation, refetch]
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
  };
};
