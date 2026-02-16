export type TaskStatus = "completed" | "pending";

export type TaskCategory = "Work" | "Personal" | "Health";

export interface Task {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
}
