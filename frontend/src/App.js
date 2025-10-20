import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './AuthContext';  // Ensure AuthContext is imported if needed
import ProjectList from './components/ProjectList';
import KanbanBoard from './components/KanbanBoard';
import Login from './components/Login';
import Signup from './components/Signup';

function App() {
  return (
    <AuthProvider>  {/* This must wrap everything that uses AuthContext */}
      <Router>
        <div style={{ padding: 20 }}>
          <Routes>
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Navigate to="/signup" />} />
            <Route path="/projects" element={<ProtectedRoute component={ProjectList} />} />
            <Route path="/project/:id" element={<ProtectedRoute component={KanbanBoard} />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

function ProtectedRoute({ component: Component }) {
  const { isAuthenticated } = React.useContext(AuthContext);  // Use React.useContext for consistency
  return isAuthenticated ? <Component /> : <Navigate to="/login" />;
}

export default App;