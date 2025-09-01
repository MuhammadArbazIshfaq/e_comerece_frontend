import { gql } from "@apollo/client";

export const LOGOUT_MUTATION = gql`
  mutation LogoutUser {
    logoutUser(input: {}) {
      success
    }
  }
`;

export const LOGIN_MUTATION = gql`
  mutation LoginUser($email: String!, $password: String!) {
    loginUser(input: { email: $email, password: $password }) {
      user {
        id
        name
        email
        role
      }
      errors
    }
  }
`;

export const SIGNUP_MUTATION = gql`
  mutation SignupUser($input: SignupInput!) {
    signupUser(input: $input) {
      user {
        id
        name
        email
        role
      }
      token
      errors
    }
  }
`;
