# Architecture

## Chosen Architectural Pattern
- **Component-based architecture (React):**
  - UI is broken into reusable, isolated components.
  - State is managed at the top-level (`App.js`) and passed down via props.

## Component Hierarchy Diagram

```
App
└── kanban-board-wrapper
    └── kanban-columns-row
        ├── Column (To Do)
        │   └── TaskCard (for each task)
        ├── Column (In Progress)
        │   └── TaskCard (for each task)
        └── Column (Done)
            └── TaskCard (for each task)
```

## State Management
- **State Location:**
  - All tasks are stored in the `App` component's state as an object with keys for each column.
  - State is updated via handler functions and persisted to `localStorage`.
- **Props Down, Events Up:**
  - Columns and TaskCards receive data and callbacks via props.
  - Task actions (move, delete) trigger callbacks to update state in `App`.

## Drag-and-Drop Implementation
- **Why this approach?**
  - **No external libraries:** The assignment restricts use of drag-drop libraries, so native HTML5 drag-and-drop is used.
  - **Simplicity:** Native drag-and-drop is sufficient for moving tasks between columns in a small app.
  - **Accessibility:** Buttons are also provided for moving tasks, ensuring keyboard accessibility.
- **How it works:**
  - Each `TaskCard` is draggable. On drag, the card's data is set in the drag event.
  - Each `Column` is a drop target. On drop, the task is moved to the new column via state update.
