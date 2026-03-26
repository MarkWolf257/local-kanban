import { TaskCard } from "@/components/ui/TaskCard.tsx";
import { useAppContext } from "@/context/AppContext.tsx";
import { FaSolidPlus } from "solid-icons/fa";
import { For } from "solid-js";

interface ColumnProps {
  columnId: string;
}

export function Column(props: ColumnProps) {
  const state = useAppContext();
  const columnId = () => state.columns[props.columnId];

  return (
    <div
      class="bg-surface flex w-96 flex-col gap-4 rounded p-4 shrink-0"
      draggable="true"
      onDragStart={(event) => {
        event.dataTransfer?.setData("text/plain", props.columnId);
        event.stopPropagation();
      }}
      onDragEnter={(event) => event.preventDefault()}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        const data = event.dataTransfer?.getData("text/plain") || "";

        if (data.startsWith("TASK-")) {
          state.transferTask(data, props.columnId);
          event.stopPropagation();
        } else if (data.startsWith("COLUMN-")) {
          state.moveColumn(data, props.columnId);
          event.stopPropagation();
        }
      }}
    >
      <div class="flex items-center justify-between">
        <input
          class="text-lg font-bold"
          value={columnId().title}
          onChange={(event) =>
            state.updateColumnTitle(props.columnId, event.target.value)
          }
        >
          {state.columns[props.columnId].title}
        </input>
        <div>
          <button onClick={() => state.addNewTask(props.columnId)}>
            <FaSolidPlus />
          </button>
        </div>
      </div>
      <For each={state.columns[props.columnId].taskIds}>
        {(taskId) => <TaskCard taskId={taskId} />}
      </For>
    </div>
  );
}
