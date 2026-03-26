import { useAppContext } from "@/context/AppContext.tsx";
import { FaSolidTrashCan } from "solid-icons/fa";

export function DeleteZone() {
  const state = useAppContext();

  return (
    <div
      class="fixed right-8 bottom-8 rounded bg-red-500 p-4 text-white"
      onDragEnter={(event) => event.preventDefault()}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        const data = event.dataTransfer?.getData("text/plain") || "";

        if (data.startsWith("TASK-")) {
          state.deleteTask(data);
        } else if (data.startsWith("COLUMN-")) {
          state.deleteColumn(data);
        }
      }}
    >
      <FaSolidTrashCan />
    </div>
  );
}
