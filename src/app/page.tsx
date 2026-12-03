import { TaskBlock } from "@/src/components/sections";
import { Container, Text, Title } from "@/src/components/ui";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen">
      <Container
        size="md"
        className="flex flex-col items-center justify-center"
      >
        <Title size="xl" tag="h1" className="text-center mb-2">
          Bem-vindo ao Next Task Manager
        </Title>
        <Text size="lg" className="text-zinc-300 mb-8 text-center max-w-2xl">
          Gerencie suas tarefas de forma simples e eficiente com o Next Task
          Manager.
        </Text>
        {/* Bloco de tarefas */}
        <TaskBlock />
      </Container>
    </main>
  );
}
