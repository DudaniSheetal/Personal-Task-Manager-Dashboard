import {
  IconPencil,
  IconTrash,
} from "@tabler/icons-react";
import type { Task } from "./type/interface";

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
}

const categoryColors: Record<string, string> = {
  Work: "bg-blue-100 text-blue-700",
  Personal: "bg-purple-100 text-purple-700",
  Health: "bg-green-100 text-green-700",
  Other: "bg-gray-100 text-gray-700",
};

const TaskCard = ({ task, onToggle, onDelete, onEdit }: TaskCardProps) => {
  return (
    <div className="card-common items-start justify-between p-4">
      <div className="flex gap-3">
        <input
          type="checkbox"
          checked={task.status === "completed"}
          onChange={() => onToggle(task.id)}
          className="mt-1 h-4 w-4"
        />

        <div>
          <div className="flex items-center gap-2">
            <h3
              className={`font-medium ${
                task.status === "completed"
                  ? "line-through text-gray-400"
                  : ""
              }`}
            >
              {task.title}
            </h3>

            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                categoryColors[task.category]
              }`}
            >
              {task.category}
            </span>
          </div>

          <p className="text-common">
            {task.description}
          </p>
        </div>
      </div>

      <div className="flex gap-2">
        <IconPencil
          size={18}
          onClick={() => onEdit(task)}
          className="cursor-pointer text-gray-500 hover:text-gray-700"
        />
        <IconTrash
          size={18}
          onClick={() => onDelete(task.id)}
          className="cursor-pointer text-red-500 hover:text-red-700"
        />
      </div>
    </div>
  );
};

export default TaskCard;
