import type { AppState } from "@/context/AppContext.tsx";
import { AppContext } from "@/context/AppContext.tsx";
import type { KanbanColumn } from "@/models/column.ts";
import type { KanbanTask } from "@/models/task.ts";
import { batch, createEffect, type JSXElement } from "solid-js";
import { createStore, produce } from "solid-js/store";

const DEFAULT_STATE: AppState = {
  tasks: {},
  columns: {},
  columnIds: [],
};

function getLocalAppState() {
  const localAppState = localStorage.getItem("AppState");
  if (!localAppState) return DEFAULT_STATE;
  return JSON.parse(localAppState) as AppState;
}

function setLocalAppState(state: AppState) {
  localStorage.setItem("AppState", JSON.stringify(state));
}

export function exportLocalAppState() {
  const file = new Blob([localStorage.getItem("AppState") || ""], {
    type: "application/json",
  });
  const url = URL.createObjectURL(file);

  const link = document.createElement("a");
  link.href = url;
  link.download = "localkanban.backup.json";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

interface AppProviderProps {
  children: JSXElement;
}

export function AppProvider(props: AppProviderProps) {
  const [state, setState] = createStore<AppState>(getLocalAppState());

  createEffect(() => {
    setLocalAppState(state);
  });

  function importLocalAppState() {
    if (confirm("Are you sure? This will overwrite your current board.")) {
      const input = document.createElement("input");
      input.type = "file";
      input.onchange = (event) => {
        const target = event.target as HTMLInputElement;
        const file = target?.files?.[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (event) => {
            const result = JSON.parse((event.target?.result as string) || "{}");
            if (
              result &&
              Object.hasOwn(result, "tasks") &&
              Object.hasOwn(result, "columns") &&
              Object.hasOwn(result, "columnIds")
            ) {
              setState(result);
            } else {
              alert("Invalid file");
            }
          };
          reader.readAsText(file);
        }
      };
      input.click();
    }
  }

  function addNewColumn() {
    const columnId = "COLUMN-" + crypto.randomUUID();
    batch(() => {
      setState("columns", columnId, {
        title: "",
        taskIds: [],
      });
      setState("columnIds", (columnIds) => [...columnIds, columnId]);
    });
  }

  function addNewTask(columnId: string) {
    const taskId = "TASK-" + crypto.randomUUID();
    batch(() => {
      setState("tasks", taskId, {
        priority: "low",
        title: "",
        description: "",
        createdAt: Date.now(),
      });
      setState("columns", columnId, "taskIds", (taskIds) => [
        taskId,
        ...taskIds,
      ]);
    });
  }

  function updateColumnTitle(columnId: string, title: KanbanColumn["title"]) {
    setState("columns", columnId, "title", title);
  }

  function updateTaskPriority(
    taskId: string,
    priority: KanbanTask["priority"],
  ) {
    setState("tasks", taskId, "priority", priority);
  }

  function updateTaskTitle(taskId: string, title: KanbanTask["title"]) {
    setState("tasks", taskId, "title", title);
  }

  function updateTaskDescription(
    taskId: string,
    description: KanbanTask["description"],
  ) {
    setState("tasks", taskId, "description", description);
  }

  function deleteColumn(columnId: string) {
    batch(() => {
      setState("columns", { [columnId]: undefined });
      setState("columnIds", (columnIds) =>
        columnIds.filter((id) => id !== columnId),
      );
    });
  }

  function clearAllTasks() {
    if (!confirm("Are you sure you want to delete all tasks? Columns will be kept.")) return;
    batch(() => {
      setState("tasks", {});
      setState(
        "columns",
        produce((columns) => {
          for (const columnId in columns) {
            columns[columnId].taskIds = [];
          }
        }),
      );
    });
  }

  function deleteTask(taskId: string) {
    batch(() => {
      setState("tasks", { [taskId]: undefined });
      setState(
        "columns",
        produce((columns) => {
          for (const columnId in columns) {
            if (columns[columnId].taskIds.includes(taskId)) {
              columns[columnId].taskIds = columns[columnId].taskIds.filter(
                (id) => id !== taskId,
              );
              break;
            }
          }
        }),
      );
    });
  }

  function moveColumn(srcColumnId: string, destColumnId: string) {
    setState(
      "columnIds",
      produce((columnIds) => {
        const destIndex = columnIds.indexOf(destColumnId);
        const [element] = columnIds.splice(columnIds.indexOf(srcColumnId), 1);
        columnIds.splice(destIndex, 0, element);
      }),
    );
  }

  function moveTask(srcTaskId: string, destTaskId: string) {
    setState(
      "columns",
      produce((columns) => {
        let index = -1;
        for (const columnId in columns) {
          if (columns[columnId].taskIds.includes(destTaskId)) {
            index = columns[columnId].taskIds.indexOf(destTaskId);
          }
          if (columns[columnId].taskIds.includes(srcTaskId)) {
            columns[columnId].taskIds = columns[columnId].taskIds.filter(
              (id) => id !== srcTaskId,
            );
          }
          if (index >= 0) {
            columns[columnId].taskIds.splice(index, 0, srcTaskId);
            index = -1;
          }
        }
      }),
    );
  }

  function transferTask(srcTaskId: string, destColumnId: string) {
    setState(
      "columns",
      produce((columns) => {
        for (const columnId in columns) {
          if (columns[columnId].taskIds.includes(srcTaskId)) {
            columns[columnId].taskIds = columns[columnId].taskIds.filter(
              (id) => id !== srcTaskId,
            );
          }
          if (columnId === destColumnId) {
            columns[columnId].taskIds.unshift(srcTaskId);
          }
        }
      }),
    );
  }

  return (
    <AppContext.Provider
      value={{
        importLocalAppState,
        get tasks() {
          return state.tasks;
        },
        get columns() {
          return state.columns;
        },
        get columnIds() {
          return state.columnIds;
        },
        addNewColumn,
        addNewTask,
        updateColumnTitle,
        updateTaskPriority,
        updateTaskTitle,
        updateTaskDescription,
        deleteColumn,
        deleteTask,
        clearAllTasks,
        moveColumn,
        moveTask,
        transferTask,
      }}
    >
      {props.children}
    </AppContext.Provider>
  );
}
