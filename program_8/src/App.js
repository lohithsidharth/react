import React, { useState } from 'react';
import AddTask from './components/AddTask';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');

  const addTask = (name, dueDate) => {
    const newTask = { id: Date.now(), name, dueDate, completed: false };
    setTasks([...tasks, newTask]);
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  };

  const filteredTasks = tasks.filter(task =>
    filter === 'all' ? true : filter === 'completed' ? task.completed : !task.completed
  );

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center' }}>Reminder Application</h1>
      <AddTask addTask={addTask} />
      <div style={{ textAlign: 'center', margin: '15px 0' }}>
        <button onClick={() => setFilter('all')} style={filterBtnStyle}>All Tasks</button>
        <button onClick={() => setFilter('completed')} style={filterBtnStyle}>Completed</button>
        <button onClick={() => setFilter('pending')} style={filterBtnStyle}>Pending</button>
      </div>
      <TaskList tasks={filteredTasks} toggleComplete={toggleComplete} />
    </div>
  );
}
const filterBtnStyle = { margin: '0 5px', padding: '8px 16px', cursor: 'pointer' };
export default App;
