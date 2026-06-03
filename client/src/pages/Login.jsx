import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="form-container">
      <h1>Login</h1>

      <input
        type="email"
        placeholder="Email"
      />

      <input
        type="password"
        placeholder="Password"
      />

      <button>
        Login
      </button>

      <p>
        New User?{" "}
        <Link to="/register">
          Register Here
        </Link>
      </p>
    </div>
  );
}

export default Login;