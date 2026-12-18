import Link from 'next/link';

export default function Home() {
  return (
    <main>
      <h1>Todo Board</h1>
      <Link href="/todos">Open your todos</Link>
      <Link href="/about">About</Link>
    </main>
  );
}
