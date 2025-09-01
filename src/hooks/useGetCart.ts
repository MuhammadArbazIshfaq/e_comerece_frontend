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
  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<any>(null);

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
    setOrderSuccess(null);
    setPlacingOrder(true);
    try {
      const result = await placeOrder({
        variables: {
          input: {},
        },
      });

      // Handle the response safely
      const data = result.data as any;
      const checkoutResult = data?.checkout;

      if (checkoutResult?.errors?.length) {
        setCheckoutError(checkoutResult.errors.join(", "));
      } else if (checkoutResult?.order) {
        console.log("Order placed successfully:", checkoutResult.order);
        setOrderSuccess(checkoutResult.order);
        await refetch();
        // Optionally: redirect to order history or show success
        return checkoutResult.order;
      }
    } catch (err: any) {
      console.error("Checkout error:", err);
      setCheckoutError(err.message || "Checkout failed");
    } finally {
      setPlacingOrder(false);
    }
  }, [placeOrder, refetch]);

  console.log({ data, loading, error }, "cart debug info");

  return {
    cart: data?.myCart,
    loading,
    error: error?.message || checkoutError,
    checkout,
    placingOrder,
    orderSuccess,
  };
};
