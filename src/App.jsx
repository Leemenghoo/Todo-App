// App.jsx
import { useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import TodoList from "./components/TodoList.jsx";
import "./App.css";

function App() {
  const [groups, setGroups] = useState([]);
  const [currentView, setCurrentView] = useState("All Tasks");
  const [tasks, setTasks] = useState({});
  const [completedTasks, setCompletedTasks] = useState([]);
  const [searchText, setSearchText] = useState("");

  const addGroup = () => {
    const name = prompt("Enter Your Group Nane:");
    if (name && name.trim()) {
      const newGroup = name.trim();
      setGroups([...groups, newGroup]);
      if (groups.length === 0) {
        setCurrentView(newGroup);
      }
    }
  };

  const deleteGroup = (groupName) => {
    if (window.confirm(`Delete ${groupName}?`)) {
      setGroups(groups.filter((g) => g !== groupName));
      const newTasks = { ...tasks };
      delete newTasks[groupName];
      setTasks(newTasks);
      if (currentView === groupName) {
        setCurrentView("All Tasks");
      }
    }
  };

  const addTask = (group, text) => {
    const newTask = {
      id: Date.now(),
      text: text,
      group: group,
    };
    setTasks({
      ...tasks,
      [group]: [...(tasks[group] || []), newTask],
    });
  };

  const editTask = (group, taskId, newText) => {
    setTasks({
      ...tasks,
      [group]: tasks[group].map((t) =>
        t.id === taskId ? { ...t, text: newText } : t
      ),
    });
  };

  const deleteTask = (group, taskId) => {
    setTasks({
      ...tasks,
      [group]: tasks[group].filter((t) => t.id !== taskId),
    });
  };

  const doneTask = (group, taskId) => {
    const task = tasks[group].find((t) => t.id === taskId);
    if (task) {
      setCompletedTasks([
        ...completedTasks,
        { ...task, completedAt: new Date() },
      ]);
      deleteTask(group, taskId);
    }
  };

  const clearCompleted = () => {
    if (completedTasks.length > 0) {
      if (window.confirm("Clear all completed tasks?")) {
        setCompletedTasks([]);
      }
    }
  };

  const getAllTasks = () => {
    let all = [];
    Object.keys(tasks).forEach((group) => {
      all = [...all, ...tasks[group]];
    });
    return all;
  };

  const getFilteredTasks = (taskList) => {
    if (!searchText) return taskList;
    return taskList.filter((t) =>
      t.text.toLowerCase().includes(searchText.toLowerCase())
    );
  };

  let displayTasks = [];
  let isCompletedView = false;

  if (currentView === "All Tasks") {
    displayTasks = getFilteredTasks(getAllTasks());
  } else if (currentView === "Completed") {
    displayTasks = getFilteredTasks(completedTasks);
    isCompletedView = true;
  } else {
    displayTasks = getFilteredTasks(tasks[currentView] || []);
  }

  return (
    <div className="app">
      <Sidebar
        groups={groups}
        current={currentView}
        onSelect={setCurrentView}
        onAddGroup={addGroup}
        onDeleteGroup={deleteGroup}
      />
      <div className="main-content">
        <div className="header">
          <h1>{currentView}</h1>
          <div className="header-actions">
            {currentView === "Completed" && completedTasks.length > 0 && (
              <button className="clear-btn" onClick={clearCompleted}>
                Clear All
              </button>
            )}
            <input
              type="text"
              placeholder="search tasks..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="search-box"
            />
          </div>
        </div>
        <TodoList
          tasks={displayTasks}
          group={currentView}
          onAdd={addTask}
          onEdit={editTask}
          onDelete={deleteTask}
          onDone={doneTask}
          isCompleted={isCompletedView}
          showAdd={currentView !== "All Tasks" && currentView !== "Completed"}
          hasGroups={groups.length > 0}
        />
      </div>
    </div>
  );
}

export default App;
