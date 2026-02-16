import TaskCard from "./displayTask";
import type { Task } from "./type/interface";

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
}

const TaskList = ({ tasks, onToggle, onDelete, onEdit }: TaskListProps) => {
  return (
    <div className="space-y-4">
      {tasks.length === 0 && (
        <p className="text-center text-sm text-gray-500">
          No tasks found
        </p>
      )}

      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TaskList;
