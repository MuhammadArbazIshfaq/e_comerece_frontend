import { useMutation } from "@apollo/client/react";
import { useNavigate } from "react-router-dom";
import { ME_QUERY } from "../../apis/me";
import { useDispatch } from "react-redux";
import { LOGIN } from "./queries/login";
import { setUser } from "../../store/authSlice";
import { showSuccessToast, showErrorToast } from "../common/CustomToast";
import "./login.module.scss";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [login, { loading, error }] = useMutation(LOGIN, {
    refetchQueries: [{ query: ME_QUERY }],
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = form.get("email") as string;
    const password = form.get("password") as string;

    try {
      const res: any = await login({ variables: { email, password } });
      console.log(res.data?.loginUser?.user, "logged in user");

      if (res.data?.loginUser?.user) {
        dispatch(setUser(res.data.loginUser.user));
        showSuccessToast("Login successful! Welcome back!");
        navigate("/products"); // Redirect to products page
      } else if (res.data?.loginUser?.errors) {
        showErrorToast(res.data.loginUser.errors.join(", "));
      }
    } catch (err: any) {
      showErrorToast(err.message || "Login failed. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h2>Login</h2>
      <input type="email" name="email" placeholder="Email" required />
      <input type="password" name="password" placeholder="Password" required />
      <button type="submit" disabled={loading}>
        Login
      </button>
      {error && <p style={{ color: "red" }}>{error.message}</p>}
    </form>
  );
}

export default Login;
