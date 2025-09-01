import { useMutation } from "@apollo/client/react";
import { useNavigate, Link } from "react-router-dom";
import { ME_QUERY } from "../../apis/me";
import { useDispatch } from "react-redux";
import { LOGIN } from "./queries/login";
import { setUser } from "../../store/authSlice";
import { showSuccessToast, showErrorToast } from "../common/CustomToast";
import { useState } from "react";
import styles from "./login.module.scss";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [login, { loading }] = useMutation(LOGIN, {
    refetchQueries: [{ query: ME_QUERY }],
  });

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      showErrorToast("Please fill in all fields");
      return;
    }

    try {
      const res: any = await login({
        variables: {
          email: formData.email,
          password: formData.password,
        },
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
        showErrorToast(res.data.loginUser.errors.join(", "));
      }
    } catch (err: any) {
      showErrorToast(err.message || "Login failed. Please try again.");
    }
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <div className={styles.authHeader}>
          <h1>Welcome Back</h1>
          <p>Sign in to your account to continue</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.authForm}>
          <div className={styles.formGroup}>
            <label htmlFor="email">Email Address</label>
            <div className={styles.inputContainer}>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                required
                className={styles.formInput}
              />
              <span className={styles.inputIcon}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M3.33333 3.33333H16.6667C17.5833 3.33333 18.3333 4.08333 18.3333 5V15C18.3333 15.9167 17.5833 16.6667 16.6667 16.6667H3.33333C2.41667 16.6667 1.66667 15.9167 1.66667 15V5C1.66667 4.08333 2.41667 3.33333 3.33333 3.33333Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M18.3333 5L10 10.8333L1.66667 5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="password">Password</label>
            <div className={styles.inputContainer}>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter your password"
                required
                className={styles.formInput}
              />
              <button
                type="button"
                className={styles.passwordToggle}
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M14.95 14.95C13.4804 16.0544 11.7109 16.6648 9.89474 16.6901C8.07861 16.7154 6.29235 16.1542 4.79167 15.0833C3.33333 13.9167 1.66667 11.25 1.66667 10C1.66667 8.75 3.33333 6.08333 4.79167 4.91667C6.29235 3.84576 8.07861 3.28461 9.89474 3.30991C11.7109 3.3352 13.4804 3.94563 14.95 5.05M2.5 2.5L17.5 17.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M1.66667 10C1.66667 10 4.16667 5 10 5C15.8333 5 18.3333 10 18.3333 10C18.3333 10 15.8333 15 10 15C4.16667 15 1.66667 10 1.66667 10Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M10 12.5C11.3807 12.5 12.5 11.3807 12.5 10C12.5 8.61929 11.3807 7.5 10 7.5C8.61929 7.5 7.5 8.61929 7.5 10C7.5 11.3807 8.61929 12.5 10 12.5Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`${styles.submitButton} ${
              loading ? styles.loading : ""
            }`}
          >
            {loading ? (
              <>
                <span className={styles.spinner}></span>
                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        <div className={styles.authFooter}>
          <p>
            Don't have an account?{" "}
            <Link to="/signup" className={styles.authLink}>
              Sign up here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
