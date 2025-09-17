import React, { useState } from 'react';

const TaskModal = ({ onSubmit, onClose, users }) => {
  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    assigneeId: ''
  });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow w-96">
        <h2 className="text-lg font-bold mb-4">Create Task</h2>
        <input name="title" placeholder="Title" className="w-full mb-2 p-2 border rounded" value={form.title} onChange={handleChange} required />
        <textarea name="description" placeholder="Description" className="w-full mb-2 p-2 border rounded" value={form.description} onChange={handleChange} />
        <select name="priority" className="w-full mb-2 p-2 border rounded" value={form.priority} onChange={handleChange}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <select name="assigneeId" className="w-full mb-4 p-2 border rounded" value={form.assigneeId} onChange={handleChange} required>
          <option value="">Assign to...</option>
          {users.map(u => <option key={u._id} value={u._id}>{u.name}</option>)}
        </select>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Create</button>
        </div>
      </form>
    </div>
  );
};

export default TaskModal;