import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { useNavigate } from "react-router-dom";
import { LOGIN_MUTATION } from "../apis/auth";
import { ME_QUERY } from "../apis/me";
import { useDispatch } from "react-redux";
import { setUser } from "../store/authSlice";
import {
  showSuccessToast,
  showErrorToast,
} from "../components/common/CustomToast";

interface LoginInput {
  email: string;
  password: string;
}

export const useLogin = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loginMutation] = useMutation(LOGIN_MUTATION, {
    refetchQueries: [{ query: ME_QUERY }], // Refetch ME_QUERY after login
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const login = async ({ email, password }: LoginInput) => {
    if (!email || !password) {
      showErrorToast("Please fill in all fields");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res: any = await loginMutation({
        variables: { email, password },
      });

      console.log(res.data?.loginUser?.user, "logged in user");

      if (res.data?.loginUser?.user) {
        // No need to store token - backend sets HTTP-only cookie automatically

        dispatch(setUser(res.data.loginUser.user));
        showSuccessToast("Login successful! Welcome back!");

        // Small delay to ensure auth state is set before navigation
        setTimeout(() => {
          navigate("/products");
        }, 100);
      } else if (res.data?.loginUser?.errors) {
        const errorMessage = res.data.loginUser.errors.join(", ");
        setError(errorMessage);
        showErrorToast(errorMessage);
      }
    } catch (err: any) {
      const errorMessage = err.message || "Login failed. Please try again.";
      setError(errorMessage);
      showErrorToast(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
};
