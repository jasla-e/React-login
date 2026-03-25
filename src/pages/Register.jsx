import "./Auth.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import { registerUser } from "../api/authApi";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const validate = () => {
    if (!form.fullName || !form.email || !form.password || !form.confirmPassword)
      return "All fields required";

    if (!/\S+@\S+\.\S+/.test(form.email))
      return "Invalid email";

    if (form.password.length < 8)
      return "Password must be at least 8 characters";

    if (!/[!@#$%^&*]/.test(form.password))
      return "Password must include special character";

    if (form.password !== form.confirmPassword)
      return "Passwords do not match";

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) return setError(err);

    try {
      await registerUser(form);
      alert("Registration successful");
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
     <div className="auth-container">
    <form className="auth-box" onSubmit={handleSubmit}>
      <h2>Register</h2>

      <input placeholder="Full Name"
        onChange={(e)=>setForm({...form,fullName:e.target.value})} />

      <input placeholder="Email"
        onChange={(e)=>setForm({...form,email:e.target.value})} />

      <input type="password" placeholder="Password"
        onChange={(e)=>setForm({...form,password:e.target.value})} />

      <input type="password" placeholder="Confirm Password"
        onChange={(e)=>setForm({...form,confirmPassword:e.target.value})} />

      <button>Register</button>

      {error && <p>{error}</p>}

      <Link to="/login" className="link">Already have an account?</Link>
    </form>
  </div>
);
};

export default Register;