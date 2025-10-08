// src/components/TodoList.tsx

import React from 'react';
import { Todo } from '../types';
import TodoItem from './ToDoItem';
import { List, Box, Typography } from '@mui/material';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onToggle, onDelete }) => {
  if (todos.length === 0) {
    return (
      <Box textAlign="center" my={4}>
        <Typography variant="h6" color="text.secondary">
          Your to-do list is empty!
        </Typography>
      </Box>
    );
  }

  return (
    <List>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </List>
  );
};

export default TodoList;