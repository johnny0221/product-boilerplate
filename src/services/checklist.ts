import { listTasks } from "@/repositories/checklist";

export async function getChecklist() {
  const tasks = await listTasks();
  return { tasks, completed: tasks.filter((task) => task.done).length };
}

export type Checklist = Awaited<ReturnType<typeof getChecklist>>;
