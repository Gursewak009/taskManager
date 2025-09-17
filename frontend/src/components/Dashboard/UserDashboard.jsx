import React, { useEffect, useState, useContext } from 'react';
import axios from '../../api/axios';
import { AuthContext } from '../../context/AuthContext';

const UserDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      const res = await axios.get(`/tasks?assignee=${user.id}`);
      setTasks(res.data);
    };
    if (user?.id) fetchTasks();
  }, [user]);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-80 bg-white shadow p-6 flex flex-col gap-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2">Profile</h2>
          <div className="p-2 rounded bg-gray-50">
            <div className="font-semibold">{user.name}</div>
            <div className="text-sm text-gray-600">{user.email}</div>
            <div className="text-xs text-blue-600">Role: {user.role}</div>
          </div>
        </div>
        <div>
          <h2 className="text-lg font-bold mb-2">My Tasks</h2>
          <ul className="space-y-2">
            {tasks.map(task => (
              <li key={task._id} className="p-2 rounded bg-gray-50">
                <span className="font-semibold">{task.title}</span>
                <div className="text-xs text-gray-500">{task.status.replace('_', ' ')}</div>
              </li>
            ))}
          </ul>
        </div>
        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 mt-auto"
        >
          Logout
        </button>
      </aside>
      {/* Main Content */}
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold text-blue-700 mb-6">Task Details</h1>
        {tasks.length === 0 ? (
          <p className="text-gray-500">No tasks assigned to you.</p>
        ) : (
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tasks.map(task => (
              <li key={task._id} className="bg-white p-4 rounded shadow">
                <h3 className="font-bold text-lg">{task.title}</h3>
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
                <select
                  className="mt-4 px-4 py-2 border rounded bg-white"
                  value={task.status}
                  onChange={async (e) => {
                    const newStatus = e.target.value;
                    await axios.put(`/tasks/${task._id}`, { status: newStatus });
                    const res = await axios.get(`/tasks?assignee=${user.id}`);
                    setTasks(res.data);
                  }}
                  disabled={task.status === 'DONE'}
                >
                  <option value="TODO">TODO</option>
                  <option value="IN_PROGRESS">IN_PROGRESS</option>
                  <option value="DONE">DONE</option>
                </select>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
};

export default UserDashboard;
