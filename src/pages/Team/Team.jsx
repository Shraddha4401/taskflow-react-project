import { useUsers } from "../../queries/useUsers";
import Loading from "../../components/common/Loading";

export default function Team() {
  const { data: users = [], isLoading } = useUsers();
  if (isLoading) return <Loading text="Loading team..." />;

  return (
    <>
      <div className="mb-4"><h2 className="fw-bold">Team</h2><p className="text-muted">People working across your projects.</p></div>
      <div className="row g-4">
        {users.map((user) => (
          <div className="col-md-6 col-xl-3" key={user.id}>
            <div className="content-card p-4 text-center">
              <div className="avatar mx-auto mb-3">{user.avatar}</div>
              <h5 className="fw-bold">{user.name}</h5>
              <p className="text-muted mb-1">{user.email}</p>
              <span className="badge text-bg-light">{user.role}</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}