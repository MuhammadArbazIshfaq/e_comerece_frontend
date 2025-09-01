import { useEffect } from "react";
import { useQuery } from "@apollo/client/react";
import { useDispatch } from "react-redux";
import { setUser, logout, setLoading } from "../store/authSlice";
import { ME_QUERY } from "../apis/me";

type MeData = {
  me?: {
    id: string;
    name: string;
    email: string;
    role?: string;
  };
};

export const useAuthInit = () => {
  const dispatch = useDispatch();
  const { data, error, loading } = useQuery<MeData>(ME_QUERY, {
    fetchPolicy: "cache-and-network",
    errorPolicy: "all", // Continue even if there are errors
    // Always run the query - HTTP-only cookies will be sent automatically
  });

  useEffect(() => {
    if (loading) {
      dispatch(setLoading(true));
      return;
    }

    if (data?.me) {
      const { id, name, email, role } = data.me;
      dispatch(setUser({ id, name, email, role }));
    } else if (error) {
      // Only logout if there's a network error or auth error
      console.log("Auth check failed:", error);
      // Check if the error is actually an authentication error
      if (
        (error as any).networkError ||
        (error as any).graphQLErrors?.some(
          (err: any) =>
            err.extensions?.code === "UNAUTHENTICATED" ||
            err.message.includes("not authenticated")
        )
      ) {
        dispatch(logout());
      } else {
        // For other errors, just stop loading but keep current auth state
        dispatch(setLoading(false));
      }
    } else {
      // Query completed but no user found - user is not authenticated
      dispatch(logout());
    }
  }, [data, error, loading, dispatch]);

  return { loading };
};
