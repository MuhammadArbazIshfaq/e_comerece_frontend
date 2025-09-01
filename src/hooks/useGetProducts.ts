import { useState, useCallback } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import { useSelector } from "react-redux";
import { GET_PRODUCTS, ADD_TO_CART } from "../apis/products";
import type { RootState } from "../store/store";
import {
  showSuccessToast,
  showErrorToast,
} from "../components/common/CustomToast";

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  image?: string;
};

type GetProductsData = {
  products: Product[];
};

export const useGetProducts = () => {
  const { data, loading, error, refetch } =
    useQuery<GetProductsData>(GET_PRODUCTS);
  const [addToCartMutation] = useMutation(ADD_TO_CART);
  const [addingToCart, setAddingToCart] = useState<string | null>(null);

  // Get authentication status from Redux store
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  const addToCart = useCallback(
    async (productId: string) => {
      console.log(
        "addToCart called with productId:",
        productId,
        typeof productId
      );

      if (!productId) {
        console.error("Product ID is required");
        showErrorToast("Product ID is required");
        return;
      }

      // Check if user is authenticated
      if (!isAuthenticated) {
        showErrorToast("Please login to add items to your cart");
        return;
      }

      setAddingToCart(productId);
      try {
        const variables = {
          input: {
            productId: productId,
            quantity: 1,
          },
        };
        console.log("Mutation variables:", JSON.stringify(variables, null, 2));

        await addToCartMutation({
          variables,
        });
        console.log("Product added to cart successfully");
        showSuccessToast("Product added to cart successfully!");
      } catch (err: any) {
        console.error("Failed to add to cart:", err);

        // Show user-friendly error message
        const errorMessage = err.message || "Failed to add product to cart";
        showErrorToast(errorMessage);
      } finally {
        setAddingToCart(null);
      }
    },
    [addToCartMutation, isAuthenticated]
  );

  return {
    products: data?.products || [],
    loading,
    error: error?.message,
    addToCart,
    addingToCart,
    refetch,
  };
};
