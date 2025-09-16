# Project Structure

```
kanban-board-app/
├── public/                # Static files (index.html, favicon, etc.)
├── src/
│   ├── components/        # Reusable React components
│   │   ├── Column.js      # Column component (To Do, In Progress, Done)
│   │   ├── TaskCard.js    # Task card component
│   │   ├── Column.css     # Styles for Column
│   │   └── TaskCard.css   # Styles for TaskCard
│   ├── App.js             # Main app logic and state
│   ├── App.css            # App-level styles
│   └── index.js           # React entry point
├── package.json           # Project metadata and dependencies
└── README.md              # Project overview and instructions
```

- All UI logic is in `src/`.
- Components are in `src/components/` for modularity and reuse.
- Styles are colocated with their components for maintainability.
- App state and persistence logic are in `App.js`.
