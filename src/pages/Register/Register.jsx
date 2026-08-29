import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Demo registration complete. Please login with an existing demo account.");
    navigate("/login");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="fw-bold mb-1">Create Account</h2>
        <p className="text-muted mb-4">Join TaskFlow</p>
        <form onSubmit={handleSubmit}>
          <label className="form-label">Name</label>
          <input className="form-control mb-3" name="name" value={form.name} onChange={handleChange} required />
          <label className="form-label">Email</label>
          <input className="form-control mb-3" type="email" name="email" value={form.email} onChange={handleChange} required />
          <label className="form-label">Password</label>
          <input className="form-control mb-3" type="password" name="password" value={form.password} onChange={handleChange} required />
          <button className="btn btn-primary w-100">Register</button>
        </form>
        <div className="text-center mt-3">
          <Link to="/login">Back to Login</Link>
        </div>
      </div>
    </div>
  );
}