// import { useMutation } from "@apollo/client/react";
// import { useDispatch } from "react-redux";
// import { LOGIN } from "../components/Login/queries/login";
// import { setUser } from "../store/authSlice";
// import "./login.scss";

// function Login() {
//   const dispatch = useDispatch();
//   const [login, { loading, error }] = useMutation(LOGIN);

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     const form = new FormData(e.currentTarget);
//     const email = form.get("email") as string;
//     const password = form.get("password") as string;

//     const res: any = await login({ variables: { email, password } });
//     console.log(res.data?.loginUser?.user, "logged in user");
//     if (res.data?.loginUser?.user) {
//       dispatch(setUser(res.data.loginUser.user));
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="auth-form">
//       <h2>Login</h2>
//       <input type="email" name="email" placeholder="Email" required />
//       <input type="password" name="password" placeholder="Password" required />
//       <button type="submit" disabled={loading}>
//         Login
//       </button>
//       {error && <p style={{ color: "red" }}>{error.message}</p>}
//     </form>
//   );
// }

// export default Login;
