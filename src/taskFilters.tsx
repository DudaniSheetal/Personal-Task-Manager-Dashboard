import type { TaskCategory } from "./type/interface";

export type TaskStatusFilter = "all" | "completed" | "pending";

interface TaskFiltersProps {
  search: string;
  category: TaskCategory | "all";
  status: TaskStatusFilter;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: TaskCategory | "all") => void;
  onStatusChange: (value: TaskStatusFilter) => void;
}

const TaskFilters = ({
  search,
  category,
  status,
  onSearchChange,
  onCategoryChange,
  onStatusChange,
}: TaskFiltersProps) => {
  return (
    <div className="mb-4 flex flex-col gap-3 dark:border-gray-700 sm:flex-row sm:items-center">
      <input
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full rounded-lg border px-3 py-2 text-sm dark:bg-gray-800"
      />
      <div className="flex gap-3">
      <select
        value={category}
        onChange={(e) =>
          onCategoryChange(e.target.value as TaskCategory | "all")
        }
        className="w-full rounded-lg border px-3 py-2 text-sm dark:bg-gray-800 sm:w-40"
      >
        <option value="all">All Categories</option>
        <option value="Work">Work</option>
        <option value="Personal">Personal</option>
        <option value="Health">Health</option>
        <option value="Other">Other</option>
      </select>
      <select
        value={status}
        onChange={(e) =>
          onStatusChange(e.target.value as TaskStatusFilter)
        }
        className="w-full rounded-lg border px-3 py-2 text-sm dark:bg-gray-800 sm:w-36"
      >
        <option value="all">All Status</option>
        <option value="completed">Completed</option>
        <option value="pending">Pending</option>
      </select>
      </div>
    </div>
  );
};

export default TaskFilters;
