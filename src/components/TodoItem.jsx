export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={todo.completed ? 'done' : ''}>
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id, !todo.completed)}
        />
        <span>{todo.title}</span>
      </label>
      <button className="delete" onClick={() => onDelete(todo.id)} aria-label={`Delete ${todo.title}`}>
        ✕
      </button>
    </li>
  );
}
