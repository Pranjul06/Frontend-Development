/**
 * Temporary In-Memory Data Store for the REST API
 * In a production app, this would be replaced with a database schema (MongoDB/PostgreSQL).
 */

// Initial Seed Data
let tasks = [
    {
        id: '1',
        title: 'Complete React Frontend Structure',
        completed: false,
        createdAt: new Date().toISOString()
    },
    {
        id: '2',
        title: 'Connect API to Database Layer',
        completed: true,
        createdAt: new Date(Date.now() - 86400000).toISOString() // 1 day ago
    }
];

// Helper to generate unique IDs
const generateId = () => Math.random().toString(36).substr(2, 9);

// ==========================================
// CRUD OPERATIONS LOGIC
// ==========================================

const getAllTasks = () => {
    // Return all tasks sorted by newest first
    return [...tasks].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

const getTaskById = (id) => {
    return tasks.find(t => t.id === id);
};

const createTask = (title) => {
    const newTask = {
        id: generateId(),
        title,
        completed: false,
        createdAt: new Date().toISOString()
    };
    tasks.push(newTask);
    return newTask;
};

const updateTask = (id, updates) => {
    const taskIndex = tasks.findIndex(t => t.id === id);
    if (taskIndex === -1) return null; // Not found

    // Merge updates, keeping id and createdAt completely immutable
    tasks[taskIndex] = {
        ...tasks[taskIndex],
        ...updates,
        id: tasks[taskIndex].id,
        createdAt: tasks[taskIndex].createdAt 
    };

    return tasks[taskIndex];
};

const deleteTask = (id) => {
    const taskIndex = tasks.findIndex(t => t.id === id);
    if (taskIndex === -1) return false;

    // Splice removes it from array
    tasks.splice(taskIndex, 1);
    return true;
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};
