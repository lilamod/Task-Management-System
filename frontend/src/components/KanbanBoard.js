// __define-ocg__ Full robust KanbanBoard with Gemini AI integration using @dnd-kit
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  useDroppable,
} from '@dnd-kit/core';
import {
  useDraggable,
} from '@dnd-kit/core';
import {
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable';
import {
  Paper,
  Typography,
  Button,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Card,
  CardContent,
  IconButton,
  Tooltip,
  CircularProgress,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import '../App.css';

const COLUMN_CONFIG = [
  { id: 'todo', title: 'To Do' },
  { id: 'inprogress', title: 'In Progress' },
  { id: 'done', title: 'Done' },
];

// Droppable Column Component
function DroppableColumn({ id, title, children }) {
  const { setNodeRef } = useDroppable({ id });

  return (
    <div className="kanban-column" ref={setNodeRef}>
      <Typography variant="h6">{title}</Typography>
      {children}
    </div>
  );
}

// Draggable Task Component
function DraggableTask({ task, onDelete, onOpenQA }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task._id,
  });

  const style = {
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="task-card"
      variant="outlined"
    >
      <CardContent>
        <Typography variant="subtitle1" fontWeight="bold">
          {task.title}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          {task.description}
        </Typography>
        <div className="task-actions">
          <Tooltip title="Ask AI about this task">
            <IconButton size="small" onClick={() => onOpenQA(task)}>
              <QuestionAnswerIcon color="primary" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete task">
            <IconButton size="small" onClick={() => onDelete(task._id)}>
              <DeleteIcon color="error" />
            </IconButton>
          </Tooltip>
        </div>
      </CardContent>
    </Card>
  );
}

export default function KanbanBoard() {
  const { id } = useParams();
  const [tasks, setTasks] = useState([]);
  const [projectName, setProjectName] = useState('');
  const [loading, setLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [qaOpen, setQaOpen] = useState(false);
  const [qaTask, setQaTask] = useState(null);
  const [qaQuestion, setQaQuestion] = useState('');
  const [qaAnswer, setQaAnswer] = useState('');
  const [varOcg, setVarOcg] = useState({
    title: '',
    description: '',
    status: 'todo',
  });

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Fetch project + tasks on mount
  useEffect(() => {
    if (id) {
      loadProject();
      loadTasks();
    }
  }, [id]);

  async function loadProject() {
    try {
      const res = await axios.post(`http://localhost:4000/api/project/get/${id}`);
      setProjectName(res.data.ProjectDetails?.name || '');
    } catch (err) {
      console.error('Error fetching project:', err);
    }
  }

  async function loadTasks() {
    try {
      const res = await axios.post(
        `http://localhost:4000/api/task/group-by-project?projectId=${id}`
      );
      const fetched = Array.isArray(res.data.tasks) ? res.data.tasks : [];
      const normalized = fetched.map((t) => ({
        ...t,
        status: normalizeStatus(t.status),
      }));
      setTasks(normalized);
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setTasks([]);
    }
  }

  const normalizeStatus = (status) => {
    if (!status) return 'todo';
    const s = status.toLowerCase().replace(/\s/g, '');
    if (!['todo', 'inprogress', 'done'].includes(s)) return 'todo';
    return s;
  };

  async function handleCreateTask() {
    if (!varOcg.title.trim()) return alert('Task title is required.');
    try {
      const payload = { ...varOcg, project: id };
      await axios.post('http://localhost:4000/api/task/create', payload);
      setDialogOpen(false);
      setVarOcg({ title: '', description: '', status: 'todo' });
      loadTasks();
    } catch (err) {
      console.error('Error creating task:', err);
    }
  }

  async function handleDeleteTask(taskId) {
    try {
      await axios.post(`http://localhost:4000/api/task/delete/${taskId}`);
      loadTasks();
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  }

  function handleDragEnd(event) {
    const { active, over } = event;
    if (!over) return;

    const taskId = active.id;
    const newStatus = over.id;

    const taskIndex = tasks.findIndex((t) => t._id === taskId);
    if (taskIndex === -1 || tasks[taskIndex].status === newStatus) return;

    // Update state optimistically
    const updatedTasks = [...tasks];
    updatedTasks[taskIndex].status = newStatus;
    setTasks(updatedTasks);

    // Call API
    axios.post(
      `http://localhost:4000/api/task/update/${taskId}`,
      { status: newStatus }
    ).catch((err) => {
      console.error('Error updating task:', err);
      // Revert on error
      updatedTasks[taskIndex].status = tasks[taskIndex].status;
      setTasks([...updatedTasks]);
    });
  }

  async function handleSummarize() {
    if (!tasks.length) return alert('No tasks available.');
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:4000/api/ai/summarize', {
        tasks,
      });
      alert(`🧠 AI Summary:\n\n${res.data.summary || 'No summary returned.'}`);
    } catch (err) {
      console.error('AI summarize error:', err);
      alert('AI summary failed.');
    }
    setLoading(false);
  }

  function openQADialog(task) {
    setQaTask(task);
    setQaQuestion('');
    setQaAnswer('');
    setQaOpen(true);
  }

  async function handleAskAI() {
    if (!qaTask || !qaQuestion.trim()) return alert('Enter a question.');
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:4000/api/ai/answer', {
        task: qaTask,
        question: qaQuestion,
      });
      setQaAnswer(res.data.answer || 'No answer.');
    } catch (err) {
      console.error('AI question error:', err);
      setQaAnswer('Failed to get answer.');
    }
    setLoading(false);
  }

  const grouped = COLUMN_CONFIG.reduce((acc, c) => {
    acc[c.id] = tasks.filter((t) => t.status === c.id);
    return acc;
  }, {});

  return (
    <div className="kanban-container">
      <div className="kanban-header">
        <Typography variant="h4">
          Project {projectName} – Kanban Board
        </Typography>
        <div style={{ display: 'flex', gap: 10 }}>
          <Button
            variant="contained"
            color="secondary"
            startIcon={<SmartToyIcon />}
            disabled={loading}
            onClick={handleSummarize}
          >
            {loading ? <CircularProgress size={20} /> : 'Summarize'}
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={() => setDialogOpen(true)}
          >
            + Add Task
          </Button>
        </div>
      </div>

      {/* Kanban Board */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <div className="kanban-board">
          {COLUMN_CONFIG.map((col) => (
            <DroppableColumn key={col.id} id={col.id} title={col.title}>
              {grouped[col.id]?.map((t) => (
                <DraggableTask
                  key={t._id}
                  task={t}
                  onDelete={handleDeleteTask}
                  onOpenQA={openQADialog}
                />
              ))}
            </DroppableColumn>
          ))}
        </div>
      </DndContext>

      {/* Create Task Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
        <DialogTitle>Add Task</DialogTitle>
        <DialogContent>
          <TextField
            label="Title"
            value={varOcg.title}
            onChange={(e) =>
              setVarOcg({ ...varOcg, title: e.target.value })
            }
            fullWidth
            margin="normal"
          />
          <TextField
            label="Description"
            value={varOcg.description}
            onChange={(e) =>
              setVarOcg({ ...varOcg, description: e.target.value })
            }
            fullWidth
            margin="normal"
            multiline
            rows={3}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleCreateTask} color="primary">
            Create
          </Button>
        </DialogActions>
      </Dialog>

      {/* Ask AI Dialog */}
      <Dialog open={qaOpen} onClose={() => setQaOpen(false)}>
        <DialogTitle>
          Ask Gemini AI about: {qaTask?.title || 'Task'}
        </DialogTitle>
        <DialogContent>
          <TextField
            label="Your Question"
            value={qaQuestion}
            onChange={(e) => setQaQuestion(e.target.value)}
            fullWidth
            margin="normal"
            multiline
            rows={3}
          />
          {qaAnswer && (
            <Paper sx={{ p: 2, mt: 2 }}>
              <Typography variant="subtitle2">Answer:</Typography>
              <Typography variant="body2">{qaAnswer}</Typography>
            </Paper>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setQaOpen(false)}>Close</Button>
          <Button onClick={handleAskAI} disabled={loading} color="primary">
            {loading ? <CircularProgress size={20} /> : 'Ask'}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}