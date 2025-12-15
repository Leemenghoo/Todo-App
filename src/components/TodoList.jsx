// TodoList.jsx
import { useState } from "react";
import TodoItem from "./TodoItem";

function TodoList({
  tasks,
  group,
  onAdd,
  onEdit,
  onDelete,
  onDone,
  isCompleted,
  showAdd,
  hasGroups,
}) {
  const [newTaskText, setNewTaskText] = useState("");

  const handleAdd = () => {
    if (newTaskText.trim()) {
      onAdd(group, newTaskText);
      setNewTaskText("");
    }
  };

  if (!hasGroups && !isCompleted) {
    return (
      <div className="empty-state">
        <h2>👋 Welcome!</h2>
        <p>Create your first group to get started</p>
        <p className="hint">Click "Add Group" in the sidebar</p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {showAdd && (
        <div className="add-task">
          <input
            className="search-box-input"
            type="text"
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            placeholder="What needs to be done?"
            onKeyPress={(e) => e.key === "Enter" && handleAdd()}
          />
          <button onClick={handleAdd}>Add</button>
        </div>
      )}

      <div className="tasks">
        {tasks.length === 0 ? (
          <p className="empty-msg">No tasks here yet</p>
        ) : (
          tasks.map((task) => (
            <TodoItem
              key={task.id}
              task={task}
              onEdit={(newText) => onEdit(task.group, task.id, newText)}
              onDelete={() => onDelete(task.group, task.id)}
              onDone={() => onDone(task.group, task.id)}
              isCompleted={isCompleted}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default TodoList;
