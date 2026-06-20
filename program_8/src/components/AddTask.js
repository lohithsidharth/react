import React, { useState } from 'react';

const AddTask = ({ addTask }) => {
  const [taskName, setTaskName] = useState('');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskName.trim()) {
      addTask(taskName, dueDate);
      setTaskName('');
      setDueDate('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ textAlign: 'center', marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Task Name"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
        required
        style={{ padding: '8px', margin: '5px', width: '200px' }}
      />
      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        style={{ padding: '8px', margin: '5px' }}
      />
      <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>Add Task</button>
    </form>
  );
};
export default AddTask;
