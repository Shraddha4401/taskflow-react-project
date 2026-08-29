import { useSelector } from "react-redux";

export default function Settings() {
  const user = useSelector((state) => state.auth.user);

  return (
    <>
      <div className="mb-4"><h2 className="fw-bold">Settings</h2><p className="text-muted">Manage your TaskFlow profile.</p></div>
      <div className="content-card p-4" style={{ maxWidth: 700 }}>
        <h5 className="fw-bold mb-4">Profile</h5>
        <div className="row g-3">
          <div className="col-md-6"><label className="form-label">Name</label><input className="form-control" value={user?.name || ""} readOnly /></div>
          <div className="col-md-6"><label className="form-label">Email</label><input className="form-control" value={user?.email || ""} readOnly /></div>
          <div className="col-md-6"><label className="form-label">Role</label><input className="form-control" value={user?.role || ""} readOnly /></div>
        </div>
      </div>
    </>
  );
}