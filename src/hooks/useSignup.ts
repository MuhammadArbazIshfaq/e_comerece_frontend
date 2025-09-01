import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { useNavigate } from "react-router-dom";
import { SIGNUP_MUTATION } from "../apis/signup";
import { ME_QUERY } from "../apis/me";
import { useDispatch } from "react-redux";
import { setUser } from "../store/authSlice";
import {
  showSuccessToast,
  showErrorToast,
} from "../components/common/CustomToast";

interface SignupInput {
  name: string;
  email: string;
  password: string;
}

export const useSignup = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [signupMutation] = useMutation(SIGNUP_MUTATION, {
    refetchQueries: [{ query: ME_QUERY }], // Refetch ME_QUERY after signup
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const signup = async ({ name, email, password }: SignupInput) => {
    setLoading(true);
    setError(null);
    try {
      const res: any = await signupMutation({
        variables: { input: { name, email, password } },
      });

      if (res.data?.signupUser?.user) {
        // No need to store token - backend sets HTTP-only cookie automatically

        // Automatically log in the user
        dispatch(setUser(res.data.signupUser.user));
        showSuccessToast("Account created successfully! Welcome!");

        // Small delay to ensure auth state is set before navigation
        setTimeout(() => {
          navigate("/products");
        }, 100);
      } else if (res.data?.signupUser?.errors) {
        const errorMessage = res.data.signupUser.errors.join(", ");
        setError(errorMessage);
        showErrorToast(errorMessage);
      }
    } catch (err: any) {
      const errorMessage = err.message || "Signup failed. Please try again.";
      setError(errorMessage);
      showErrorToast(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return { signup, loading, error };
};
