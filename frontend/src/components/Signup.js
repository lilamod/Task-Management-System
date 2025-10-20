import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { signup } from '../lib/api';  // Import from api.js
import { AuthContext } from '../AuthContext';  // Ensure the path is correct (e.g., '../AuthContext')
import { Button, TextField, Paper, Typography, Box } from '@mui/material';

function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { loginUser } = useContext(AuthContext);  // This should now work if the provider is set
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await signup({ email, password });
      loginUser(res.token);  // Assuming backend returns a token
      navigate('/projects');  // Redirect to projects after signup
    } catch (error) {
      console.error('Signup error:', error);
      alert('Signup failed');
    }
  };

  return (
    <Paper elevation={3} style={{ padding: 20, maxWidth: 400, margin: 'auto' }}>
      <Typography variant="h4">Sign Up</Typography>
      <form onSubmit={handleSignup}>
        <TextField label="Email" value={email} onChange={(e) => setEmail(e.target.value)} fullWidth margin="normal" />
        <TextField label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} fullWidth margin="normal" />
        <Button type="submit" variant="contained" color="primary">Sign Up</Button>
      </form>
      <Box mt={2}>
        <Button onClick={() => navigate('/login')}>Already have an account? Log In</Button>
      </Box>
    </Paper>
  );
}

export default Signup;