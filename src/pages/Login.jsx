import "./Auth.css";
import { Link } from "react-router-dom";

import { useState } from "react";
import { loginUser } from "../api/authApi";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password)
      return setError("All fields required");

    try {
      const user = await loginUser(form.email, form.password);
      login(user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
   <div className="auth-container">
    <form className="auth-box" onSubmit={handleSubmit}>
      <h2>Login</h2>

      <input placeholder="Email"
        onChange={(e)=>setForm({...form,email:e.target.value})} />

      <input type="password" placeholder="Password"
        onChange={(e)=>setForm({...form,password:e.target.value})} />

      <button>Login</button>

      {error && <p>{error}</p>}

      <Link to="/" className="link">Create new account</Link>
    </form>
  </div>
);
};

export default Login;