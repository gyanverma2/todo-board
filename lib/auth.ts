export interface User {
  id: string;
}

export async function requireUser(request: Request): Promise<User | null> {
  const token = request.headers.get('authorization')?.replace('Bearer ', '');
  if (!token || token !== process.env.APP_TOKEN) return null;
  return { id: 'owner' };
}

export function unauthorized(): Response {
  return Response.json({ error: 'Sign in first' }, { status: 401 });
}
