import { db } from "@/src/libs/db";
import { NextRequest } from "next/server";

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return Response.json({ error: "ID não fornecido" }, { status: 400 });
  }

  try {
    await db.query("DELETE FROM tasks WHERE id = ?", [id]);

    return Response.json(
      { message: `Tarefa removida com sucesso` },
      { status: 200 },
    );
  } catch (error) {
    return Response.json(
      { message: "Erro ao remover tarefa" },
      { status: 500 },
    );
  }
}

export async function PUT(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const body = await request.json();

  if (!id) {
    return Response.json({ error: "ID não fornecido" }, { status: 400 });
  }

  try {
    await db.query("UPDATE tasks SET checked = ? WHERE id = ?", [
      body.checked,
      id,
    ]);
    return Response.json(
      {
        message: `Tarefa atualizada com sucesso`,
      },
      { status: 200 },
    );
  } catch (error) {
    return Response.json(
      { message: "Erro ao atualizar tarefa" },
      { status: 500 },
    );
  }
}
