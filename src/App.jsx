import { useState, useEffect } from 'react';
import Header from './components/Header';
import AddTaskForm from './components/AddTaskForm';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';
import Modal from './components/Modal';
import EditTaskForm from './components/EditTaskForm';
import { taskApi } from './api/taskApi';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch tasks on component mount
  useEffect(() => {
    fetchTasks();
  }, []);

  // Filter tasks when filter or tasks change
  useEffect(() => {
    let filtered = [...tasks];

    if (filter === 'pending') {
      filtered = filtered.filter(task => !task.completed);
    } else if (filter === 'completed') {
      filtered = filtered.filter(task => task.completed);
    }

    setFilteredTasks(filtered);
  }, [tasks, filter]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await taskApi.getTasks({ status: filter });
      setTasks(data);
    } catch (err) {
      console.error('Error fetching tasks:', err);
      let errorMessage = 'Failed to load tasks. ';
      if (err.code === 'ECONNABORTED' || err.message?.includes('timeout')) {
        errorMessage += 'Backend server is not responding. ';
      } else if (err.code === 'ERR_NETWORK' || err.message?.includes('Network Error')) {
        errorMessage += 'Cannot connect to backend server. ';
      }
      errorMessage += 'Make sure the backend server is running on http://localhost:5000';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (taskData) => {
    try {
      const newTask = await taskApi.createTask(taskData);
      setTasks(prev => [...prev, newTask]);
      setShowAddForm(false);
    } catch (err) {
      console.error('Error creating task:', err);
      alert('Failed to create task. Please try again.');
    }
  };

  const handleEditTask = async (taskId, taskData) => {
    try {
      const updatedTask = await taskApi.updateTask(taskId, taskData);
      setTasks(prev => prev.map(task => 
        task._id === taskId ? updatedTask : task
      ));
      setShowEditModal(false);
      setEditingTask(null);
    } catch (err) {
      console.error('Error updating task:', err);
      alert('Failed to update task. Please try again.');
    }
  };

  const handleToggleComplete = async (taskId) => {
    try {
      const task = tasks.find(t => t._id === taskId);
      const updatedTask = await taskApi.updateTask(taskId, {
        completed: !task.completed
      });
      setTasks(prev => prev.map(task => 
        task._id === taskId ? updatedTask : task
      ));
    } catch (err) {
      console.error('Error toggling task:', err);
      alert('Failed to update task. Please try again.');
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }
    try {
      await taskApi.deleteTask(taskId);
      setTasks(prev => prev.filter(task => task._id !== taskId));
    } catch (err) {
      console.error('Error deleting task:', err);
      alert('Failed to delete task. Please try again.');
    }
  };

  const handleEditClick = (task) => {
    setEditingTask(task);
    setShowEditModal(true);
  };

  if (loading) {
    return (
      <div className="app">
        <div className="loading">Loading tasks...</div>
      </div>
    );
  }

  return (
    <div className="app">
      <Header onAddTaskClick={() => setShowAddForm(true)} />
      
      <main className="main-content">
        <FilterBar
          filter={filter}
          sortBy={sortBy}
          onFilterChange={setFilter}
          onSortChange={setSortBy}
        />

        {error && (
          <div className="error-message">
            {error}
            <button onClick={fetchTasks} className="btn btn-secondary">
              Retry
            </button>
          </div>
        )}

        {showAddForm && (
          <div className="add-task-section">
            <AddTaskForm
              onSubmit={handleAddTask}
              onCancel={() => setShowAddForm(false)}
            />
          </div>
        )}

        <TaskList
          tasks={filteredTasks}
          onToggleComplete={handleToggleComplete}
          onEdit={handleEditClick}
          onDelete={handleDeleteTask}
          sortBy={sortBy}
        />
      </main>

      <Modal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setEditingTask(null);
        }}
      >
        {editingTask && (
          <EditTaskForm
            task={editingTask}
            onSubmit={handleEditTask}
            onCancel={() => {
              setShowEditModal(false);
              setEditingTask(null);
            }}
          />
        )}
      </Modal>
    </div>
  );
}

export default App;
