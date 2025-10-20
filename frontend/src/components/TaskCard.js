import React from 'react';
import { Card, CardContent, Typography, IconButton } from '@mui/material';
import { Delete as DeleteIcon } from '@mui/icons-material';

function TaskCard({ task, onDelete }) {
  return (
    <Card style={{ margin: 10, boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
      <CardContent>
        <Typography variant="h6">{task.title}</Typography>
        <Typography>{task.description}</Typography>
        <Typography variant="body2">Status: {task.status}</Typography>
      </CardContent>
      <IconButton onClick={() => onDelete(task._id)} color="error" style={{ position: 'absolute', top: 10, right: 10 }}>
        <DeleteIcon />
      </IconButton>
    </Card>
  );
}

export default TaskCard;