import React from 'react';

const Task = ({ task, toggleComplete }) => (
  <div className="task" style={{ textDecoration: task.completed ? 'line-through' : 'none', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '5px' }}>
    <h3>{task.name}</h3>
    <p>Due: {task.dueDate || 'No date'}</p>
    <button onClick={() => toggleComplete(task.id)}>
      {task.completed ? 'Mark as Incomplete' : 'Mark as Completed'}
    </button>
  </div>
);
export default Task;
