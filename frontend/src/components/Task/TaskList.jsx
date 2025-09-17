import React from 'react';

const TaskList = ({ tasks, onEdit, onStatusChange }) => (
  <ul className="space-y-4">
    {tasks.map(task => (
      <li key={task._id} className="bg-white p-4 rounded shadow">
        <h3 className="text-lg font-bold">{task.title}</h3>
        <p>{task.description}</p>
        <div className="mt-2 flex justify-between items-center">
          <span className={`px-2 py-1 rounded text-sm ${
            task.status === 'TODO'
              ? 'bg-yellow-100 text-yellow-700'
              : task.status === 'IN_PROGRESS'
              ? 'bg-blue-100 text-blue-700'
              : 'bg-green-100 text-green-700'
          }`}>
            {task.status.replace('_', ' ')}
          </span>
          <span className="text-sm text-gray-500">Priority: {task.priority}</span>
        </div>
        {task.assigneeId && (
          <p className="text-sm mt-2 text-gray-500">
            Assigned to: <strong>{task.assigneeId.name}</strong>
          </p>
        )}
        <div className="flex gap-2 mt-2">
          <button onClick={() => onEdit(task)} className="px-2 py-1 bg-gray-200 rounded">Edit</button>
          <button onClick={() => onStatusChange(task)} className="px-2 py-1 bg-blue-200 rounded">Change Status</button>
        </div>
      </li>
    ))}
  </ul>
);

export default TaskList;