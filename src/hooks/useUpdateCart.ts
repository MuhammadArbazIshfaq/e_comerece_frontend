import { useState, useCallback } from "react";
import { useMutation } from "@apollo/client/react";
import { UPDATE_CART_ITEM, REMOVE_FROM_CART } from "../apis/cart";

export const useUpdateCart = () => {
  const [updating, setUpdating] = useState<string | null>(null);
  const [updateCartItem] = useMutation(UPDATE_CART_ITEM);
  const [removeFromCart] = useMutation(REMOVE_FROM_CART);

  const updateQuantity = useCallback(
    async (productId: string, newQuantity: number) => {
      if (newQuantity < 1) return;

      setUpdating(productId);
      try {
        await updateCartItem({
          variables: {
            input: {
              productId: productId,
              quantity: newQuantity,
            },
          },
        });
      } catch (error) {
        console.error("Failed to update cart item:", error);
      } finally {
        setUpdating(null);
      }
    },
    [updateCartItem]
  );

  const removeItem = useCallback(
    async (productId: string) => {
      setUpdating(productId);
      try {
        await removeFromCart({
          variables: {
            input: {
              productId: productId,
            },
          },
        });
      } catch (error) {
        console.error("Failed to remove cart item:", error);
      } finally {
        setUpdating(null);
      }
    },
    [removeFromCart]
  );

  return {
    updateQuantity,
    removeItem,
    updating,
  };
};
