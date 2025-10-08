import { useMemo } from 'react';
import { Todo } from './types';
import useLocalStorage from './hooks/useLocalStorage';
import AddTodoForm from './components/AddToDoForm';
import TodoList from './components/TodoList';
import { Container, Typography, Box, CssBaseline } from '@mui/material';

function App() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdAt: Date.now(),
      completedAt: null,
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed,
              completedAt: !todo.completed ? Date.now() : null,
            }
          : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const sortedTodos = useMemo(() => {
    return [...todos].sort((a, b) => {
      if (a.completed === b.completed) {
        return b.createdAt - a.createdAt;
      }
      return a.completed ? 1 : -1;
    });
  }, [todos]);

  return (
    <>
      <CssBaseline />
      <Container maxWidth="sm">
        <Box sx={{ my: 4, textAlign: 'center' }}>
          <Typography variant="h4" component="h1" gutterBottom color='#1976D2'>
            To-Do List
          </Typography>
        </Box>
        <AddTodoForm onAdd={addTodo} />
        <TodoList todos={sortedTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
      </Container>
    </>
  );
}

export default App;