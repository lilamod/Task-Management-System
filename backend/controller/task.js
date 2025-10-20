const Task = require("../models/task");

const createTask = async (req, res) => {
  const { project, title, description, status } = req.body;
  
  if (!title) {
    return res.status(400).json({ message: "Task title is required" });
  }

  const duplicateTask = await Task.findOne({ isDeleted: false, title, project });
  if (duplicateTask) {
    return res.status(400).json({ message: "A task with this title already exists in the project." });
  }

  try {
    const task = new Task({
      title,
      description,
      project,
      status,
    });
    
    await task.save();
    return res.status(201).json({ message: "Task created successfully", task });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const getTasksByProject = async (req, res) => {
  const { projectId } = req.query;
  
  if (!projectId) {
    return res.status(400).json({ message: "Project ID is required" });
  }

  try {
    const tasks = await Task.find({ project: projectId, isDeleted: false });
    return res.status(200).json({ tasks });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const getTaskById = async (req, res) => {
  const { id } = req.params;
  
  try {
    const task = await Task.findById(id);
    if (!task || task.isDeleted) {
      return res.status(404).json({ message: "Task not found" });
    }
    return res.status(200).json({ task });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const updateTask = async (req, res) => {
  const { id } = req.params;
  const { title, description, status } = req.body;

  try {
    const task = await Task.findById(id);

    if (!task || task.isDeleted) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (title) task.title = title;
    if (description) task.description = description;
    if (status) task.status = status;

    await task.save();
    return res.status(200).json({ message: "Task updated successfully", task });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const deleteTask = async (req, res) => {
  const { id } = req.params;

  try {
    const task = await Task.findById(id);

    if (!task || task.isDeleted) {
      return res.status(404).json({ message: "Task not found" });
    }

    task.isDeleted = true;
    await task.save();
    return res.status(200).json({ message: "Task deleted successfully" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createTask,
  getTasksByProject,
  getTaskById,
  updateTask,
  deleteTask,
};
