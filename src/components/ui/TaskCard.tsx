import { useAppContext } from "@/context/AppContext.tsx";
import { cn } from "@/utils/cn.ts";
import { FaRegularCalendar } from "solid-icons/fa";

interface TaskCardProps {
  taskId: string;
}

export function TaskCard(props: TaskCardProps) {
  const state = useAppContext();
  const task = () => state.tasks[props.taskId];

  const badgeStyle = () => {
    switch (task().priority) {
      case "low":
        return "bg-emerald-300 border border-emerald-700";
      case "medium":
        return "bg-amber-300 border border-amber-700";
      case "high":
        return "bg-rose-300 border border-rose-700";
    }
  };

  const nextPriority = () => {
    switch (task().priority) {
      case "low":
        return "medium";
      case "medium":
        return "high";
      case "high":
        return "low";
    }
  };

  return (
    <article
      class="bg-surface-secondary flex flex-col gap-4 rounded p-4"
      draggable="true"
      onDragStart={(event) => {
        event.dataTransfer?.setData("text/plain", props.taskId);
        event.stopPropagation();
      }}
      onDragEnter={(event) => event.preventDefault()}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        const data = event.dataTransfer?.getData("text/plain") || "";

        if (data.startsWith("TASK-")) {
          state.moveTask(data, props.taskId);
          event.stopPropagation();
        }
      }}
    >
      <div class="flex items-center justify-between">
        <div class="text-text-muted flex items-center gap-2">
          <FaRegularCalendar />{" "}
          <span class="text-sm">
            {new Date(task().createdAt).toLocaleDateString(undefined, {
              dateStyle: "long",
            })}
          </span>
        </div>
        <button
          onClick={() => state.updateTaskPriority(props.taskId, nextPriority())}
        >
          <div class={cn("h-fit w-fit rounded px-2 text-sm", badgeStyle())}>
            {task().priority}
          </div>
        </button>
      </div>
      <div>
        <textarea
          class="field-sizing-content w-full resize-none font-bold"
          placeholder="New Task"
          value={task().title}
          onChange={(event) =>
            state.updateTaskTitle(props.taskId, event.target.value)
          }
        />
        <textarea
          class="text-text-muted field-sizing-content w-full resize-none"
          placeholder="Add your description here"
          value={task().description}
          onChange={(event) =>
            state.updateTaskDescription(props.taskId, event.target.value)
          }
        />
      </div>
    </article>
  );
}
