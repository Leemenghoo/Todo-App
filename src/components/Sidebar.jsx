// Sidebar.jsx
function Sidebar({ groups, current, onSelect, onAddGroup, onDeleteGroup }) {
  return (
    <div className="sidebar">
      <h2>My Tasks</h2>
      <div className="menu">
        <div
          className={current === "All Tasks" ? "menu-item active" : "menu-item"}
          onClick={() => onSelect("All Tasks")}
        >
          All Tasks
        </div>
        <div
          className={current === "Completed" ? "menu-item active" : "menu-item"}
          onClick={() => onSelect("Completed")}
        >
          Completed
        </div>
      </div>

      <div className="groups-section">
        <h3>Groups</h3>
        {groups.length === 0 ? (
          <p className="no-groups">No groups yet</p>
        ) : (
          groups.map((g) => (
            <div key={g} className="group-item">
              <div
                className={current === g ? "group-name active" : "group-name"}
                onClick={() => onSelect(g)}
              >
                {g}
              </div>
              <button className="delete-btn" onClick={() => onDeleteGroup(g)}>
                ×
              </button>
            </div>
          ))
        )}
        <button className="add-group-btn" onClick={onAddGroup}>
          + Add Group
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
