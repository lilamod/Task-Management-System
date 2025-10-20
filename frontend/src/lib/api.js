import axios from 'axios';

const API_BASE_URL = 'http://localhost:4000/api';

// Function to set auth header from localStorage token
const setAuthHeader = () => {
  const token = localStorage.getItem('token');  // Get token from localStorage
  if (token) {
    axios.defaults.headers['x-access-token'] = token;  // Set token in headers
  } else {
    delete axios.defaults.headers['x-access-token'];  // Remove token if none
  }
};

// Call this function to ensure the token is set in headers before making any API requests
setAuthHeader();

// Auth API
export const signup = async (userData) => {
  try {
    const res = await axios.post(`${API_BASE_URL}/auth/signup`, userData);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const login = async (userData) => {
  try {
    const res = await axios.post(`${API_BASE_URL}/auth/signin`, userData);
    const token = res.data.token;  // Assuming the response contains the token
    setAuthToken(token);  // Store the token in localStorage and set the header
    return res.data;
  } catch (error) {
    throw error;
  }
};

// Projects API
export const fetchProjects = async () => {
  try {
    const res = await axios.post(`${API_BASE_URL}/project/list`);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const createProject = async (projectData) => {
  try {
    const res = await axios.post(`${API_BASE_URL}/project/create`, projectData);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const updateProject = async (id, projectData) => {
  try {
    const res = await axios.post(`${API_BASE_URL}/project/update/${id}`, projectData);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const deleteProject = async (id) => {
  try {
    await axios.post(`${API_BASE_URL}/project/delete/${id}`);
  } catch (error) {
    throw error;
  }
};

// Tasks API
export const fetchTasks = async (projectId) => {
  try {
    const res = await axios.post(`${API_BASE_URL}/tasks?projectId=${projectId}`);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const createTask = async (taskData) => {
  try {
    const res = await axios.post(`${API_BASE_URL}/tasks`, taskData);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const updateTask = async (id, taskData) => {
  try {
    const res = await axios.post(`${API_BASE_URL}/tasks/${id}`, taskData);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const deleteTask = async (id) => {
  try {
    await axios.post(`${API_BASE_URL}/tasks/${id}`);
  } catch (error) {
    throw error;
  }
};

export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('x-access-token', token);
    setAuthHeader();  
  } else {
    localStorage.removeItem('x-access-token');
    setAuthHeader(); 
  }
};
