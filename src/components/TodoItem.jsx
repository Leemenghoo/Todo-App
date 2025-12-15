// TodoItem.jsx
import { useState } from "react";

function TodoItem({ task, onEdit, onDelete, onDone, isCompleted }) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleSave = () => {
    if (editText.trim()) {
      onEdit(editText);
      setEditing(false);
    }
  };

  if (isCompleted) {
    return (
      <div className="task-item completed-task">
        <span className="task-text">{task.text}</span>
        <span className="group-label">{task.group}</span>
      </div>
    );
  }

  if (editing) {
    return (
      <div className="task-item editing">
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSave()}
          autoFocus
        />
        <button onClick={handleSave}>Save</button>
        <button onClick={() => setEditing(false)}>Cancel</button>
      </div>
    );
  }

  return (
    <div className="task-item">
      <input type="checkbox" onChange={onDone} />
      <span className="task-text">{task.text}</span>
      <div className="task-actions">
        <button onClick={() => setEditing(true)}>Edit</button>
        <button onClick={onDelete} className="del">
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
