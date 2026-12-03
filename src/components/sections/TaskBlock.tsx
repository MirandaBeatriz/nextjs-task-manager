"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { TaskItem, Text, Title } from "@/src/components/ui";
import { TaskFilter, TaskForm } from "@/src/components/blocks";
import { Task } from "@/src/types/task";
import { api } from "@/src/libs/api";

export function TaskBlock() {
  const [tasksList, setTasksList] = useState<Task[]>([]);
  const [filter, setFilter] = useState<"all" | "pending" | "completed">("all");
  const [isLoading, setIsLoading] = useState(true);

  async function onRemove(id: number) {
    await api
      .delete(`/api/tasks/${id}?id=${id}`)
      .then(() => {
        setTasksList((prev) => prev.filter((task) => task.id !== id));
      })
      .catch((error) => {
        alert(error.message);
      });
  }

  async function onAdd(novaTarefa: string) {
    await api
      .post<{ data: Task }>("/api/tasks", {
        title: novaTarefa,
      })
      .then((response) => {
        setTasksList((prev) => [...prev, response.data]);
      })
      .catch((error) => {
        alert(error.message);
      });
  }

  async function onCheck(id: number, checked: boolean) {
    await api
      .put(`/api/tasks/${id}?id=${id}`, { checked })
      .then(() => {
        setTasksList((prev) =>
          prev.map((t) => (t.id === id ? { ...t, checked } : t)),
        );
      })
      .catch((error) => {
        alert(error.message);
      });
  }

  const carregarTarefas = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await api.get<Task[]>("/api/tasks");

      setTasksList(response);
    } catch (error) {
      console.error("Erro ao carregar tarefas:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const filteredTasks = useMemo(() => {
    if (filter === "completed") {
      return tasksList.filter((task) => task.checked);
    }
    if (filter === "pending") {
      return tasksList.filter((task) => !task.checked);
    }
    return tasksList;
  }, [filter, tasksList]);

  const checkedTasks = tasksList.filter((task) => task.checked).length;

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
          {filteredTasks.length === 0 && (
            <div>
              <p className="text-zinc-700 dark:text-zinc-300">
                Nenhuma tarefa encontrada
              </p>
            </div>
          )}

          {filteredTasks.length > 0 && (
            <>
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
                      checked={task.checked}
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
