import React from 'react';
import Task from './Task';

const TaskList = ({ tasks, toggleComplete }) => (
  <div>
    {tasks.map(task => (
      <Task key={task.id} task={task} toggleComplete={toggleComplete} />
    ))}
    {tasks.length === 0 && <p style={{ textAlign: 'center' }}>No tasks to display.</p>}
  </div>
);
export default TaskList;
