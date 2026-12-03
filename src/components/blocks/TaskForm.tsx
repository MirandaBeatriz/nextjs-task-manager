import { useState } from "react";
import { FiPlus } from "react-icons/fi";
import { Button } from "@/src/components/ui";

interface TaskFormProps {
  onAdd: (t: string) => void;
}

export function TaskForm(props: TaskFormProps) {
  const { onAdd } = props;
  const [novaTarefa, setNovaTarefa] = useState("");

  return (
    <div className="flex justify-between items-center gap-2  mb-4">
      <div className="flex items-center gap-2 border border-zinc-300 dark:border-zinc-700 rounded-lg px-3 py-2 w-full">
        <FiPlus />
        <input
          value={novaTarefa}
          onChange={(e) => setNovaTarefa(e.target.value)}
          className="bg-transparent border-none focus:outline-none"
          placeholder="Adicionar tarefa..."
        />
      </div>
      <Button
        disabled={novaTarefa.trim() === ""}
        onClick={() => {
          onAdd(novaTarefa);
          if (novaTarefa.trim() !== "") {
            setNovaTarefa("");
          }
        }}
      >
        Adicionar
      </Button>
    </div>
  );
}
