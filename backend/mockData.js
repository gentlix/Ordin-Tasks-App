// Mock data for development (will be replaced with database later)

let users = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@taskmanager.com',
    password: 'admin', // In production, this will be hashed
    isAdmin: true,
    status: 'active',
    createdAt: new Date('2024-01-01').toISOString(),
    updatedAt: new Date('2024-01-01').toISOString()
  },
  {
    id: '2',
    name: 'Şerban - Claudiu Bistriceanu',
    email: 'serban@example.com',
    password: 'user123',
    isAdmin: true,
    status: 'active',
    createdAt: new Date('2024-01-15').toISOString(),
    updatedAt: new Date('2024-01-15').toISOString()
  },
  {
    id: '3',
    name: 'Abdul Rehman',
    email: 'abdulrehmancs17@gmail.com',
    password: 'user123',
    isAdmin: false,
    status: 'active',
    createdAt: new Date('2024-02-01').toISOString(),
    updatedAt: new Date('2024-02-01').toISOString()
  },
  {
    id: '4',
    name: 'Gentle Dev',
    email: 'bylava995@gmail.com',
    password: 'user123',
    isAdmin: false,
    status: 'active',
    createdAt: new Date('2024-02-05').toISOString(),
    updatedAt: new Date('2024-02-05').toISOString()
  },
  {
    id: '5',
    name: 'Charlie Michael\'s',
    email: 'charlie@example.com',
    password: 'user123',
    isAdmin: false,
    status: 'active',
    createdAt: new Date('2024-02-10').toISOString(),
    updatedAt: new Date('2024-02-10').toISOString()
  }
];

let tasks = [
  {
    id: '1',
    title: 'Create an android app',
    description: 'Build a React Native task management application',
    assignedUserId: '2',
    createdByUserId: '1',
    priority: 'medium',
    status: 'in_progress',
    dueDate: new Date('2024-12-31').toISOString(),
    createdAt: new Date('2024-11-27T05:50:00').toISOString(),
    updatedAt: new Date('2024-12-03T01:58:00').toISOString(),
    startedAt: new Date('2024-12-03T01:58:00').toISOString(),
    completedAt: null
  }
];

// Helper functions to manage mock data
const getUsers = () => users;
const getUserById = (id) => users.find(u => u.id === id);
const getUserByEmail = (email) => users.find(u => u.email === email);
const addUser = (user) => {
  const newUser = {
    ...user,
    id: String(users.length + 1),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  users.push(newUser);
  return newUser;
};
const updateUser = (id, updates) => {
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return null;
  users[index] = { ...users[index], ...updates, updatedAt: new Date().toISOString() };
  return users[index];
};
const deleteUser = (id) => {
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return false;
  users.splice(index, 1);
  return true;
};

const getTasks = () => tasks;
const getTaskById = (id) => tasks.find(t => t.id === id);
const getTasksByUserId = (userId) => tasks.filter(t => t.assignedUserId === userId);
const addTask = (task) => {
  const newTask = {
    ...task,
    id: String(tasks.length + 1),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    startedAt: null,
    completedAt: null
  };
  tasks.push(newTask);
  return newTask;
};
const updateTask = (id, updates) => {
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) return null;
  tasks[index] = { ...tasks[index], ...updates, updatedAt: new Date().toISOString() };
  return tasks[index];
};
const deleteTask = (id) => {
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) return false;
  tasks.splice(index, 1);
  return true;
};

module.exports = {
  // Users
  getUsers,
  getUserById,
  getUserByEmail,
  addUser,
  updateUser,
  deleteUser,
  // Tasks
  getTasks,
  getTaskById,
  getTasksByUserId,
  addTask,
  updateTask,
  deleteTask
};

