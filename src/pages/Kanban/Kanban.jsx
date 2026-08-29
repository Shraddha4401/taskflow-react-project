import { useMemo } from "react";
import { useTasks, useUpdateTask } from "../../queries/useTasks";
import Loading from "../../components/common/Loading";
import { DndContext, useDroppable, useDraggable } from "@dnd-kit/core";

const columns = [
  ["TODO", "Todo"],
  ["IN_PROGRESS", "In Progress"],
  ["REVIEW", "Review"],
  ["DONE", "Done"],
];

export default function Kanban() {
  const { data: tasks = [], isLoading } = useTasks();
  const updateMutation = useUpdateTask();

  const grouped = useMemo(() => {
    return Object.fromEntries(columns.map(([status]) => [status, tasks.filter((t) => t.status === status)]));
  }, [tasks]);

  if (isLoading) return <Loading text="Loading board..." />;

  const handleDragEnd = ({ active, over }) => {
    if (!over) return;
    const nextStatus = over.id;
    const task = tasks.find((t) => t.id === active.id);
    if (task && columns.some(([status]) => status === nextStatus) && task.status !== nextStatus) {
      updateMutation.mutate({ id: task.id, data: { status: nextStatus } });
    }
  };

  return (
    <>
      <div className="mb-4"><h2 className="fw-bold">Kanban Board</h2><p className="text-muted">Drag tasks across workflow stages.</p></div>
      <DndContext onDragEnd={handleDragEnd}>
        <div className="row g-3">
          {columns.map(([status, label]) => (
            <div className="col-lg-3" key={status}>
              <KanbanColumn status={status} label={label} tasks={grouped[status]} />
            </div>
          ))}
        </div>
      </DndContext>
    </>
  );
}

function KanbanColumn({ status, label, tasks }) {
  const { setNodeRef } = useDroppable({ id: status });

  return (
    <div ref={setNodeRef} className="kanban-column">
      <div className="d-flex justify-content-between mb-3">
        <h6 className="fw-bold">{label}</h6>
        <span className="badge text-bg-secondary">{tasks.length}</span>
      </div>
      {tasks.map((task) => <DraggableTask key={task.id} task={task} />)}
    </div>
  );
}

function DraggableTask({ task }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id: task.id });
  const style = transform ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` } : undefined;

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes} className="task-card">
      <div className="fw-semibold">{task.title}</div>
      <small className="text-muted">{task.priority} priority</small>
    </div>
  );
}