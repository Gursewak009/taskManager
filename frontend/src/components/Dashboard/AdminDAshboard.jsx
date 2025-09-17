import React, { useContext, useEffect, useState } from 'react';
import axios from '../../api/axios';
import { AuthContext } from '../../context/AuthContext';

const AdminDashboard = () => {
      const { user } = useContext(AuthContext);
    
  const [users, setUsers] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    assigneeId: ''
  });
  const [activeTab, setActiveTab] = useState('tasks'); // 'users', 'addTask', 'tasks'

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await axios.get('/users');
      setUsers(res.data.filter(u => u.role === 'User'));
    };
    const fetchTasks = async () => {
      const res = await axios.get('/tasks');
      setTasks(res.data);
    };
    fetchUsers();
    fetchTasks();
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleAddTask = async e => {
    e.preventDefault();
    await axios.post('/tasks', form);
    setForm({ title: '', description: '', priority: 'Medium', assigneeId: '' });
    const res = await axios.get('/tasks');
    setTasks(res.data);
    setActiveTab('tasks');
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Right Sidebar */}
      {/* <aside className="w-80 bg-white shadow p-6 flex flex-col gap-4 items-end">
        <button
          className={`px-4 py-2 rounded mb-2 ${activeTab === 'users' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
          onClick={() => setActiveTab('users')}
        >
          Show Users
        </button>
        <button
          className={`px-4 py-2 rounded mb-2 ${activeTab === 'addTask' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
          onClick={() => setActiveTab('addTask')}
        >
          Add Task
        </button>
        <button
          className={`px-4 py-2 rounded mb-2 ${activeTab === 'tasks' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
          onClick={() => setActiveTab('tasks')}
        >
          All Tasks
        </button>
      </aside> */}
      {/* Right Sidebar */}
<aside className="w-72 bg-white shadow-lg p-6 flex flex-col gap-3 border-l border-gray-200">
  <h3 className="text-lg font-semibold text-gray-700 mb-4">Quick Actions</h3>

  <button
    className={`flex items-center gap-3 px-4 py-2 rounded-lg transition ${
      activeTab === "users"
        ? "bg-blue-600 text-white shadow"
        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
    }`}
    onClick={() => setActiveTab("users")}
  >
    👤 Show Users
  </button>

  <button
    className={`flex items-center gap-3 px-4 py-2 rounded-lg transition ${
      activeTab === "addTask"
        ? "bg-blue-600 text-white shadow"
        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
    }`}
    onClick={() => setActiveTab("addTask")}
  >
    ➕ Add Task
  </button>

  <button
    className={`flex items-center gap-3 px-4 py-2 rounded-lg transition ${
      activeTab === "tasks"
        ? "bg-blue-600 text-white shadow"
        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
    }`}
    onClick={() => setActiveTab("tasks")}
  >
    📋 All Tasks
  </button>
</aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold text-blue-700 mb-6">Admin Dashboard  <span className="ml-4 text-base font-normal text-gray-600 bg-gray-100 px-3 py-1 rounded">
            {user?.email}
          </span></h1>
        {activeTab === 'users' && (
          <section>
            <h2 className="text-xl font-semibold mb-4">All Users</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {users.map(u => (
                <li key={u._id} className="bg-white p-4 rounded shadow">
                  <span className="font-semibold">{u.name}</span>
                  <div className="text-sm text-gray-600">{u.email}</div>
                  <div className="text-xs text-gray-500">Role: {u.role}</div>
                </li>
              ))}
            </ul>
          </section>
        )}
        {activeTab === 'addTask' && (
          <section>
            <h2 className="text-xl font-semibold mb-4">Create Task</h2>
            <form onSubmit={handleAddTask} className="bg-gray-50 p-4 rounded shadow flex flex-col gap-2 max-w-md">
              <input name="title" placeholder="Title" className="p-2 border rounded" value={form.title} onChange={handleChange} required />
              <textarea name="description" placeholder="Description" className="p-2 border rounded" value={form.description} onChange={handleChange} />
              <select name="priority" className="p-2 border rounded" value={form.priority} onChange={handleChange}>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
              <select name="assigneeId" className="p-2 border rounded" value={form.assigneeId} onChange={handleChange} required>
                <option value="">Assign to...</option>
                {users.map(u => (
                  <option key={u._id} value={u._id}>{u.name}</option>
                ))}
              </select>
              <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Create</button>
            </form>
          </section>
        )}
        {activeTab === 'tasks' && (
        //   <section>
        //     <h2 className="text-xl font-semibold mb-4">All Tasks</h2>
        //     {tasks.length === 0 ? (
        //       <p className="text-gray-500">No tasks found.</p>
        //     ) : (
        //       <div className="overflow-x-auto">
        //         <table className="min-w-full bg-white rounded shadow">
        //           <thead>
        //             <tr>
        //               <th className="px-4 py-2 border">Title</th>
        //               <th className="px-4 py-2 border">Description</th>
        //               <th className="px-4 py-2 border">Status</th>
        //               <th className="px-4 py-2 border">Priority</th>
        //               <th className="px-4 py-2 border">Assignee</th>
        //               <th className="px-4 py-2 border">Actions</th>
        //             </tr>
        //           </thead>
        //           <tbody>
        //             {tasks.map(task => (
        //               <tr key={task._id}>
        //                 <td className="px-4 py-2 border">{task.title}</td>
        //                 <td className="px-4 py-2 border">{task.description}</td>
        //                 <td className="px-4 py-2 border">{task.status.replace('_', ' ')}</td>
        //                 <td className="px-4 py-2 border">{task.priority}</td>
        //                 <td className="px-4 py-2 border">{task.assigneeId?.name || '-'}</td>
        //                 <td className="px-4 py-2 border flex gap-2">
        //                   <button
        //                     className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
        //                     onClick={async () => {
        //                       const newTitle = prompt('Update task title:', task.title);
        //                       if (newTitle !== null && newTitle !== task.title) {
        //                         await axios.put(`/tasks/${task._id}`, { title: newTitle });
        //                         const res = await axios.get('/tasks');
        //                         setTasks(res.data);
        //                       }
        //                     }}
        //                   >Edit</button>
        //                   <button
        //                     className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
        //                     onClick={async () => {
        //                       if (window.confirm('Are you sure you want to delete this task?')) {
        //                         await axios.delete(`/tasks/${task._id}`);
        //                         const res = await axios.get('/tasks');
        //                         setTasks(res.data);
        //                       }
        //                     }}
        //                   >Delete</button>
        //                 </td>
        //               </tr>
        //             ))}
        //           </tbody>
        //         </table>
        //       </div>
        //     )}
        //   </section>
        <section>
  <h2 className="text-2xl font-bold mb-6 text-gray-800">All Tasks</h2>
  {tasks.length === 0 ? (
    <p className="text-gray-500 italic">No tasks found.</p>
  ) : (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse rounded-xl overflow-hidden shadow-lg">
        <thead>
          <tr className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
            <th className="px-6 py-3 text-left text-sm font-semibold">Title</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Description</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Priority</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Assignee</th>
            <th className="px-6 py-3 text-center text-sm font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {tasks.map((task) => (
            <tr
              key={task._id}
              className="hover:bg-gray-50 transition duration-200"
            >
              <td className="px-6 py-3 text-gray-800 font-medium">{task.title}</td>
              <td className="px-6 py-3 text-gray-600">{task.description}</td>
              <td className="px-6 py-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    task.status === "completed"
                      ? "bg-green-100 text-green-700"
                      : task.status === "in_progress"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {task.status.replace("_", " ")}
                </span>
              </td>
              <td className="px-6 py-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    task.priority === "High"
                      ? "bg-red-100 text-red-700"
                      : task.priority === "Medium"
                      ? "bg-orange-100 text-orange-700"
                      : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {task.priority}
                </span>
              </td>
              <td className="px-6 py-3 text-gray-700">
                {task.assigneeId?.name || "-"}
              </td>
              <td className="px-6 py-3 flex items-center justify-center gap-3">
                <button
                  className="p-2 rounded-full bg-yellow-100 text-yellow-600 hover:bg-yellow-200 transition"
                  title="Edit Task"
                  onClick={async () => {
                    const newTitle = prompt("Update task title:", task.title);
                    if (newTitle !== null && newTitle !== task.title) {
                      await axios.put(`/tasks/${task._id}`, { title: newTitle });
                      const res = await axios.get("/tasks");
                      setTasks(res.data);
                    }
                  }}
                >
                edit
                </button>
                <button
                  className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition"
                  title="Delete Task"
                  onClick={async () => {
                    if (
                      window.confirm("Are you sure you want to delete this task?")
                    ) {
                      await axios.delete(`/tasks/${task._id}`);
                      const res = await axios.get("/tasks");
                      setTasks(res.data);
                    }
                  }}
                >
                 delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )}
</section>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
