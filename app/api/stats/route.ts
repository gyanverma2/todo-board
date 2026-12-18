import { listTodos, openCount } from '@/lib/todos';

export async function GET() {
  const todos = await listTodos();
  return Response.json({ total: todos.length, open: openCount(todos) });
}
