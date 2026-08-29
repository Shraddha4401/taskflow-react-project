import { useMemo, useState } from "react";
import { useCreateProject, useDeleteProject, useProjects, useUpdateProject } from "../../queries/useProjects";
import Loading from "../../components/common/Loading";
import ErrorMessage from "../../components/common/ErrorMessage";

const emptyForm = { name: "", description: "", priority: "MEDIUM", dueDate: "", status: "ACTIVE" };

export default function Projects() {
  const { data = [], isLoading, isError, error } = useProjects();
  const createMutation = useCreateProject();
  const updateMutation = useUpdateProject();
  const deleteMutation = useDeleteProject();
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const filtered = useMemo(() =>
    data.filter((p) => p.name.toLowerCase().includes(search.toLowerCase())),
    [data, search]
  );

  if (isLoading) return <Loading text="Loading projects..." />;
  if (isError) return <ErrorMessage message={error.message} />;

  const save = (e) => {
    e.preventDefault();
    if (editingId) updateMutation.mutate({ id: editingId, data: form });
    else createMutation.mutate({ ...form, id: `PRJ${Date.now()}`, ownerId: "USR001", memberIds: ["USR001"], startDate: new Date().toISOString().slice(0,10), color: "blue" });
    setForm(emptyForm);
    setEditingId(null);
  };

  const edit = (project) => {
    setEditingId(project.id);
    setForm({
      name: project.name,
      description: project.description,
      priority: project.priority,
      dueDate: project.dueDate,
      status: project.status,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div><h2 className="fw-bold mb-1">Projects</h2><p className="text-muted mb-0">Create and manage projects.</p></div>
        <input className="form-control" style={{ maxWidth: 280 }} placeholder="Search projects..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="content-card p-4 mb-4">
        <h5 className="fw-bold">{editingId ? "Edit Project" : "Create Project"}</h5>
        <form onSubmit={save} className="row g-3">
          <div className="col-md-6"><label className="form-label">Name</label><input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
          <div className="col-md-3"><label className="form-label">Priority</label><select className="form-select" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}><option>LOW</option><option>MEDIUM</option><option>HIGH</option></select></div>
          <div className="col-md-3"><label className="form-label">Due Date</label><input type="date" className="form-control" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} required /></div>
          <div className="col-12"><label className="form-label">Description</label><textarea className="form-control" rows="2" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required /></div>
          <div className="col-12">
            <button className="btn btn-primary me-2" disabled={createMutation.isPending || updateMutation.isPending}>{editingId ? "Update Project" : "Create Project"}</button>
            {editingId && <button type="button" className="btn btn-outline-secondary" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className="row g-4">
        {filtered.map((project) => (
          <div className="col-md-6 col-xl-4" key={project.id}>
            <div className="content-card p-4 h-100">
              <div className="d-flex justify-content-between">
                <h5 className="fw-bold">{project.name}</h5>
                <span className={`badge ${project.status === "ACTIVE" ? "text-bg-success" : "text-bg-secondary"}`}>{project.status}</span>
              </div>
              <p className="text-muted">{project.description}</p>
              <div className="small mb-3"><b>Priority:</b> {project.priority} &nbsp; <b>Due:</b> {project.dueDate}</div>
              <button className="btn btn-sm btn-outline-primary me-2" onClick={() => edit(project)}>Edit</button>
              <button className="btn btn-sm btn-outline-danger" onClick={() => window.confirm("Delete this project?") && deleteMutation.mutate(project.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}