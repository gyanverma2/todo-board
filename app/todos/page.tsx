import { listTodos, openCount } from '@/lib/todos';

export default async function TodosPage() {
  const todos = await listTodos();
  return (
    <main>
      <h1>Todos ({openCount(todos)} open)</h1>
      <ul>
        {todos.map(t => (
          <li key={t.id}>{t.title}</li>
        ))}
      </ul>
    </main>
  );
}
