import "./App.css";
import { useState, useEffect } from "react";
import Column from "./components/Column";

const TaskState = Object.freeze({
  TODO: "To Do",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
});

const COLUMN_NAMES = [TaskState.TODO, TaskState.IN_PROGRESS, TaskState.DONE];
const TASKS_STORAGE_KEY = "kanban_tasks";

const App = () => {
  const [tasks, setTasks] = useState(() => {
    const stored = localStorage.getItem(TASKS_STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        // fallback to empty if corrupted
      }
    }
    return {
      [TaskState.TODO]: [],
      [TaskState.IN_PROGRESS]: [],
      [TaskState.DONE]: [],
    };
  });
  const [newTask, setNewTask] = useState("");
  const [dragOverCol, setDragOverCol] = useState(null);

  const handleAddTask = () => {
    if (!newTask.trim()) return;
    setTasks((prev) => ({
      ...prev,
      [TaskState.TODO]: [
        ...prev[TaskState.TODO],
        { id: Date.now(), title: newTask },
      ],
    }));
    setNewTask("");
  };

  const handleMoveTask = (fromCol, toCol, taskId) => {
    setTasks((prev) => {
      const taskToMove = prev[fromCol].find((t) => t.id === taskId);
      if (!taskToMove) return prev;
      return {
        ...prev,
        [fromCol]: prev[fromCol].filter((t) => t.id !== taskId),
        [toCol]: [...prev[toCol], taskToMove],
      };
    });
  };

  const handleDeleteTask = (col, taskId) => {
    setTasks((prev) => ({
      ...prev,
      [col]: prev[col].filter((t) => t.id !== taskId),
    }));
  };

  // Drag and drop handlers
  const handleDropTask = (toCol) => (e) => {
    e.preventDefault();
    setDragOverCol(null);
    const data = e.dataTransfer.getData("text/plain");
    if (!data) return;
    const { id, from } = JSON.parse(data);
    if (from === toCol) return;
    setTasks((prev) => {
      const taskToMove = prev[from].find(
        (t) => t.id === id || t.id === Number(id)
      );
      if (!taskToMove) return prev;
      return {
        ...prev,
        [from]: prev[from].filter((t) => t.id !== id && t.id !== Number(id)),
        [toCol]: [...prev[toCol], taskToMove],
      };
    });
  };

  const handleDragOver = (col) => (e) => {
    e.preventDefault();
    setDragOverCol(col);
  };

  const handleDragLeave = () => {
    setDragOverCol(null);
  };

  useEffect(() => {
    localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div className="App">
      <div className="kanban-board-wrapper">
        <h1 className="kanban-board-title">Kanban Board</h1>
        <div className="kanban-board-input-row">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Add new task..."
            className="kanban-board-input"
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAddTask();
            }}
          />
          <button onClick={handleAddTask} className="kanban-board-add-btn">
            Add Task
          </button>
        </div>
        <div className="kanban-columns-row">
          {COLUMN_NAMES.map((col) => (
            <Column
              key={col}
              name={col}
              tasks={tasks[col]}
              columnNames={COLUMN_NAMES}
              onMoveTask={handleMoveTask}
              onDeleteTask={(taskId) => handleDeleteTask(col, taskId)}
              onDropTask={handleDropTask(col)}
              onDragOver={handleDragOver(col)}
              onDragLeave={handleDragLeave}
              highlight={dragOverCol === col}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
