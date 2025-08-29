import { gql } from "@apollo/client";

export const SIGNUP_MUTATION = gql`
  mutation signupUser($input: SignupUserInput!) {
    signupUser(input: $input) {
      user {
        id
        name
        email
      }
      token
      errors
    }
  }
`;
