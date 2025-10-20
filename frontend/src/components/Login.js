import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../lib/api';  // Import from api.js
import { AuthContext } from '../AuthContext';
import { Button, TextField, Paper, Typography, Box } from '@mui/material';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { loginUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await login({ email, password });
      loginUser(res.token);  // Assuming backend returns a token
      navigate('/projects');  // Redirect to projects
    } catch (error) {
      console.error('Login error:', error);
      alert('Login failed');
    }
  };

  return (
    <Paper elevation={3} style={{ padding: 20, maxWidth: 400, margin: 'auto' }}>
      <Typography variant="h4">Log In</Typography>
      <form onSubmit={handleLogin}>
        <TextField label="Email" value={email} onChange={(e) => setEmail(e.target.value)} fullWidth margin="normal" />
        <TextField label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} fullWidth margin="normal" />
        <Button type="submit" variant="contained" color="primary">Log In</Button>
      </form>
      <Box mt={2}>
        <Button onClick={() => navigate('/signup')}>Don't have an account? Sign Up</Button>
      </Box>
    </Paper>
  );
}

export default Login;