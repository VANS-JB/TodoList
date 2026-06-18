import { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  // 1. Initialisation du state avec une fonction (Lazy State Initialisation)
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  // State pour le filtre actif : 'all', 'active' ou 'completed'
  const [filter, setFilter] = useState('all');

  // State pour stocker la tâche en cours d'édition (null si aucune)
  const [editingTodo, setEditingTodo] = useState(null);

  // 2. Hook useEffect pour sauvegarder les changements dans le localStorage
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // 3. Fonctions de manipulation du State (CRUD)
  const addTodo = (text) => {
    const newTodo = {
      id: crypto.randomUUID(), // Génère un ID unique robuste
      text: text,
      completed: false
    };
    setTodos([...todos, newTodo]); // Immuabilité : on crée un nouveau tableau
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const updateTodo = (id, newText) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, text: newText } : todo
    ));
    setEditingTodo(null); // Quitter le mode édition
  };

  // 4. Filtrage des tâches
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true; // 'all'
  });

  // Calcul du nombre de tâches restantes
  const remainingTodos = todos.filter(todo => !todo.completed).length;

  return (
    <div className="todo-app">
      <h1>Ma Todo List</h1>
      
      {/* Formulaire : gère l'ajout ET la modification */}
      <TodoForm 
        addTodo={addTodo} 
        editingTodo={editingTodo} 
        updateTodo={updateTodo}
        setEditingTodo={setEditingTodo}
      />

      {/* Liste et Filtres */}
      <TodoList 
        todos={filteredTodos} 
        toggleTodo={toggleTodo} 
        deleteTodo={deleteTodo}
        setEditingTodo={setEditingTodo}
        filter={filter}
        setFilter={setFilter}
        remainingTodos={remainingTodos}
      />
    </div>
  );
}

export default App;