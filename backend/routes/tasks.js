const express = require('express');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const {
  getTasks,
  getTaskById,
  getTasksByUserId,
  addTask,
  updateTask,
  deleteTask
} = require('../mockData');

const router = express.Router();

// All task routes require authentication
router.use(authenticateToken);

// Get all tasks (admin sees all, users see only assigned)
router.get('/', (req, res) => {
  let tasks;

  if (req.user.isAdmin) {
    tasks = getTasks();
  } else {
    tasks = getTasksByUserId(req.user.id);
  }

  res.json({
    success: true,
    data: tasks,
    count: tasks.length
  });
});

// Get task by ID
router.get('/:id', (req, res) => {
  const task = getTaskById(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: 'Task not found'
    });
  }

  // Users can only see their assigned tasks
  if (!req.user.isAdmin && task.assignedUserId !== req.user.id) {
    return res.status(403).json({
      success: false,
      message: 'Access denied'
    });
  }

  res.json({
    success: true,
    data: task
  });
});

// Create new task
router.post('/', (req, res) => {
  const { title, description, assignedUserId, priority, dueDate } = req.body;

  if (!title) {
    return res.status(400).json({
      success: false,
      message: 'Title is required'
    });
  }

  // If user is not admin, assign task to themselves
  const assignedTo = req.user.isAdmin && assignedUserId ? assignedUserId : req.user.id;

  const newTask = addTask({
    title,
    description: description || '',
    assignedUserId: assignedTo,
    createdByUserId: req.user.id,
    priority: priority || 'medium',
    status: 'pending',
    dueDate: dueDate || null
  });

  res.status(201).json({
    success: true,
    data: newTask,
    message: 'Task created successfully'
  });
});

// Update task
router.put('/:id', (req, res) => {
  const task = getTaskById(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: 'Task not found'
    });
  }

  // Users can only update their own tasks (limited fields)
  if (!req.user.isAdmin && task.assignedUserId !== req.user.id) {
    return res.status(403).json({
      success: false,
      message: 'Access denied'
    });
  }

  const { title, description, assignedUserId, priority, dueDate, status } = req.body;

  const updates = {};
  if (title) updates.title = title;
  if (description !== undefined) updates.description = description;
  if (req.user.isAdmin && assignedUserId) updates.assignedUserId = assignedUserId;
  if (priority) updates.priority = priority;
  if (dueDate) updates.dueDate = dueDate;
  if (req.user.isAdmin && status) updates.status = status;

  const updatedTask = updateTask(req.params.id, updates);

  res.json({
    success: true,
    data: updatedTask,
    message: 'Task updated successfully'
  });
});

// Reassign task (admin only)
router.patch('/:id/reassign', requireAdmin, (req, res) => {
  const { assignedUserId } = req.body;

  if (!assignedUserId) {
    return res.status(400).json({
      success: false,
      message: 'assignedUserId is required'
    });
  }

  const task = getTaskById(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: 'Task not found'
    });
  }

  const updatedTask = updateTask(req.params.id, { assignedUserId });

  res.json({
    success: true,
    data: updatedTask,
    message: 'Task reassigned successfully'
  });
});

// Start task
router.post('/:id/start', (req, res) => {
  const task = getTaskById(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: 'Task not found'
    });
  }

  // Users can only start their assigned tasks
  if (!req.user.isAdmin && task.assignedUserId !== req.user.id) {
    return res.status(403).json({
      success: false,
      message: 'Access denied'
    });
  }

  if (task.status === 'completed') {
    return res.status(400).json({
      success: false,
      message: 'Cannot start a completed task'
    });
  }

  const updatedTask = updateTask(req.params.id, {
    status: 'in_progress',
    startedAt: new Date().toISOString()
  });

  res.json({
    success: true,
    data: updatedTask,
    message: 'Task started successfully'
  });
});

// Complete task
router.post('/:id/complete', (req, res) => {
  const task = getTaskById(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: 'Task not found'
    });
  }

  // Users can only complete their assigned tasks
  if (!req.user.isAdmin && task.assignedUserId !== req.user.id) {
    return res.status(403).json({
      success: false,
      message: 'Access denied'
    });
  }

  const updatedTask = updateTask(req.params.id, {
    status: 'completed',
    completedAt: new Date().toISOString()
  });

  res.json({
    success: true,
    data: updatedTask,
    message: 'Task completed successfully'
  });
});

// Delete task (admin only)
router.delete('/:id', requireAdmin, (req, res) => {
  const task = getTaskById(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: 'Task not found'
    });
  }

  const deleted = deleteTask(req.params.id);

  if (!deleted) {
    return res.status(404).json({
      success: false,
      message: 'Task not found'
    });
  }

  res.json({
    success: true,
    message: 'Task deleted successfully'
  });
});

module.exports = router;

