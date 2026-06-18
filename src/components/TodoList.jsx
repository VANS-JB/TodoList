import TodoItem from './TodoItem';

function TodoList({ todos, toggleTodo, deleteTodo, setEditingTodo, filter, setFilter, remainingTodos }) {
  return (
    <div className="todo-list-container">
      {/* Boutons de Filtrage */}
      <div className="filter-buttons">
        <button 
          className={filter === 'all' ? 'active' : ''} 
          onClick={() => setFilter('all')}
        >
          Toutes
        </button>
        <button 
          className={filter === 'active' ? 'active' : ''} 
          onClick={() => setFilter('active')}
        >
          En cours
        </button>
        <button 
          className={filter === 'completed' ? 'active' : ''} 
          onClick={() => setFilter('completed')}
        >
          Terminées
        </button>
      </div>

      {/* Rendu de liste avec map() */}
      <ul className="todo-list">
        {todos.length === 0 ? (
          <p className="empty-message">Aucune tâche trouvée.</p>
        ) : (
          todos.map((todo) => (
            <TodoItem
              key={todo.id} // Clé obligatoire pour React
              todo={todo}
              toggleTodo={toggleTodo}
              deleteTodo={deleteTodo}
              setEditingTodo={setEditingTodo}
            />
          ))
        )}
      </ul>

      {/* Compteur de tâches restantes */}
      <div className="todo-footer">
        <span>{remainingTodos} tâche(s) restante(s)</span>
      </div>
    </div>
  );
}

export default TodoList;