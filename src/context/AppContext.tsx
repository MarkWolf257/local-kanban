import type { KanbanColumn } from "@/models/column.ts";
import type { KanbanTask } from "@/models/task.ts";
import { createContext, useContext } from "solid-js";

export interface AppState {
  tasks: { [key: string]: KanbanTask };
  columns: { [key: string]: KanbanColumn };
  columnIds: string[];
}

export interface AppActions {
  importLocalAppState: () => void;
  addNewColumn: () => void;
  addNewTask: (columnId: string) => void;
  updateColumnTitle: (columnId: string, title: KanbanColumn["title"]) => void;
  updateTaskPriority: (
    taskId: string,
    priority: KanbanTask["priority"],
  ) => void;
  updateTaskTitle: (taskId: string, title: KanbanTask["title"]) => void;
  updateTaskDescription: (
    taskId: string,
    description: KanbanTask["description"],
  ) => void;
  deleteColumn: (columnId: string) => void;
  deleteTask: (taskId: string) => void;
  clearAllTasks: () => void;
  moveColumn: (srcColumnId: string, destColumnId: string) => void;
  moveTask: (srcTaskId: string, destTaskId: string) => void;
  transferTask: (srcTaskId: string, destColumnId: string) => void;
}

export const AppContext = createContext<AppState & AppActions>();

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used within the context provider");
  }

  return context;
}
