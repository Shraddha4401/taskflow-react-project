import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../redux/slices/authSlice";
import { toggleSidebar } from "../../redux/slices/uiSlice";

export default function Topbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header className="topbar">
      <button className="btn btn-light" onClick={() => dispatch(toggleSidebar())}>
        <i className="bi bi-list fs-5" />
      </button>

      <div className="d-flex align-items-center gap-3">
        <div className="text-end d-none d-sm-block">
          <div className="fw-semibold">{user?.name}</div>
          <small className="text-muted">{user?.role}</small>
        </div>
        <div className="avatar">{user?.avatar || "TF"}</div>
        <button className="btn btn-outline-secondary btn-sm" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}