import { useQuery } from "@apollo/client/react";
import { GET_ORDERS } from "../apis/orders";

type Order = {
  id: string;
  status: string;
  total: number;
  createdAt: string;
  items: Array<{
    id: string;
    quantity: number;
    product: {
      id: string;
      name: string;
      price: number;
    };
  }>;
};

type GetOrdersData = {
  myOrders: Order[];
};

export const useGetOrders = () => {
  const { data, loading, error, refetch } = useQuery<GetOrdersData>(
    GET_ORDERS,
    {
      fetchPolicy: "cache-and-network",
      errorPolicy: "all",
    }
  );

  // Better error handling
  const errorMessage = error?.message;
  const isAuthError =
    errorMessage?.includes("not authenticated") ||
    errorMessage?.includes("unauthorized") ||
    (error as any)?.graphQLErrors?.some(
      (err: any) => err.extensions?.code === "UNAUTHENTICATED"
    );

  return {
    orders: data?.myOrders || [],
    loading,
    error: isAuthError ? "Please log in to view your orders" : errorMessage,
    refetch,
  };
};
