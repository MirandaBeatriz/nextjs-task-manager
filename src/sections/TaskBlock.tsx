"use client";

import { useEffect, useMemo, useState } from "react";
import { TaskForm, TaskFilter } from "../blocks";
import { TaskItem, Text, Title } from "../components";

type TaskBlockProps = {};

export function TaskBlock(props: TaskBlockProps) {
  const {} = props;
  const [tasksList, setTasksList] = useState<
    { id: number; titulo: string; check: boolean }[]
  >([]);

  const [filter, setFilter] = useState<"all" | "pending" | "completed">("all");
  const [isLoading, setIsLoading] = useState(true);

  function onRemove(id: number) {
    setTasksList((prev) => prev.filter((t) => t.id !== id));
  }

  function onAdd(novaTarefa: string) {
    if (novaTarefa.length > 0) {
      const newTask = {
        id: tasksList.length + 1,
        titulo: novaTarefa,
        check: false,
      };
      setTasksList((prev) => [...prev, newTask]);
    }
  }

  function onCheck(id: number, checked: boolean) {
    setTasksList((currentTasks) =>
      currentTasks.map((t) => {
        if (t.id === id) {
          return { ...t, check: checked };
        }
        return t;
      }),
    );
  }

  async function carregarTarefas() {
    setIsLoading(true);
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=5",
      );
      const data = await response.json();
      const tasks = data.map((t: any) => ({
        id: t.id,
        titulo: t.title,
        check: t.completed,
      }));
      setTasksList(tasks);
    } catch (error) {
      console.error("Erro ao carregar tarefas:", error);
    } finally {
      setIsLoading(false);
    }
  }

  const filteredTasks = useMemo(() => {
    if (filter === "completed") {
      return tasksList.filter((task) => task.check);
    }
    if (filter === "pending") {
      return tasksList.filter((task) => !task.check);
    }
    return tasksList;
  }, [filter, tasksList]);

  const checkedTasks = tasksList.filter((task) => task.check).length;

  useEffect(() => {
    carregarTarefas();
  }, []);

  return (
    <div className=" bg-zinc-800 p-4 rounded-lg shadow-md w-full">
      <div className="flex justify-between items-center">
        <div className="mb-4 flex flex-col gap-0.5">
          <Title size="lg" tag="h2">
            Lista de tarefas
          </Title>
          <Text size="sm" className="text-zinc-300 ">
            Organize seu dia de forma simples
          </Text>
        </div>
        <TaskFilter onChange={setFilter} />
      </div>

      <TaskForm onAdd={(t) => onAdd(t)} />

      {!isLoading && (
        <>
          <div>
            {filteredTasks.length === 0 && (
              <p className="text-zinc-700 dark:text-zinc-300">
                Nenhuma tarefa encontrada
              </p>
            )}
          </div>
          <div className="flex flex-col gap-2 mb-4">
            {filteredTasks.map((task) => {
              return (
                <TaskItem
                  task={task}
                  key={task.id}
                  onChange={(value) => {
                    onCheck(task.id, value);
                  }}
                  deleteTask={(id) => {
                    onRemove(id);
                  }}
                  checked={task.check}
                />
              );
            })}
          </div>

          <div className="flex justify-between items-center gap-1.5 w-fit text-zinc-300 ">
            <Text size="xs">{tasksList.length} tarefas no total</Text>
            <Text size="xs" className="bg-zinc-300  rounded-full w-1 h-1" />
            <Text size="xs">
              {checkedTasks} tarefa
              {checkedTasks !== 1 ? "s" : ""} concluída
              {checkedTasks !== 1 ? "s" : ""}
            </Text>
          </div>
        </>
      )}

      {isLoading && (
        <div className="flex justify-center items-center h-32">
          <Text className="text-zinc-300">Carregando...</Text>
        </div>
      )}
    </div>
  );
}
