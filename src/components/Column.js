import "./Column.css";
import TaskCard from "./TaskCard";

const Column = ({
  name,
  tasks,
  onMoveTask,
  onDeleteTask,
  columnNames,
  onDropTask,
  onDragOver,
  onDragLeave,
  highlight,
}) => (
  <div
    className={`kanban-column${highlight ? " highlight" : ""}`}
    onDrop={onDropTask}
    onDragOver={onDragOver}
    onDragLeave={onDragLeave}
  >
    <h2 className="kanban-column-title">{name}</h2>
    <div className="kanban-column-tasks">
      {tasks.length === 0 && (
        <div className="kanban-column-empty">No tasks</div>
      )}
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          columnNames={columnNames}
          currentColumn={name}
          onMoveTo={(toCol) => onMoveTask(name, toCol, task.id)}
          onDelete={() => onDeleteTask(task.id)}
          draggable
          onDragStart={(e) =>
            e.dataTransfer.setData(
              "text/plain",
              JSON.stringify({ id: task.id, from: name })
            )
          }
          onDragEnd={(e) => {}}
        />
      ))}
    </div>
  </div>
);

export default Column;
