import { requireUser, unauthorized } from '@/lib/auth';

export async function GET(request: Request) {
  const user = await requireUser(request);
  if (!user) return unauthorized();
  const res = await fetch('https://dummyjson.com/quotes/random');
  if (!res.ok) return Response.json({ error: 'No quote right now' }, { status: 502 });
  const { quote, author } = await res.json();
  return Response.json({ quote, author });
}
