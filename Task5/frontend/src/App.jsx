import React, { useState, useEffect } from 'react';
import './index.css';

// Central API Configuration pointing to our Express Backend
const API_URL = 'http://localhost:7000/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // ==========================================
  // 1. READ (GET)
  // ==========================================
  const fetchTasks = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Failed to fetch tasks');
      
      const data = await response.json();
      setTasks(data.data); // data.data contains the array from our Express controller
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching tasks:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Run GET on initial component mount
  useEffect(() => {
    fetchTasks();
  }, []);

  // ==========================================
  // 2. CREATE (POST)
  // ==========================================
  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title: newTaskTitle }),
      });

      if (!response.ok) throw new Error('Failed to create task');
      
      const data = await response.json();
      
      // Update UI optimistically by pushing the new task into state
      setTasks([data.data, ...tasks]);
      setNewTaskTitle(''); // Clear input
    } catch (err) {
      alert('Error creating task. Ensure backend is running.');
      console.error(err);
    }
  };

  // ==========================================
  // 3. UPDATE (PUT)
  // ==========================================
  const handleToggleComplete = async (taskId, currentStatus) => {
    // 1. Optimistically update UI instantly for premium UX feel
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !currentStatus } : task
    ));

    // 2. Send network request
    try {
      const response = await fetch(`${API_URL}/${taskId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ completed: !currentStatus }),
      });

      if (!response.ok) {
        throw new Error('Failed to update task');
      }
    } catch (err) {
      // Revert UI on failure
      alert('Network error updating task status.');
      setTasks(tasks.map(task => 
        task.id === taskId ? { ...task, completed: currentStatus } : task
      ));
    }
  };

  // ==========================================
  // 4. DELETE (DELETE)
  // ==========================================
  const handleDeleteTask = async (taskId) => {
    // Optimistic UI Removal
    const previousTasks = [...tasks];
    setTasks(tasks.filter(task => task.id !== taskId));

    try {
      const response = await fetch(`${API_URL}/${taskId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete task');
      }
    } catch (err) {
      alert('Network error deleting task.');
      setTasks(previousTasks); // Revert UI
    }
  };

  return (
    <div className="app-container">
      <header>
        <h1>REST API Integration</h1>
        <p className="subtitle">Level 3 Task 5: Full-Stack Vite + Express Architecture</p>
      </header>

      {/* CREATE FORM */}
      <form onSubmit={handleCreateTask} className="task-form">
        <input
          type="text"
          className="task-input"
          placeholder="What needs to be done?"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          required
        />
        <button type="submit" className="btn-add" disabled={!newTaskTitle.trim()}>
          Add Task
        </button>
      </form>

      {/* RENDER STATES */}
      {isLoading && <div className="loading-state">Connecting to Server Database...</div>}
      
      {error && !isLoading && (
        <div className="error-state">
          <strong>Backend Error:</strong> {error}. 
          <br/>Ensure your Node.js server (Port 7000) is running.
        </div>
      )}

      {!isLoading && !error && tasks.length === 0 && (
        <div className="empty-state">No tasks available in the database. Add one above!</div>
      )}

      {/* READ TASK LIST */}
      <div className="task-list">
        {tasks.map((task) => (
          <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
            <label className="task-content checkbox-container">
              <input
                type="checkbox"
                className="task-checkbox"
                checked={task.completed}
                onChange={() => handleToggleComplete(task.id, task.completed)}
              />
              <span className="task-title">{task.title}</span>
            </label>
            
            <button 
              onClick={() => handleDeleteTask(task.id)}
              className="btn-delete"
              aria-label="Delete task"
              title="Delete Task from Database"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
