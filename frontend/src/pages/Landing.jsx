import React, { useState } from 'react';
import Header from '../components/Header';
import LoginForm from '../components/Auth/LoginForm';
import SignupForm from '../components/Auth/SignupForm';
import { useNavigate } from 'react-router-dom';

const Landing = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [toast, setToast] = useState('');
  const navigate = useNavigate();

  const handleSignupSuccess = () => {
    setToast('Successfully registered!');
    setShowSignup(false);
    setTimeout(() => {
      setToast('');
      navigate('/');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-green-100 relative">
      <Header onLogin={() => setShowLogin(true)} onSignup={() => setShowSignup(true)} />
      {toast && (
        <div className="fixed top-6 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded shadow z-50">
          {toast}
        </div>
      )}
      {showLogin && (
        <div className="fixed inset-0 flex items-center justify-center z-50" style={{ backdropFilter: 'blur(8px)', background: 'rgba(255,255,255,0.3)' }}>
          <div className="relative">
            <LoginForm />
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
              onClick={() => setShowLogin(false)}
            >
              ✕
            </button>
          </div>
        </div>
      )}
      {showSignup && (
        <div className="fixed inset-0 flex items-center justify-center z-50" style={{ backdropFilter: 'blur(8px)', background: 'rgba(255,255,255,0.3)' }}>
          <div className="relative">
            <SignupForm onSuccess={handleSignupSuccess} />
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
              onClick={() => setShowSignup(false)}
            >
              ✕
            </button>
          </div>
        </div>
      )}
      <main className="flex flex-col items-center justify-center py-20">
        <h1 className="text-4xl font-bold text-blue-700 mb-4">Welcome to Task Manager</h1>
      </main>
    </div>
  );
};

export default Landing;