import "./Auth.css";

function Signup() {
  return (
    <div className="auth-container">
      <h1>Create Account</h1>

      <form className="auth-form">
        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email address" />
        <input type="password" placeholder="Password" />
        <button type="submit" className="btn btn-primary full-width">
          Sign Up
        </button>
      </form>
    </div>
  );
}

export default Signup;