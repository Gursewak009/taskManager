import React, { useContext, useEffect, useState } from 'react';
import axios from '../../api/axios';
import { AuthContext } from '../../context/AuthContext';

const SuperAdminDashboard = () => {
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
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editTask, setEditTask] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await axios.get('/users');
      setUsers(res.data.filter(u => u.role !== 'SuperAdmin'));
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

  const openEditModal = (task) => {
    setEditTask({ ...task, assigneeId: task.assigneeId?._id || '', status: task.status });
    setEditModalOpen(true);
  };

  const closeEditModal = () => {
    setEditModalOpen(false);
    setEditTask(null);
  };

  const handleEditChange = (e) => {
    setEditTask({ ...editTask, [e.target.name]: e.target.value });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    await axios.put(`/tasks/${editTask._id}`, {
      title: editTask.title,
      description: editTask.description,
      priority: editTask.priority,
      assigneeId: editTask.assigneeId,
      status: editTask.status
    });
    const res = await axios.get('/tasks');
    setTasks(res.data);
    closeEditModal();
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Right Sidebar */}
     <aside className="w-80 bg-white shadow-lg p-6 flex flex-col gap-3 border-r border-gray-200">
  <h2 className="text-lg font-semibold text-gray-800 mb-4 self-start">Menu</h2>

  <button
    className={`w-full text-left px-4 py-2 rounded-md transition-colors duration-200 font-medium
      ${activeTab === 'users' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
    onClick={() => setActiveTab('users')}
  >
   Show Users
  </button>

  <button
    className={`w-full text-left px-4 py-2 rounded-md transition-colors duration-200 font-medium
      ${activeTab === 'addTask' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
    onClick={() => setActiveTab('addTask')}
  >
     Add Task
  </button>

  <button
    className={`w-full text-left px-4 py-2 rounded-md transition-colors duration-200 font-medium
      ${activeTab === 'tasks' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
    onClick={() => setActiveTab('tasks')}
  >
     All Tasks
  </button>
</aside>
      {/* Main Content */}
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold text-blue-700 mb-6">
          SuperAdmin Dashboard
          <span className="ml-4 text-base font-normal text-gray-600 bg-gray-100 px-3 py-1 rounded">
            {user?.email}
          </span>
        </h1>
        {activeTab === 'users' && (
          <section>
            <h2 className="text-xl font-semibold mb-4">All Users</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {users.map(u => (
                <li key={u._id} className="bg-white p-4 rounded shadow flex flex-col gap-2">
                  <span className="font-semibold">{u.name}</span>
                  <div className="text-sm text-gray-600">{u.email}</div>
                  <div className="text-xs text-gray-500 mb-2">Role: {u.role}</div>
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      const newRole = e.target.role.value;
                      await axios.put(`/users/${u._id}/role`, { role: newRole });
                      const res = await axios.get('/users');
                      setUsers(res.data.filter(user => user.role !== 'SuperAdmin'));
                    }}
                    className="flex gap-2 items-center"
                  >
                    <select name="role" defaultValue={u.role} className="p-2 border rounded">
                      <option value="Admin">Admin</option>
                      <option value="User">User</option>
                    </select>
                    <button type="submit" className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-700">Change Role</button>
                  </form>
                </li>
              ))}
            </ul>
          </section>
        )}
        {activeTab === 'addTask' && (
        //   <section>
        //     <h2 className="text-xl font-semibold mb-4">Create Task</h2>
        //     <form onSubmit={handleAddTask} className="bg-gray-50 p-4 rounded shadow flex flex-col gap-2 max-w-md">
        //       <input name="title" placeholder="Title" className="p-2 border rounded" value={form.title} onChange={handleChange} required />
        //       <textarea name="description" placeholder="Description" className="p-2 border rounded" value={form.description} onChange={handleChange} />
        //       <select name="priority" className="p-2 border rounded" value={form.priority} onChange={handleChange}>
        //         <option>Low</option>
        //         <option>Medium</option>
        //         <option>High</option>
        //       </select>
        //       <select name="assigneeId" className="p-2 border rounded" value={form.assigneeId} onChange={handleChange} required>
        //         <option value="">Assign to...</option>
        //         {users.map(u => (
        //           <option key={u._id} value={u._id}>{u.name}</option>
        //         ))}
        //       </select>
        //       <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Create</button>
        //     </form>
        //   </section>
        <section className="p-6 bg-white rounded-lg shadow-md max-w-xl w-full">
  <h2 className="text-2xl font-semibold text-gray-800 mb-6">Create Task</h2>
  <form onSubmit={handleAddTask} className="flex flex-col gap-4">
    
    <div className="flex flex-col">
      <label htmlFor="title" className="text-sm font-medium text-gray-700 mb-1">Title</label>
      <input
        id="title"
        name="title"
        placeholder="Enter task title"
        className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={form.title}
        onChange={handleChange}
        required
      />
    </div>

    <div className="flex flex-col">
      <label htmlFor="description" className="text-sm font-medium text-gray-700 mb-1">Description</label>
      <textarea
        id="description"
        name="description"
        placeholder="Describe the task"
        className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={form.description}
        onChange={handleChange}
        rows={4}
      />
    </div>

    <div className="flex flex-col">
      <label htmlFor="priority" className="text-sm font-medium text-gray-700 mb-1">Priority</label>
      <select
        id="priority"
        name="priority"
        className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={form.priority}
        onChange={handleChange}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
    </div>

    <div className="flex flex-col">
      <label htmlFor="assigneeId" className="text-sm font-medium text-gray-700 mb-1">Assignee</label>
      <select
        id="assigneeId"
        name="assigneeId"
        className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={form.assigneeId}
        onChange={handleChange}
        required
      >
        <option value="">Select a user</option>
        {users.map((u) => (
          <option key={u._id} value={u._id}>{u.name} - {u.role}</option>
        ))}
      </select>
    </div>

    <button
      type="submit"
      className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-md transition-colors"
    >
      Create Task
    </button>
  </form>
</section>

        )}
        {activeTab === 'tasks' && (
//         <section className="p-6 bg-white rounded-lg shadow-md max-w-6xl w-full mx-auto">
//   <h2 className="text-2xl font-semibold text-gray-800 mb-6">All Tasks</h2>

//   {tasks.length === 0 ? (
//     <p className="text-gray-500">No tasks found.</p>
//   ) : (
//     <div className="overflow-x-auto rounded-md border border-gray-200">
//       <table className="min-w-full text-sm text-left">
//         <thead className="bg-gray-100 text-gray-700 font-medium">
//           <tr>
//             <th className="px-6 py-3 border-b">Title</th>
//             <th className="px-6 py-3 border-b">Description</th>
//             <th className="px-6 py-3 border-b">Status</th>
//             <th className="px-6 py-3 border-b">Priority</th>
//             <th className="px-6 py-3 border-b">Assignee</th>
//             <th className="px-6 py-3 border-b">Actions</th>
//           </tr>
//         </thead>
//         <tbody className="text-gray-800">
//           {tasks.map((task, index) => (
//             <tr
//               key={task._id}
//               className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
//             >
//               <td className="px-6 py-4 border-b">{task.title}</td>
//               <td className="px-6 py-4 border-b">{task.description}</td>
//               <td className="px-6 py-4 border-b">
//                 <span className={`inline-block px-2 py-1 rounded text-xs font-semibold 
//                   ${task.status === 'completed' ? 'bg-green-100 text-green-700' : 
//                     task.status === 'in_progress' ? 'bg-yellow-100 text-yellow-700' :
//                     'bg-gray-100 text-gray-700'}
//                 `}>
//                   {task.status.replace('_', ' ')}
//                 </span>
//               </td>
//               <td className="px-6 py-4 border-b">
//                 <span className={`inline-block px-2 py-1 rounded text-xs font-semibold
//                   ${task.priority === 'High' ? 'bg-red-100 text-red-700' :
//                     task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
//                     'bg-green-100 text-green-700'}
//                 `}>
//                   {task.priority}
//                 </span>
//               </td>
//               <td className="px-6 py-4 border-b">
//                 {task.assigneeId?.name || <span className="text-gray-400">Unassigned</span>}
//               </td>
//               <td className="px-6 py-4 border-b flex gap-2">
//                 <button
//                   className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
//                   onClick={() => openEditModal(task)}
//                 >Edit</button>
//                 <button
//                   className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
//                   onClick={async () => {
//                     if (window.confirm('Are you sure you want to delete this task?')) {
//                       await axios.delete(`/tasks/${task._id}`);
//                       const res = await axios.get('/tasks');
//                       setTasks(res.data);
//                     }
//                   }}
//                 >Delete</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   )}
//   {/* Edit Modal */}
//   {editModalOpen && editTask && (
//     <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50"  style={{ backdropFilter: 'blur(8px)', background: 'rgba(255,255,255,0.3)' }}>
//       <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-lg relative">
//         <button className="absolute top-2 right-2 text-gray-500 hover:text-gray-700" onClick={closeEditModal}>&times;</button>
//         <h3 className="text-xl font-semibold mb-4">Edit Task</h3>
//         <form onSubmit={handleEditSubmit} className="flex flex-col gap-4">
//           <input name="title" value={editTask.title} onChange={handleEditChange} className="p-2 border rounded" required />
//           <textarea name="description" value={editTask.description} onChange={handleEditChange} className="p-2 border rounded" rows={3} />
//           <select name="priority" value={editTask.priority} onChange={handleEditChange} className="p-2 border rounded">
//             <option>Low</option>
//             <option>Medium</option>
//             <option>High</option>
//           </select>
//           <select name="assigneeId" value={editTask.assigneeId} onChange={handleEditChange} className="p-2 border rounded" required>
//             <option value="">Select Assignee</option>
//             {users.map(u => (
//               <option key={u._id} value={u._id}>{u.name}</option>
//             ))}
//           </select>
//           <select name="status" value={editTask.status} onChange={handleEditChange} className="p-2 border rounded">
//             <option value="pending">Pending</option>
//             <option value="in_progress">In Progress</option>
//             <option value="completed">Completed</option>
//           </select>
//           <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Update Task</button>
//         </form>
//       </div>
//     </div>
//   )}
// </section>
<section className="p-6 bg-white rounded-xl shadow-lg max-w-6xl w-full mx-auto">
  <h2 className="text-2xl font-bold text-gray-800 mb-6">All Tasks</h2>

  {tasks.length === 0 ? (
    <p className="text-gray-500 italic">No tasks found.</p>
  ) : (
    <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
      <table className="min-w-full text-sm text-left">
        <thead className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
          <tr>
            <th className="px-6 py-3">Title</th>
            <th className="px-6 py-3">Description</th>
            <th className="px-6 py-3">Status</th>
            <th className="px-6 py-3">Priority</th>
            <th className="px-6 py-3">Assignee</th>
            <th className="px-6 py-3 text-center">Actions</th>
          </tr>
        </thead>
        <tbody className="text-gray-800 divide-y divide-gray-200">
          {tasks.map((task, index) => (
            <tr
              key={task._id}
              className="hover:bg-gray-50 transition duration-200"
            >
              <td className="px-6 py-4 font-medium">{task.title}</td>
              <td className="px-6 py-4">{task.description}</td>
              <td className="px-6 py-4">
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
              <td className="px-6 py-4">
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
              <td className="px-6 py-4">
                {task.assigneeId?.name || (
                  <span className="text-gray-400">Unassigned</span>
                )}
              </td>
              <td className="px-6 py-4 flex justify-center gap-3">
                {/* Edit Button */}
                <button
                  className="p-2 rounded-full bg-yellow-100 text-yellow-600 hover:bg-yellow-200 transition"
                  title="Edit Task"
                  onClick={() => openEditModal(task)}
                >
                  ✏️
                </button>
                {/* Delete Button */}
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
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )}

  {/* Edit Modal */}
  {editModalOpen && editTask && (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="absolute inset-0 bg-black bg-opacity-40 backdrop-blur-sm"></div>

      <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-lg relative animate-fadeIn">
        {/* Close Button */}
        <button
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 transition"
          onClick={closeEditModal}
        >
          ✖
        </button>

        <h3 className="text-xl font-semibold mb-6 text-gray-800">Edit Task</h3>

        <form onSubmit={handleEditSubmit} className="flex flex-col gap-4">
          <input
            name="title"
            value={editTask.title}
            onChange={handleEditChange}
            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
          <textarea
            name="description"
            value={editTask.description}
            onChange={handleEditChange}
            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            rows={3}
          />
          <select
            name="priority"
            value={editTask.priority}
            onChange={handleEditChange}
            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
          <select
            name="assigneeId"
            value={editTask.assigneeId}
            onChange={handleEditChange}
            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            required
          >
            <option value="">Select Assignee</option>
            {users.map((u) => (
              <option key={u._id} value={u._id}>
                {u.name}
              </option>
            ))}
          </select>
          <select
            name="status"
            value={editTask.status}
            onChange={handleEditChange}
            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          <button
            type="submit"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            Update Task
          </button>
        </form>
      </div>
    </div>
  )}
</section>

)}
      </main>
    </div>
  );
};

export default SuperAdminDashboard;
