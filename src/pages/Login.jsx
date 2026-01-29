import "./Auth.css";

function Login() {
  return (
    <div className="auth-container">
      <h1>Sign In</h1>

      <form className="auth-form">
        <input type="email" placeholder="Email address" />
        <input type="password" placeholder="Password" />
        <button type="submit" className="btn btn-primary full-width">
          Sign In
        </button>
      </form>
    </div>
  );
}

export default Login;