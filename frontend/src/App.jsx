// App.jsx - Main application component
// Easy to modify: This is the main file that controls the app flow
// You can modify:
// - How data is loaded (line 14-23)
// - How tasks are added (line 25-35)
// - How tasks are updated (line 37-43)
// - How tasks are deleted (line 45-51)
// - The overall layout (line 58-85)

import { useEffect, useState } from 'react';
import { api } from './api';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskStats from './components/TaskStats';

export default function App() {
  // State management - Easy to modify: Add more state variables here if needed
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load tasks when app starts - Easy to modify: Change how tasks are loaded
  useEffect(() => {
    const loadTasks = async () => {
      try {
        setError('');
        const response = await api.get('/tasks');
        setTasks(response.data);
      } catch (err) {
        console.error('Error loading tasks:', err);
        setError('Failed to load tasks. Make sure the backend is running on http://127.0.0.1:5000');
      } finally {
        setLoading(false);
      }
    };
    loadTasks();
  }, []);

  // Add a new task - Easy to modify: Change validation or add more fields
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Task title cannot be empty');
      return;
    }

    try {
      setError('');
      const response = await api.post('/tasks', { title: title.trim() });
      setTasks((prev) => [...prev, response.data]);
      setTitle('');
    } catch (err) {
      console.error('Error adding task:', err);
      setError('Failed to add task. Please try again.');
    }
  };

  // Toggle task completion - Easy to modify: Add more update logic here
  const handleToggle = async (task) => {
    try {
      const response = await api.put(`/tasks/${task.id}`, { 
        completed: !task.completed 
      });
      setTasks((prev) => 
        prev.map((t) => (t.id === task.id ? response.data : t))
      );
    } catch (err) {
      console.error('Error updating task:', err);
      setError('Failed to update task. Please try again.');
    }
  };

  // Delete a task - Easy to modify: Add confirmation dialog here
  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error('Error deleting task:', err);
      setError('Failed to delete task. Please try again.');
    }
  };

  // Calculate statistics - Easy to modify: Add more statistics here
  const numCompleted = tasks.filter((t) => t.completed).length;
  const numTotal = tasks.length;

  // Main UI - Easy to modify: Change the layout or add more sections
  return (
    <div className="container">
      <div className="header">
        <div className="brand">Todo App</div>
        <div className="subtitle">A simple list to keep you focused</div>
      </div>

      <div className="panel">
        <TaskForm
          title={title}
          setTitle={setTitle}
          onSubmit={handleSubmit}
          error={error}
        />

        {loading ? (
          <div className="empty">
            <div className="loading-spinner"></div>
            <p>Loading tasks...</p>
          </div>
        ) : error && !tasks.length ? (
          <div className="empty error-state">
            <p>⚠️ {error}</p>
            <button 
              className="button retry-btn" 
              onClick={() => window.location.reload()}
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            <TaskList 
              tasks={tasks} 
              onToggle={handleToggle} 
              onDelete={handleDelete} 
            />
            <TaskStats total={numTotal} completed={numCompleted} />
          </>
        )}
      </div>
    </div>
  );
}
