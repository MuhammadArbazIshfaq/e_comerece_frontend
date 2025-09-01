import { gql } from "@apollo/client";

// Get all orders for admin
export const GET_ADMIN_ORDERS = gql`
  query {
    adminOrders {
      id
      status
      total
      user {
        id
        name
        email
      }
      orderItems {
        id
        product {
          name
          price
        }
        quantity
        price
      }
    }
  }
`;

// Update order status
export const UPDATE_ORDER_STATUS = gql`
  mutation UpdateOrderStatus($input: UpdateOrderStatusInput!) {
    updateOrderStatus(input: $input) {
      order {
        id
        status
        total
      }
      errors
    }
  }
`;

// Get order statistics (optional - remove if not implemented on backend)
export const GET_ORDER_STATS = gql`
  query GetOrderStats {
    orderStats {
      totalOrders
      totalRevenue
      pendingOrders
      completedOrders
      cancelledOrders
    }
  }
`;

// Get order history (alternative query)
export const GET_ORDER_HISTORY = gql`
  query {
    orderHistory {
      id
      status
      total
      createdAt
      orderItems {
        product {
          id
          name
          price
        }
        quantity
        price
      }
    }
  }
`;
