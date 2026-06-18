import { useState } from 'react';

function TodoForm({ addTodo, editingTodo, updateTodo, setEditingTodo }) {

  const [input, setInput] = useState(editingTodo?.text || '');

  // Gestion de la soumission du formulaire
  const handleSubmit = (e) => {
    e.preventDefault(); // Empêche le rechargement de la page
    
    if (!input.trim()) return; // Évite les tâches vides

    if (editingTodo) {
      updateTodo(editingTodo.id, input);
    } else {
      addTodo(input);
    }

    setInput(''); // Réinitialise le champ
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        placeholder={editingTodo ? "Modifier la tâche..." : "Ajouter une tâche..."}
        value={input}
        onChange={(e) => setInput(e.target.value)} // Gestionnaire d'événement
        className="todo-input"
      />
      <button type="submit" className="todo-button">
        {editingTodo ? 'Modifier' : 'Ajouter'}
      </button>
      
      {/* Rendu conditionnel du bouton Annuler en mode édition */}
      {editingTodo && (
        <button type="button" onClick={() => setEditingTodo(null)} className="cancel-button">
          Annuler
        </button>
      )}
    </form>
  );
}

export default TodoForm;