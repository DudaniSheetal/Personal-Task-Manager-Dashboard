import { useState } from "react";
import { IconPlus } from "@tabler/icons-react";
import type { Task, TaskCategory } from "./type/interface";

interface AddTaskFormProps {
    onAddTask: (task: Task) => void;
    onSuccess?: (msg: string) => void;
    onFailure?: (msg: string) => void;
}

const AddTaskForm = ({ onAddTask, onSuccess, onFailure }: AddTaskFormProps) => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState<TaskCategory>("Work");
    const [error, setError] = useState("");


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!title.trim()) {
            setError("Title is required");
            return;
        }
        setError("");

        const newTask: Task = {
            id: crypto.randomUUID(),
            title,
            description,
            category,
            status: "pending",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        try {
            onAddTask(newTask);
            onSuccess?.("Task added successfully");
            setTitle("");
            setDescription("");
            setCategory("Personal");
        } catch (error) {
            onFailure?.("Failed to add task");
        }
    };

    return (
        <div className="flex h-full flex-col rounded-xl border bg-white p-6 shadow-sm dark:bg-gray-900 dark:border-gray-700">
            <h2 className="mb-6 text-lg font-semibold">Add New Task</h2>
            <form onSubmit={handleSubmit} className="flex flex-1 flex-col">
                <div>
                    <label className="text-sm font-medium">Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter task title..."
                        className="mt-1 w-full rounded-lg border px-3 py-2 text-sm dark:bg-gray-800"
                    />
                    {error && (
                        <p className="mt-1 text-xs text-red-500">{error}</p>
                    )}
                </div>
                <div>
                    <label className="text-sm font-medium">Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Enter description..."
                        rows={3}
                        className="mt-1 w-full rounded-lg border px-3 py-2 text-sm dark:bg-gray-800"
                    />
                </div>
                <div>
                    <label className="text-sm font-medium">Category</label>
                    <select
                        value={category}
                        onChange={(e) =>
                            setCategory(e.target.value as TaskCategory)
                        }
                        className="mt-1 w-full rounded-lg border px-3 py-2 text-sm dark:bg-gray-800"
                    >
                        <option value="Work">Work</option>
                        <option value="Personal">Personal</option>
                        <option value="Health">Health</option>
                    </select>
                </div>
                <div className="mt-auto pt-6 flex justify-center">
                    <button
                        type="submit"
                        className="btn-common flex h-12 w-full max-w-xs md:w-80 items-center justify-center gap-2"
                    >
                        <IconPlus size={18} />
                        Add Task
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddTaskForm;
