import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useProjects } from "../../queries/useProjects";
import { useTasks } from "../../queries/useTasks";
import { useUsers } from "../../queries/useUsers";
import Loading from "../../components/common/Loading";
import ErrorMessage from "../../components/common/ErrorMessage";

export default function Dashboard() {
  const projects = useProjects();
  const tasks = useTasks();
  const users = useUsers();

  const stats = useMemo(() => {
    const taskData = tasks.data || [];
    return {
      projects: projects.data?.length || 0,
      activeTasks: taskData.filter((t) => t.status !== "DONE").length,
      completed: taskData.filter((t) => t.status === "DONE").length,
      members: users.data?.length || 0,
    };
  }, [projects.data, tasks.data, users.data]);

  if (projects.isLoading || tasks.isLoading || users.isLoading) return <Loading text="Loading dashboard..." />;
  if (projects.isError) return <ErrorMessage message={projects.error.message} />;
  if (tasks.isError) return <ErrorMessage message={tasks.error.message} />;

  const recentTasks = [...(tasks.data || [])].slice(0, 5);

  return (
    <>
      <div className="mb-4">
        <h2 className="fw-bold">Dashboard</h2>
        <p className="text-muted">Overview of your projects, tasks and team.</p>
      </div>

      <div className="row g-4 mb-4">
        {[
          ["Projects", stats.projects, "bi-folder2-open", "/projects"],
          ["Active Tasks", stats.activeTasks, "bi-list-task", "/tasks"],
          ["Completed", stats.completed, "bi-check-circle", "/tasks"],
          ["Team Members", stats.members, "bi-people", "/team"],
        ].map(([label, value, icon, link]) => (
          <div className="col-sm-6 col-xl-3" key={label}>
            <Link to={link} className="text-dark">
              <div className="stat-card h-100">
                <div className="d-flex justify-content-between">
                  <div>
                    <div className="text-muted">{label}</div>
                    <div className="stat-value">{value}</div>
                  </div>
                  <i className={`bi ${icon} fs-2 text-primary`} />
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

      <div className="content-card p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold mb-0">Recent Tasks</h5>
          <Link to="/tasks">View all</Link>
        </div>
        <div className="table-responsive">
          <table className="table align-middle">
            <thead><tr><th>Task</th><th>Priority</th><th>Status</th><th>Assignee</th></tr></thead>
            <tbody>
              {recentTasks.map((task) => (
                <tr key={task.id}>
                  <td className="fw-semibold">{task.title}</td>
                  <td><span className="badge text-bg-light">{task.priority}</span></td>
                  <td><span className="badge text-bg-primary">{task.status.replace("_", " ")}</span></td>
                  <td>{users.data?.find((u) => u.id === task.assigneeId)?.name || "Unassigned"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}