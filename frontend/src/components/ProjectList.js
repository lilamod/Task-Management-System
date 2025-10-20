import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../AuthContext';
import { fetchProjects, createProject, updateProject, deleteProject } from '../lib/api';
import { Button, TextField, IconButton, Typography, Box, Grid, Card, CardContent, CardActions, Tooltip } from '@mui/material';
import { Delete as DeleteIcon, Edit as EditIcon, Visibility as ViewIcon } from '@mui/icons-material';
import { motion } from 'framer-motion';

function ProjectList() {
  const [projects, setProjects] = useState([]);
  const [newProject, setNewProject] = useState({ name: '', description: '' });
  const [editingProject, setEditingProject] = useState(null);
  const [editedProject, setEditedProject] = useState({ name: '', description: '' });
  const navigate = useNavigate();
  const { isAuthenticated } = useContext(AuthContext);

  useEffect(() => {
    if (isAuthenticated) {
      fetchProjectsData();
    }
  }, [isAuthenticated]);

  const fetchProjectsData = async () => {
    try {
      const data = await fetchProjects();
      setProjects(data.list);
    } catch (error) {
      console.error('Error fetching projects:', error);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newProject.name.trim()) return;
    try {
      await createProject(newProject);
      setNewProject({ name: '', description: '' });
      fetchProjectsData();
    } catch (error) {
      console.error('Error creating project:', error);
    }
  };

  const handleUpdate = async (id) => {
    try {
      await updateProject(id, editedProject);
      setEditingProject(null);
      fetchProjectsData();
    } catch (error) {
      console.error('Error updating project:', error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      await deleteProject(id);
      fetchProjectsData();
    } catch (error) {
      console.error('Error deleting project:', error);
    }
  };

  const startEditing = (project) => {
    setEditingProject(project._id);
    setEditedProject({ name: project.name, description: project.description });
  };

  return (
    <Box sx={{ backgroundColor: '#f3f5f7', minHeight: '100vh', p: 4 }}>
      <Typography variant="h3" fontWeight={700} textAlign="center" gutterBottom color="#1565c0">
        🗂️ Project Management Dashboard
      </Typography>

      {/* Create Project Section */}
      <Box
        component="form"
        onSubmit={handleCreate}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          maxWidth: 500,
          mx: 'auto',
          background: '#ffffff',
          borderRadius: 3,
          p: 3,
          mb: 5,
          boxShadow: '0px 4px 12px rgba(0,0,0,0.1)',
        }}
      >
        <TextField
          label="Project Name"
          value={newProject.name}
          onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
          fullWidth
          required
        />
        <TextField
          label="Description"
          value={newProject.description}
          onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
          fullWidth
          multiline
          rows={3}
        />
        <Button type="submit" variant="contained" color="primary" size="large" sx={{ borderRadius: 2 }}>
          ➕ Create Project
        </Button>
      </Box>

      {/* Projects Grid */}
      <Grid container spacing={3} justifyContent="center">
        {projects.map((project, index) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={project._id}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Card
                sx={{
                  borderRadius: 3,
                  boxShadow: '0 6px 16px rgba(0,0,0,0.1)',
                  background: '#fff',
                  transition: '0.3s',
                  '&:hover': { boxShadow: '0 8px 24px rgba(0,0,0,0.2)' },
                }}
              >
                <CardContent>
                  {editingProject === project._id ? (
                    <>
                      <TextField
                        label="Name"
                        value={editedProject.name}
                        onChange={(e) => setEditedProject({ ...editedProject, name: e.target.value })}
                        fullWidth
                        sx={{ mb: 1 }}
                      />
                      <TextField
                        label="Description"
                        value={editedProject.description}
                        onChange={(e) => setEditedProject({ ...editedProject, description: e.target.value })}
                        fullWidth
                        multiline
                        rows={2}
                      />
                    </>
                  ) : (
                    <>
                      <Typography variant="h6" fontWeight={600} gutterBottom color="#0d47a1">
                        {project.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {project.description || 'No description provided.'}
                      </Typography>
                      <Typography variant="caption" color="gray">
                        Created on: {new Date(project.createdAt).toLocaleDateString()}
                      </Typography>
                    </>
                  )}
                </CardContent>

                <CardActions sx={{ justifyContent: 'space-between', p: 2 }}>
                  {editingProject === project._id ? (
                    <Button
                      onClick={() => handleUpdate(project._id)}
                      variant="contained"
                      color="success"
                      size="small"
                    >
                      💾 Save
                    </Button>
                  ) : (
                    <>
                      <Tooltip title="View Board">
                        <IconButton color="primary" onClick={() => navigate(`/project/${project._id}`)}>
                          <ViewIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Edit Project">
                        <IconButton color="warning" onClick={() => startEditing(project)}>
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete Project">
                        <IconButton color="error" onClick={() => handleDelete(project._id)}>
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </>
                  )}
                </CardActions>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default ProjectList;