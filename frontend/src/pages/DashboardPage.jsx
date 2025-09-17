import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import SuperAdminDashboard from '../components/Dashboard/SuperAdminDashboard';
import AdminDashboard from '../components/Dashboard/AdminDAshboard';
import UserDashboard from '../components/Dashboard/UserDashboard';

export default function DashboardPage() {
  const { user, logout } = useContext(AuthContext);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="flex justify-between items-center p-6 bg-white shadow mb-6">
        <h1 className="text-2xl font-bold text-blue-700">Dashboard</h1>
        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
      </header>
      {/* Role-based dashboard */}
      {user.role === 'SuperAdmin' && <SuperAdminDashboard />}
      {user.role === 'Admin' && <AdminDashboard />}
      {user.role === 'User' && <UserDashboard />}
    </div>
  );
}
