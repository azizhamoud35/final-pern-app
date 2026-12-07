import { useState } from 'react';

export default function TodoForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const clean = title.trim();
    if (!clean || busy) return;
    setBusy(true);
    await onAdd(clean);
    setTitle('');
    setBusy(false);
  };

  return (
    <form onSubmit={submit} className="todo-form">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What needs to be done?"
        maxLength={200}
        aria-label="New todo title"
      />
      <button type="submit" disabled={busy || !title.trim()}>Add</button>
    </form>
  );
}
