import { useMemo, useState } from "react";
import { useDeleteTask, useTasks, useUpdateTask } from "../../queries/useTasks";
import { useProjects } from "../../queries/useProjects";
import { useUsers } from "../../queries/useUsers";
import Loading from "../../components/common/Loading";
import ErrorMessage from "../../components/common/ErrorMessage";
import { useDispatch, useSelector } from "react-redux";
import { setPriority, setSearch, setStatus } from "../../redux/slices/filterSlice";

export default function Tasks() {
  const { data: tasks = [], isLoading, isError, error } = useTasks();
  const { data: projects = [] } = useProjects();
  const { data: users = [] } = useUsers();
  const updateMutation = useUpdateTask();
  const deleteMutation = useDeleteTask();
  const dispatch = useDispatch();
  const filters = useSelector((state) => state.filters);
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const filtered = useMemo(() => tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(filters.search.toLowerCase());
    const matchesStatus = filters.status === "ALL" || task.status === filters.status;
    const matchesPriority = filters.priority === "ALL" || task.priority === filters.priority;
    return matchesSearch && matchesStatus && matchesPriority;
  }), [tasks, filters]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);

  if (isLoading) return <Loading text="Loading tasks..." />;
  if (isError) return <ErrorMessage message={error.message} />;

  return (
    <>
      <div className="mb-4"><h2 className="fw-bold mb-1">Tasks</h2><p className="text-muted mb-0">Search, filter and update your tasks.</p></div>

      <div className="content-card p-3 mb-4">
        <div className="row g-2">
          <div className="col-md-5"><input className="form-control" placeholder="Search by task title..." value={filters.search} onChange={(e) => { dispatch(setSearch(e.target.value)); setPage(1); }} /></div>
          <div className="col-md-3"><select className="form-select" value={filters.status} onChange={(e) => { dispatch(setStatus(e.target.value)); setPage(1); }}><option value="ALL">All statuses</option><option value="TODO">Todo</option><option value="IN_PROGRESS">In Progress</option><option value="REVIEW">Review</option><option value="DONE">Done</option></select></div>
          <div className="col-md-3"><select className="form-select" value={filters.priority} onChange={(e) => { dispatch(setPriority(e.target.value)); setPage(1); }}><option value="ALL">All priorities</option><option value="LOW">Low</option><option value="MEDIUM">Medium</option><option value="HIGH">High</option></select></div>
          <div className="col-md-1"><button className="btn btn-outline-secondary w-100" onClick={() => { dispatch(setSearch("")); dispatch(setStatus("ALL")); dispatch(setPriority("ALL")); }}>×</button></div>
        </div>
      </div>

      <div className="content-card p-3">
        <div className="table-responsive">
          <table className="table align-middle">
            <thead><tr><th>Task</th><th>Project</th><th>Assignee</th><th>Priority</th><th>Status</th><th>Due</th><th>Action</th></tr></thead>
            <tbody>
              {visible.map((task) => (
                <tr key={task.id}>
                  <td><div className="fw-semibold">{task.title}</div><small className="text-muted">{task.description}</small></td>
                  <td>{projects.find((p) => p.id === task.projectId)?.name || "-"}</td>
                  <td>{users.find((u) => u.id === task.assigneeId)?.name || "-"}</td>
                  <td><span className="badge text-bg-light">{task.priority}</span></td>
                  <td>
                    <select className="form-select form-select-sm" value={task.status} onChange={(e) => updateMutation.mutate({ id: task.id, data: { status: e.target.value } })}>
                      <option>TODO</option><option>IN_PROGRESS</option><option>REVIEW</option><option>DONE</option>
                    </select>
                  </td>
                  <td>{task.dueDate}</td>
                  <td><button className="btn btn-sm btn-outline-danger" onClick={() => window.confirm("Delete task?") && deleteMutation.mutate(task.id)}>Delete</button></td>
                </tr>
              ))}
              {!visible.length && <tr><td colSpan="7" className="text-center py-4 text-muted">No tasks found.</td></tr>}
            </tbody>
          </table>
        </div>

        <div className="d-flex justify-content-between align-items-center">
          <small className="text-muted">Showing {visible.length} of {filtered.length}</small>
          <div>
            <button className="btn btn-sm btn-outline-secondary me-2" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>Previous</button>
            <span className="small">Page {page} of {pageCount}</span>
            <button className="btn btn-sm btn-outline-secondary ms-2" disabled={page === pageCount} onClick={() => setPage((p) => p + 1)}>Next</button>
          </div>
        </div>
      </div>
    </>
  );
}