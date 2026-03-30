import API from '../services/api';

function TaskList({ tasks, refresh }) {
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      refresh();
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  return (
    <ul>
      {tasks.length === 0 ? (
        <p>No tasks found</p>
      ) : (
        tasks.map((task) => (
          <li key={task._id}>
            {task.title}
            <button onClick={() => deleteTask(task._id)}>Delete</button>
          </li>
        ))
      )}
    </ul>
  );
}

export default TaskList;