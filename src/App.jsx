import { useState, useEffect, useCallback } from 'react';
import TodoForm from './components/TodoForm.jsx';
import TodoList from './components/TodoList.jsx';
import ErrorBanner from './components/ErrorBanner.jsx';

const API = '/api/todos';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      setError('');
      const res = await fetch(API);
      if (!res.ok) throw new Error(`Failed to load (HTTP ${res.status})`);
      setTodos(await res.json());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const addTodo = async (title) => {
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    if (!res.ok) {
      setError((await res.json()).error || 'Failed to add todo.');
      return;
    }
    const created = await res.json();
    setTodos((t) => [...t, created]);
  };

  const toggleTodo = async (id, completed) => {
    const res = await fetch(`${API}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed }),
    });
    if (!res.ok) { setError('Failed to update todo.'); return; }
    setTodos((t) => t.map((todo) => (todo.id === id ? { ...todo, completed } : todo)));
  };

  const deleteTodo = async (id) => {
    const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
    if (!res.ok) { setError('Failed to delete todo.'); return; }
    setTodos((t) => t.filter((todo) => todo.id !== id));
  };

  const remaining = todos.filter((t) => !t.completed).length;

  return (
    <main className="container">
      <h1>✅ PERN Todo</h1>
      <p className="subtitle">
        PostgreSQL · Express · React · Node — Final Portfolio Project
      </p>
      <ErrorBanner message={error} onDismiss={() => setError('')} />
      <TodoForm onAdd={addTodo} />
      <p className="meta">
        {loading ? 'Loading…' : `${todos.length} total · ${remaining} remaining`}
      </p>
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </main>
  );
}
