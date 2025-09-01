import { ApolloClient, InMemoryCache, createHttpLink } from "@apollo/client";

// Create HTTP link for GraphQL requests
const httpLink = createHttpLink({
  uri: "http://localhost:3000/graphql", // Rails backend
  credentials: "include", // 🔑 send cookies with requests
});

export const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});
