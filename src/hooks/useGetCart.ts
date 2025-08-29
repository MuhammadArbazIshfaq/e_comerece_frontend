import { useState, useCallback, useEffect } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import { useSelector } from "react-redux";
import { GET_CART, PLACE_ORDER } from "../apis/cart";
import type { RootState } from "../store/store";

type GetCartData = {
  myCart: any; // Replace 'any' with your actual cart type if available
};

export const useGetCart = () => {
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );
  const { data, loading, error, refetch } = useQuery<GetCartData>(GET_CART, {
    fetchPolicy: "cache-and-network",
    errorPolicy: "all",
    skip: !isAuthenticated, // Only run query if authenticated
  });
  const [placeOrder] = useMutation(PLACE_ORDER);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  useEffect(() => {
    if (data) {
      console.log("Query completed with data:", data);
    }
    if (error) {
      console.log("Query error:", error);
    }
  }, [data, error]);

  const checkout = useCallback(async () => {
    setCheckoutError(null);
    try {
      await placeOrder();
      await refetch();
      // Optionally: redirect to order history or show success
    } catch (err: any) {
      setCheckoutError(err.message || "Checkout failed");
    }
  }, [placeOrder, refetch]);

  console.log({ data, loading, error }, "cart debug info");

  return {
    cart: data?.myCart,
    loading,
    error: error?.message || checkoutError,
    checkout,
  };
};
