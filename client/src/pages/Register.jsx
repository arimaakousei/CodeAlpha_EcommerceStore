function Register() {
  return (
    <div className="form-container">
      <h1>Register</h1>

      <input
        type="text"
        placeholder="Name"
      />

      <input
        type="email"
        placeholder="Email"
      />

      <input
        type="password"
        placeholder="Password"
      />

      <button>
        Register
      </button>
    </div>
  );
}

export default Register;