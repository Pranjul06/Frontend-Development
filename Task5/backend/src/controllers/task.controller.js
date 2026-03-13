const dataStore = require('../utils/dataStore');

// GET /api/tasks
const getTasks = (req, res) => {
    try {
        const tasks = dataStore.getAllTasks();
        res.status(200).json({ success: true, count: tasks.length, data: tasks });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error retrieving tasks.' });
    }
};

// POST /api/tasks
const createTask = (req, res) => {
    try {
        const { title } = req.body;

        if (!title || title.trim() === '') {
            return res.status(400).json({ success: false, message: 'Task title is required.' });
        }

        const newTask = dataStore.createTask(title.trim());
        
        console.log(`[API] Created Task ID: ${newTask.id}`);
        res.status(201).json({ success: true, data: newTask });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error creating task.' });
    }
};

// PUT /api/tasks/:id
const updateTask = (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const updatedTask = dataStore.updateTask(id, updates);

        if (!updatedTask) {
            return res.status(404).json({ success: false, message: `Task not found with ID ${id}` });
        }

        console.log(`[API] Updated Task ID: ${id}`);
        res.status(200).json({ success: true, data: updatedTask });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error updating task.' });
    }
};

// DELETE /api/tasks/:id
const deleteTask = (req, res) => {
    try {
        const { id } = req.params;
        const deleted = dataStore.deleteTask(id);

        if (!deleted) {
            return res.status(404).json({ success: false, message: `Task not found with ID ${id}` });
        }

        console.log(`[API] Deleted Task ID: ${id}`);
        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error deleting task.' });
    }
};

module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask
};
