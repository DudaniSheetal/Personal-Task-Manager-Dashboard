import { useState } from "react";
import tasksData from "./data/tasks.json";
import Header from "./components/header"
import type { Task, TaskCategory } from "./type/interface";
import Card from "./components/card";
import { IconChecklist, IconCircleCheck, IconClock } from "@tabler/icons-react";
import Layout from "./components/custom/layout";
import LayoutBody from "./components/custom/layoutBody";
import AddTaskForm from "./addTask";
import TaskList from "./taskList";
import EditTaskModal from "./editTask";
import TaskFilters from "./taskFilters";

const initialTasks = tasksData.tasks as Task[];

type ToastType = "success" | "error";

interface Toast {
  message: string;
  type: ToastType;
}

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<"all" | TaskCategory>("all");
  const [status, setStatus] = useState<"all" | "completed" | "pending">("all");


  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.status === "completed").length
  const pendingTasks = tasks.filter((task) => task.status === "pending").length
  const [toast, setToast] = useState<Toast | null>(null);

  const handleEdit = (task: Task) => {
    setEditingTask(task);
  };

  const handleDelete = (id: string) => {
    try {
      setTasks((prev) => prev.filter((task) => task.id !== id));
      showToast("Task deleted successfully", "success");
    } catch (error) {
      showToast("Failed to delete task", "error");
    }
  };


  const filteredTasks = tasks.filter((task) => {
    let searchMatch = false;
    let categoryMatch = false;
    let statusMatch = false;

    if (
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.description.toLowerCase().includes(search.toLowerCase())
    ) {
      searchMatch = true;
    }

    if (category === "all" || task.category === category) {
      categoryMatch = true;
    }

    if (status === "all" || task.status === status) {
      statusMatch = true;
    }

    return searchMatch && categoryMatch && statusMatch;
  });



  const showToast = (message: string, type: ToastType = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };


  return (
    <>
      <Layout>
        <Header />
        <LayoutBody>
          <section>
            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
              <Card
                title="Total Tasks"
                value={totalTasks}
                icon={<IconChecklist size={22} />}
              />

              <Card
                title="Completed"
                value={completedTasks}
                icon={<IconCircleCheck size={22} />}
              />

              <Card
                title="Pending"
                value={pendingTasks}
                icon={<IconClock size={22} />}
              />
            </div>
          </section>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2 min-h-[55vh]">
            <div>
              <AddTaskForm
                onAddTask={(task) =>
                  setTasks((prev) => [task, ...prev])
                }
                onSuccess={(msg) => showToast(msg, "success")}
                onFailure={(msg) => showToast(msg, "error")}
              />
            </div>
            <div>
              <TaskFilters
                search={search}
                category={category}
                status={status}
                onSearchChange={setSearch}
                onCategoryChange={setCategory}
                onStatusChange={setStatus}
              />

              <div className="mt-1 max-h-[400px] sm:max-h-[450px] lg:max-h-[55vh] overflow-y-auto pr-1 pb-2">
                <TaskList
                  tasks={filteredTasks}
                  onEdit={handleEdit}
                  onToggle={(id) =>
                    setTasks((prev) =>
                      prev.map((t) =>
                        t.id === id
                          ? {
                            ...t,
                            status:
                              t.status === "completed"
                                ? "pending"
                                : "completed",
                            updatedAt: new Date().toISOString(),
                          }
                          : t
                      )
                    )
                  }
                  onDelete={handleDelete}
                />
                {editingTask && (
                  <EditTaskModal
                    task={editingTask}
                    onClose={() => setEditingTask(null)}
                    onSave={(updatedTask) => {
                      setTasks((prev) =>
                        prev.map((task) =>
                          task.id === updatedTask.id ? updatedTask : task
                        )
                      );
                      setEditingTask(null);
                    }}
                    onSuccess={(msg) => showToast(msg, "success")}
                    onFailure={(msg) => showToast(msg, "error")}
                  />
                )}
              </div>
            </div>
          </div>
        </LayoutBody>
      </Layout>
      {toast && (
        <div
          className={`fixed top-10 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg px-4 py-2 text-white shadow-lg transition-all
      ${toast.type === "success" ? "bg-green-500" : "bg-red-500"}`}
        >
          {toast.message}
        </div>
      )}
    </>
  )
}