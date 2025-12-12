const express = require('express');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const {
  getUsers,
  getUserById,
  addUser,
  updateUser,
  deleteUser
} = require('../mockData');

const router = express.Router();

// All user routes require authentication and admin access
router.use(authenticateToken);
router.use(requireAdmin);

// Get all users
router.get('/', (req, res) => {
  const users = getUsers().map(user => {
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  });

  res.json({
    success: true,
    data: users,
    count: users.length
  });
});

// Get user by ID
router.get('/:id', (req, res) => {
  const user = getUserById(req.params.id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  const { password, ...userWithoutPassword } = user;

  res.json({
    success: true,
    data: userWithoutPassword
  });
});

// Create new user
router.post('/', (req, res) => {
  const { name, email, password, isAdmin } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Name, email, and password are required'
    });
  }

  // Check if email already exists
  const { getUserByEmail } = require('../mockData');
  const existingUser = getUserByEmail(email);
  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: 'Email already exists'
    });
  }

  const newUser = addUser({
    name,
    email,
    password, // In production, hash this
    isAdmin: isAdmin || false,
    status: 'active'
  });

  const { password: _, ...userWithoutPassword } = newUser;

  res.status(201).json({
    success: true,
    data: userWithoutPassword,
    message: 'User created successfully'
  });
});

// Update user
router.put('/:id', (req, res) => {
  const { name, email, password, isAdmin, status } = req.body;

  const user = getUserById(req.params.id);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  // Check if email is being changed and if it already exists
  if (email && email !== user.email) {
    const { getUserByEmail } = require('../mockData');
    const existingUser = getUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email already exists'
      });
    }
  }

  const updates = {};
  if (name) updates.name = name;
  if (email) updates.email = email;
  if (password) updates.password = password; // In production, hash this
  if (typeof isAdmin === 'boolean') updates.isAdmin = isAdmin;
  if (status) updates.status = status;

  const updatedUser = updateUser(req.params.id, updates);

  if (!updatedUser) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  const { password: _, ...userWithoutPassword } = updatedUser;

  res.json({
    success: true,
    data: userWithoutPassword,
    message: 'User updated successfully'
  });
});

// Promote user to admin
router.patch('/:id/promote', (req, res) => {
  const user = getUserById(req.params.id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  const updatedUser = updateUser(req.params.id, { isAdmin: true });

  const { password: _, ...userWithoutPassword } = updatedUser;

  res.json({
    success: true,
    data: userWithoutPassword,
    message: 'User promoted to admin successfully'
  });
});

// Delete user
router.delete('/:id', (req, res) => {
  const user = getUserById(req.params.id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  // Prevent deleting yourself
  if (user.id === req.user.id) {
    return res.status(400).json({
      success: false,
      message: 'Cannot delete your own account'
    });
  }

  const deleted = deleteUser(req.params.id);

  if (!deleted) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  res.json({
    success: true,
    message: 'User deleted successfully'
  });
});

module.exports = router;

