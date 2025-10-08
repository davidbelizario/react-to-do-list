
**Core Functionality:**
    * Add new to-do items.
    * Mark items as complete or incomplete.
    * Delete items.
    * Items persist across browser refreshes using `localStorage`.
    * Active to-dos are always displayed before completed ones.
    * Styled using **Material-UI (MUI)**.
    * Includes timestamps (`createdAt`, `completedAt`) for each item.


### 📂 Project Structure

The project follows a standard component-based architecture to keep the code organized and maintainable.

```
src/
├── components/
│   ├── AddTodoForm.tsx   # Form for adding new to-dos
│   ├── TodoItem.tsx      # Renders a single to-do item
│   └── TodoList.tsx      # Renders the list of to-dos
├── hooks/
│   └── useLocalStorage.ts # Custom hook to sync state with localStorage
├── types/
│   └── index.ts          # Centralized TypeScript types
├── App.tsx               # Main application component
├── App.test.tsx          # Tests for the main application
└── index.tsx             # Entry point
```

### 🚀 How to Run the Project

1.  **Clone the repository:**
    ```bash
    git clone <repo-url>
    cd simple-react-todo-list
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm start
    ```
