import { useState, useCallback } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import {
  GET_ADMIN_ORDERS,
  UPDATE_ORDER_STATUS,
  GET_ORDER_STATS,
} from "../../apis/admin/orders";

type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

type AdminOrdersData = {
  adminOrders: any[]; // Replace 'any' with your actual Order type if available
};

export const useAdminOrders = () => {
  const {
    data: ordersData,
    loading: ordersLoading,
    error: ordersError,
    refetch,
  } = useQuery<AdminOrdersData>(GET_ADMIN_ORDERS);

  type OrderStatsData = {
    orderStats?: any; // Replace 'any' with your actual OrderStats type if available
  };

  // Make stats query optional - comment out if not implemented on backend
  const {
    data: statsData,
    loading: statsLoading,
    error: statsError,
  } = useQuery<OrderStatsData>(GET_ORDER_STATS, {
    errorPolicy: "ignore", // Ignore errors if this query is not implemented
  });

  const [updateOrderStatusMutation] = useMutation(UPDATE_ORDER_STATUS);

  const [isUpdating, setIsUpdating] = useState<string | null>(null);

  const updateOrderStatus = useCallback(
    async (orderId: string, status: OrderStatus) => {
      setIsUpdating(orderId);
      try {
        const result = await updateOrderStatusMutation({
          variables: {
            input: { orderId, status },
          },
        });

        const response = result.data as any;
        const updateResult = response?.updateOrderStatus;

        if (updateResult?.errors?.length) {
          throw new Error(updateResult.errors.join(", "));
        }

        await refetch();
        return updateResult.order;
      } catch (error: any) {
        console.error("Failed to update order status:", error);
        throw error;
      } finally {
        setIsUpdating(null);
      }
    },
    [updateOrderStatusMutation, refetch]
  );

  return {
    orders: ordersData?.adminOrders || [],
    orderStats: statsData?.orderStats,
    loading: ordersLoading || statsLoading,
    error: ordersError?.message || statsError?.message,
    refetch,
    updateOrderStatus,
    isUpdating,
  };
};
