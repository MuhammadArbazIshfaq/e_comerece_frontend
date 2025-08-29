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
  };
};

export const useAuthInit = () => {
  const dispatch = useDispatch();
  const { data, error, loading } = useQuery<MeData>(ME_QUERY, {
    fetchPolicy: "network-only",
  });

  useEffect(() => {
    if (data?.me) {
      const { id, name, email } = data.me;
      dispatch(setUser({ id, name, email }));
    } else if (error && !loading) {
      // Only logout if there's an error and query is complete
      console.log("Auth check failed:", error);
      dispatch(logout());
    } else if (!loading && !data?.me && !error) {
      // Query completed but no user found
      dispatch(logout());
    }
  }, [data, error, loading, dispatch]);

  return { loading };
};
