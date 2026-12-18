export interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

export async function listTodos(): Promise<Todo[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=20');
  if (!res.ok) throw new Error('Could not load todos');
  return res.json();
}

export async function addTodo(title: string): Promise<Todo> {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, completed: false }),
  });
  if (!res.ok) throw new Error('Could not add the todo');
  return res.json();
}

export async function deleteTodo(id: number): Promise<void> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Could not delete the todo');
}

export function openCount(todos: Todo[]): number {
  return todos.filter(t => !t.completed).length;
}
