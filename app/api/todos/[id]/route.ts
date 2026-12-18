import { requireUser, unauthorized } from '@/lib/auth';
import { deleteTodo } from '@/lib/todos';

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser(request);
  if (!user) return unauthorized();
  const { id } = await params;
  await deleteTodo(Number(id));
  return new Response(null, { status: 204 });
}
