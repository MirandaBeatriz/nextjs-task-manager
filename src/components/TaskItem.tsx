import { FiTrash2 } from "react-icons/fi";
import { Checkbox } from "./Checkbox";

type TaskItemProps = {
  onChange: (value: boolean) => void;
  task: { id: number; titulo: string; check: boolean };
  checked: boolean;
  deleteTask: (id: number) => void;
};

export function TaskItem(props: TaskItemProps) {
  const { task, onChange, checked, deleteTask } = props;

  return (
    <div className="flex justify-between items-center border border-zinc-700 rounded-lg p-2">
      <div className="flex items-center gap-2">
        <Checkbox
          checked={checked}
          onCheckedChange={(value) => {
            onChange(value);
          }}
        />
        <span>{task.titulo}</span>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={() => deleteTask(task.id)} className="cursor-pointer">
          <FiTrash2 />
        </button>
      </div>
    </div>
  );
}
