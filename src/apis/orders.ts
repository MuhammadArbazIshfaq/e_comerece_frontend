import { gql } from "@apollo/client";

export const GET_ORDERS = gql`
  query GetOrders {
    orderHistory {
      id
      status
      total
      createdAt
      orderItems {
        id
        quantity
        product {
          id
          name
          price
        }
      }
    }
  }
`;
