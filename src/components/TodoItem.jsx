import { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

function TodoItem({ todo, deleteTodo, toggleComplete, editTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.title);

  const saveEdit = () => {
    editTodo(todo.id, text);
    setIsEditing(false);
  };

  return (
    <li
      className={`todo-item ${todo.completed ? "completed" : ""} priority-${
        todo.priority
      }`}
    >
      <label className="todo-label">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleComplete(todo.id)}
        />
        {isEditing ? (
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <span>{todo.title}</span>
        )}
      </label>

      <div className="actions">
        {isEditing ? (
          <button onClick={saveEdit}>Save</button>
        ) : (
          <button onClick={() => setIsEditing(true)}>
            <FaEdit />
          </button>
        )}
        <button onClick={() => deleteTodo(todo.id)}>
          <FaTrash />
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
