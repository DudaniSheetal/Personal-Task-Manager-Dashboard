import { useState } from "react";
import { IconX } from "@tabler/icons-react";
import type { Task, TaskCategory } from "./type/interface";

interface EditTaskModalProps {
    task: Task;
    onClose: () => void;
    onSave: (updatedTask: Task) => void;
    onSuccess?: (msg: string) => void;
    onFailure?: (msg: string) => void;
}

const EditTaskModal = ({
    task,
    onClose,
    onSave,
    onSuccess,
    onFailure
}: EditTaskModalProps) => {
    const [title, setTitle] = useState(task.title);
    const [description, setDescription] = useState(task.description);
    const [category, setCategory] = useState<TaskCategory>(task.category);

    const handleSave = () => {
        try {
            onSave({
                ...task,
                title,
                description,
                category,
                updatedAt: new Date().toISOString(),
            });
            onSuccess?.("Task updated successfully")
        } catch (error) {
            onFailure?.("Failed to edit task");
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-container">
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-lg font-semibold">Edit Task</h2>
                    <IconX
                        size={18}
                        onClick={onClose}
                        className="cursor-pointer"
                    />
                </div>
                <div className="space-y-4">
                    <div>
                        <label className="text-sm font-medium">Title</label>
                        <input
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="form-input"
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium">
                            Description
                        </label>
                        <textarea
                            value={description}
                            onChange={(e) =>
                                setDescription(e.target.value)
                            }
                            rows={3}
                            className="form-input"
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium">Category</label>
                        <select
                            value={category}
                            onChange={(e) =>
                                setCategory(e.target.value as TaskCategory)
                            }
                            className="form-input"
                        >
                            <option value="Work">Work</option>
                            <option value="Personal">Personal</option>
                            <option value="Health">Health</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                </div>
                <div className="mt-6 flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 rounded-lg text-sm btn-cancel"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        className="btn-common px-4 py-2 text-sm"
                    >
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditTaskModal;
