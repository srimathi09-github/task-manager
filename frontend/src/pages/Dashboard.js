import { useEffect, useState } from 'react';
import API from '../services/api';
import Navbar from '../components/Navbar';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import './Dashboard.css';

function Dashboard() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await API.get('/tasks');

      if (res.data.success) {
        setTasks(res.data.data);
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="dashboard-container">
      <Navbar />

      <div className="dashboard-content">
        <h1>📋 Task Dashboard</h1>

        <div className="dashboard-grid">
          {/* Add Task */}
          <div className="card">
            <h3>Add New Task</h3>
            <TaskForm refresh={fetchTasks} />
          </div>

          {/* Task List */}
          <div className="card">
            <h3>Your Tasks</h3>
            <TaskList tasks={tasks} refresh={fetchTasks} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;