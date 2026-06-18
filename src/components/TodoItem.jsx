function TodoItem({ todo, toggleTodo, deleteTodo, setEditingTodo }) {
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-item-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)} // Communication descendante/ascendante
        />
        <span className="todo-text">{todo.text}</span>
      </div>
      
      <div className="todo-actions">
        <button onClick={() => setEditingTodo(todo)} className="edit-btn">
          Modifier
        </button>
        <button onClick={() => deleteTodo(todo.id)} className="delete-btn">
          Supprimer
        </button>
      </div>
    </li>
  );
}

export default TodoItem;