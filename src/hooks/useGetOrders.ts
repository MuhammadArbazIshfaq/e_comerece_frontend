import { useQuery } from "@apollo/client/react";
import { useSelector } from "react-redux";
import { GET_ORDERS } from "../apis/orders";
import type { RootState } from "../store/store";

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
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );

  const { data, loading, error, refetch } = useQuery<GetOrdersData>(
    GET_ORDERS,
    {
      skip: !isAuthenticated,
      fetchPolicy: "cache-and-network",
    }
  );

  return {
    orders: data?.myOrders || [],
    loading,
    error: error?.message,
    refetch,
  };
};
