import { Column } from "@/components/ui/Column.tsx";
import { DeleteZone } from "@/components/ui/DeleteZone.tsx";
import { useAppContext } from "@/context/AppContext.tsx";
import { exportLocalAppState } from "@/context/AppProvider.tsx";
import { FaSolidDownload, FaSolidPlus, FaSolidTrashCan, FaSolidUpload } from "solid-icons/fa";
import { MdRoundView_kanban } from "solid-icons/md";
import { For } from "solid-js";
import "./App.css";

function App() {
  const state = useAppContext();

  return (
    <main class="relative flex flex-col w-full min-h-screen">
      <header class="text-accent flex items-center justify-between gap-4 p-4 px-8">
        <div class="flex items-center gap-4">
          <MdRoundView_kanban size={32} />
          <h1 class="font-mono text-2xl font-bold">Local Kanban</h1>
        </div>
        <div class="flex items-center gap-8">
          <button
            class="flex items-center gap-2 text-lg font-bold"
            onClick={() => state.addNewColumn()}
          >
            <FaSolidPlus size={20} /> New Board
          </button>
          <button
            class="flex items-center gap-2 text-lg font-bold"
            onClick={() => state.importLocalAppState()}
          >
            <FaSolidUpload size={20} /> Import
          </button>
          <button
            class="flex items-center gap-2 text-lg font-bold"
            onClick={() => exportLocalAppState()}
          >
            <FaSolidDownload size={20} /> Export
          </button>
          <button
            class="flex items-center gap-2 text-lg font-bold text-red-400 hover:text-red-300"
            onClick={() => state.clearAllTasks()}
          >
            <FaSolidTrashCan size={20} /> Clear Tasks
          </button>
        </div>
      </header>
      <div class="flex gap-4 flex-1 overflow-auto p-4">
        <For each={state.columnIds}>
          {(columnId) => <Column columnId={columnId} />}
        </For>
      </div>
      <DeleteZone />
    </main>
  );
}

export default App;
