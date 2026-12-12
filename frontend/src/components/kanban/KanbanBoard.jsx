import { useMemo, useState } from "react";
import { LayoutGroup } from "motion/react";
import { TASK_STATUSES } from "../../utils/constants";
import KanbanColumn from "./KanbanColumn";

export default function KanbanBoard({
  tasks,
  onMoveStatus,
  onQuickAdd,
  onOpenTask,
  onEditTask,
  onDeleteTask,
}) {
  const [draggingTaskId, setDraggingTaskId] = useState(null);

  const columns = useMemo(() => {
    const grouped = {
      Todo: [],
      "In Progress": [],
      Review: [],
      Completed: [],
    };
    for (const task of tasks) {
      if (grouped[task.status]) {
        grouped[task.status].push(task);
      } else {
        grouped.Todo.push(task);
      }
    }
    return grouped;
  }, [tasks]);

  const handleDropTask = async (taskId, targetStatus, position) => {
    setDraggingTaskId(null);
    await onMoveStatus(taskId, targetStatus, position);
  };

  return (
    <LayoutGroup>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {TASK_STATUSES.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            tasks={columns[status]}
            draggingTaskId={draggingTaskId}
            onDragStart={setDraggingTaskId}
            onDragEnd={() => setDraggingTaskId(null)}
            onDropTask={handleDropTask}
            onQuickAdd={onQuickAdd}
            onOpenTask={onOpenTask}
            onEditTask={onEditTask}
            onDeleteTask={onDeleteTask}
            onMoveStatus={onMoveStatus}
          />
        ))}
      </div>
    </LayoutGroup>
  );
}
