import { useState } from "react";
import "./TaskCard.css";

const TaskCard = ({
  task,
  onMoveTo,
  onDelete,
  columnNames,
  currentColumn,
  onDragStart,
  onDragEnd,
  draggable,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moveOpen, setMoveOpen] = useState(false);
  const moveOptions = columnNames.filter((col) => col !== currentColumn);

  return (
    <div
      className="kanban-taskcard"
      draggable={draggable}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
    >
      <span className="kanban-taskcard-title">{task.title}</span>
      <div className="kanban-taskcard-menu-trigger-wrapper">
        <button
          className="kanban-taskcard-btn kanban-taskcard-menu-trigger"
          onClick={() => {
            setMenuOpen((v) => !v);
            setMoveOpen(false);
          }}
          aria-label="Task menu"
        >
          &#8942;
        </button>
        {menuOpen && (
          <div className="kanban-taskcard-menu">
            <div
              className="kanban-taskcard-menu-item"
              onClick={() => setMoveOpen((m) => !m)}
            >
              Move to ▸
              {moveOpen && (
                <div className="kanban-taskcard-menu-sub">
                  {moveOptions.map((col) => (
                    <div
                      key={col}
                      className="kanban-taskcard-submenu-item"
                      onClick={() => {
                        setMenuOpen(false);
                        setMoveOpen(false);
                        onMoveTo(col);
                      }}
                    >
                      {col}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div
              className="kanban-taskcard-menu-item"
              onClick={() => {
                setMenuOpen(false);
                onDelete();
              }}
              style={{ color: "#e53935" }}
            >
              Delete
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
