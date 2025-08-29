import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { SIGNUP_MUTATION } from "../apis/signup";
import { useDispatch } from "react-redux";
import { setUser } from "../store/authSlice";

interface SignupInput {
  name: string;
  email: string;
  password: string;
}

export const useSignup = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [signupMutation] = useMutation(SIGNUP_MUTATION);
  const dispatch = useDispatch();

  const signup = async ({ name, email, password }: SignupInput) => {
    setLoading(true);
    setError(null);
    try {
      const res: any = await signupMutation({
        variables: { input: { name, email, password } },
      });
      if (res.data?.signupUser?.user) {
        dispatch(setUser(res.data.signupUser.user));
      }
    } catch (err: any) {
      setError(err.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return { signup, loading, error };
};
