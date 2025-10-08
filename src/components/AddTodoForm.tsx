import React, { useState } from 'react';
import { TextField, Button, Box } from '@mui/material';

interface AddTodoFormProps {
  onAdd: (text: string) => void;
}

const AddTodoForm: React.FC<AddTodoFormProps> = ({ onAdd }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim());
      setText('');
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 1, mb: 3 }}>
      <TextField
        label="New To-Do"
        variant="outlined"
        value={text}
        onChange={(e) => setText(e.target.value)}
        fullWidth
        autoFocus
      />
      <Button type="submit" variant="contained" color="primary" sx={{ whiteSpace: 'nowrap' }}>
        Add To-Do
      </Button>
    </Box>
  );
};

export default AddTodoForm;