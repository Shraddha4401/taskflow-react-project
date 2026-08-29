import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../redux/slices/authSlice";
import { loginUser } from "../../api/authApi";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const [email, setEmail] = useState("demo@taskflow.com");
  const [password, setPassword] = useState("demo123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const from = location.state?.from?.pathname || "/";

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await loginUser({ email, password });
      dispatch(setCredentials(result));
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || "Unable to login.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="text-center mb-4">
          <div className="fs-1 text-primary"><i className="bi bi-kanban-fill" /></div>
          <h2 className="fw-bold">TaskFlow</h2>
          <p className="text-muted">Project & Team Management</p>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <label className="form-label">Email</label>
          <input className="form-control mb-3" type="email" value={email}
            onChange={(e) => setEmail(e.target.value)} required />

          <label className="form-label">Password</label>
          <input className="form-control mb-3" type="password" value={password}
            onChange={(e) => setPassword(e.target.value)} required />

          <button className="btn btn-primary w-100" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <div className="small text-muted mt-3 text-center">
          Demo: demo@taskflow.com / demo123
        </div>

        <div className="text-center mt-3">
          <span className="text-muted">Don't have an account? </span>
          <Link to="/register">Register</Link>
        </div>
      </div>
    </div>
  );
}