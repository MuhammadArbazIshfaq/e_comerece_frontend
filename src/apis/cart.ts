import { gql } from "@apollo/client";

export const GET_CART = gql`
  query GetCart {
    myCart {
      id
      items {
        id
        quantity
        product {
          id
          name
          price
          imageUrls
        }
      }
    }
  }
`;

export const PLACE_ORDER = gql`
  mutation Checkout($input: CheckoutInput!) {
    checkout(input: $input) {
      order {
        id
        total
        status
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
      errors
    }
  }
`;

export const UPDATE_CART_ITEM = gql`
  mutation UpdateCartItem($input: UpdateCartItemInput!) {
    updateCartItem(input: $input) {
      cart {
        id
        cartItems {
          id
          product {
            id
            name
            price
          }
          quantity
        }
      }
      errors
    }
  }
`;

export const REMOVE_FROM_CART = gql`
  mutation RemoveFromCart($input: RemoveFromCartInput!) {
    removeFromCart(input: $input) {
      cart {
        id
        totalPrice
        cartItems {
          id
          quantity
          product {
            id
            name
            price
          }
        }
      }
      errors
    }
  }
`;
