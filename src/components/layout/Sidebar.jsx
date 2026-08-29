import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleSidebar } from "../../redux/slices/uiSlice";

const links = [
  { to: "/", label: "Dashboard", icon: "bi-grid-1x2" },
  { to: "/projects", label: "Projects", icon: "bi-folder2-open" },
  { to: "/tasks", label: "Tasks", icon: "bi-check2-square" },
  { to: "/kanban", label: "Kanban Board", icon: "bi-kanban" },
  { to: "/team", label: "Team", icon: "bi-people" },
  { to: "/settings", label: "Settings", icon: "bi-gear" },
];

export default function Sidebar() {
  const dispatch = useDispatch();
  const sidebarOpen = useSelector((state) => state.ui.sidebarOpen);

  return (
    <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
      <div className="sidebar-brand d-flex justify-content-between align-items-center">
        <span><i className="bi bi-kanban-fill me-2" />TaskFlow</span>
        <button className="btn btn-sm text-white d-lg-none" onClick={() => dispatch(toggleSidebar())}>
          <i className="bi bi-x-lg" />
        </button>
      </div>

      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/"}
            className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
            onClick={() => {
              if (window.innerWidth < 900) dispatch(toggleSidebar());
            }}
          >
            <i className={`bi ${link.icon}`} />
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}