const express = require('express');
const { getTasks, createTask, updateTask, deleteTask } = require('../controllers/task.controller');

const router = express.Router();

/**
 * RESTful Architecture Route Mappings
 * Endpoint baseUrl: /api/tasks
 */

// Route to Fetch all tasks
router.get('/', getTasks);

// Route to Add a new task (Requires JSON body payload)
router.post('/', createTask);

// Route to Update an existing task's properties
router.put('/:id', updateTask);

// Route to Remove a task
router.delete('/:id', deleteTask);

module.exports = router;
