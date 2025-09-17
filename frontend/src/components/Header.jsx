import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Header = ({ onLogin, onSignup }) => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="flex justify-between items-center p-4 bg-blue-700 text-white">
      <h1 className="text-xl font-bold">Task Manager</h1>
      <div className="flex gap-2">
        {!user ? (
          <>
            <button
              className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600"
              onClick={onLogin}
            >
              Login
            </button>
            <button
              className="bg-green-500 px-4 py-2 rounded hover:bg-green-600"
              onClick={onSignup}
            >
              Sign Up
            </button>
            <button
              className="bg-gray-400 px-4 py-2 rounded cursor-not-allowed"
              disabled
            >
              About
            </button>
          </>
        ) : (
          <button onClick={logout} className="bg-red-500 px-4 py-2 rounded hover:bg-red-600">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Header;