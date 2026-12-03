import { db } from "@/src/libs/db";
import { Task } from "@/src/types/task";
import { ResultSetHeader, RowDataPacket } from "mysql2";
import { NextRequest } from "next/server";

interface TaskRow extends Task, RowDataPacket {}

export async function GET() {
  try {
    const [rows] = await db.query<TaskRow[]>("SELECT * FROM tasks");
    const tasks = rows.map((t: TaskRow) => ({
      id: t.id,
      title: t.title,
      checked: t.checked,
    }));

    return Response.json(tasks);
  } catch (error) {
    return Response.json(
      { message: "Erro ao buscar tarefas" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.title) {
      return Response.json(
        { message: "O título é obrigatório" },
        { status: 400 },
      );
    }

    const [result] = await db.query<ResultSetHeader>(
      "INSERT INTO tasks ( title, checked) VALUES ( ?, ?)",
      [body.title, false],
    );
    const task: Task = {
      id: result.insertId,
      title: body.title,
      checked: false,
    };

    return Response.json(
      { data: task, message: "Tarefa adicionada com sucesso" },
      { status: 201 },
    );
  } catch (error) {
    return Response.json(
      { message: "Erro ao adicionar tarefa" },
      { status: 500 },
    );
  }
}
