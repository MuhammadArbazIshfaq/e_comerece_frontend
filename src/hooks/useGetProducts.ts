import { useState, useCallback } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import { GET_PRODUCTS, ADD_TO_CART } from "../apis/products";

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

  const addToCart = useCallback(
    async (productId: string) => {
      console.log(
        "addToCart called with productId:",
        productId,
        typeof productId
      );

      if (!productId) {
        console.error("Product ID is required");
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
      } catch (err: any) {
        console.error("Failed to add to cart:", err);
        // Optionally show error message
      } finally {
        setAddingToCart(null);
      }
    },
    [addToCartMutation]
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
