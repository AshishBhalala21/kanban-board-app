# Kanban Board App

A simple React-based Kanban board for task management, inspired by Trello. The app features three fixed columns (To Do, In Progress, Done), supports adding, moving, and deleting tasks, and persists your board in the browser using localStorage.

## Features
- **Three Columns:** To Do, In Progress, Done (fixed, cannot be changed)
- **Add Task:** Add a new task (title only) to the To Do column
- **Move Task:** Move tasks between columns using a modern 3-dot menu
- **Delete Task:** Delete any task from any column
- **Drag & Drop:** Move tasks between columns by dragging
- **Persistence:** All tasks are saved in your browser (localStorage)
- **Responsive UI:** Modern, scrollable columns and clean design

## Getting Started

### Prerequisites
- Node.js (v14 or newer recommended)
- npm (comes with Node.js)

### Installation
1. Clone this repository:
   ```bash
   git clone <repo-url>
   cd kanban-board-app
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the App
Start the development server:
```bash
npm start
```
Open [http://localhost:3000](http://localhost:3000) in your browser to use the Kanban board.

### Building for Production
To build the app for production:
```bash
npm run build
```
The optimized build will be in the `build/` folder.

## Project Structure
- `src/App.js` — Main application logic
- `src/components/Column.js` — Column component
- `src/components/TaskCard.js` — Task card component
- `src/components/*.css` — Component styles

## License
This project is for educational/demo purposes.
