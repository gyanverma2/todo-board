import { requireUser, unauthorized } from '@/lib/auth';
import { addTodo, listTodos } from '@/lib/todos';

export async function GET(request: Request) {
  const user = await requireUser(request);
  if (!user) return unauthorized();
  return Response.json(await listTodos());
}

export async function POST(request: Request) {
  const user = await requireUser(request);
  if (!user) return unauthorized();
  const { title } = await request.json();
  return Response.json(await addTodo(title), { status: 201 });
}
