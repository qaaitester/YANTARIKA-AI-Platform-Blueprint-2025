import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import SafeIcon from '../common/SafeIcon';

const { FiUser, FiLock, FiMail, FiZap, FiEye, FiEyeOff } = FiIcons;

const AuthPage = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    // Add login logic here
    const email = e.target.email.value;
    const password = e.target.password.value;
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (error) {
      console.error('Failed to login', error);
      // You can add user-facing error messages here
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    try {
      await signup(name, email, password);
      navigate('/dashboard');
    } catch (error) {
      console.error('Failed to signup', error);
      // You can add user-facing error messages here
    }
  };

  const generatePassword = () => {
    // In a real scenario, this would call an API.
    // For now, we'll just generate a simple mock password.
    const newPassword = 'GeneratedP@ssw0rd!123';
    // This is a simplified example. A real implementation would need to handle state management more robustly.
    const passwordInput = document.querySelector('[data-test-id="signup-password-input"]');
    if(passwordInput) {
        passwordInput.value = newPassword;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4">
            <SafeIcon icon={FiZap} className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold">YANTARIKA AI</h1>
          <p className="text-gray-400">Welcome back. Please login to continue.</p>
        </div>

        <div className="bg-gray-800 rounded-2xl shadow-xl p-2" data-test-id="auth-tabs">
          <div className="flex">
            <button
              onClick={() => setActiveTab('login')}
              className={`w-1/2 p-3 rounded-lg font-semibold transition-colors ${activeTab === 'login' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
              data-test-id="login-tab"
            >
              Login
            </button>
            <button
              onClick={() => setActiveTab('signup')}
              className={`w-1/2 p-3 rounded-lg font-semibold transition-colors ${activeTab === 'signup' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
              data-test-id="signup-tab"
            >
              Sign Up
            </button>
          </div>
        </div>

        <div className="mt-4 bg-gray-800 rounded-2xl shadow-xl p-8">
          {activeTab === 'login' ? (
            <motion.div key="login" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <form onSubmit={handleLogin} data-test-id="login-form">
                <div className="mb-4 relative">
                  <SafeIcon icon={FiMail} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg py-3 pl-12 pr-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    data-test-id="login-email-input"
                    defaultValue="qa-professional@example.com"
                  />
                </div>
                <div className="mb-6 relative">
                  <SafeIcon icon={FiLock} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Password"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg py-3 pl-12 pr-12 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    data-test-id="login-password-input"
                    defaultValue="password123"
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
                    <SafeIcon icon={showPassword ? FiEyeOff : FiEye} className="w-5 h-5" />
                  </button>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
                  data-test-id="login-button"
                >
                  Log In
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div key="signup" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <form onSubmit={handleSignup} data-test-id="signup-form">
                <div className="mb-4 relative">
                  <SafeIcon icon={FiUser} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg py-3 pl-12 pr-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    data-test-id="signup-name-input"
                  />
                </div>
                <div className="mb-4 relative">
                  <SafeIcon icon={FiMail} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg py-3 pl-12 pr-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    data-test-id="signup-email-input"
                  />
                </div>
                <div className="mb-4 relative">
                  <SafeIcon icon={FiLock} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg py-3 pl-12 pr-12 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    data-test-id="signup-password-input"
                  />
                   <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
                    <SafeIcon icon={showPassword ? FiEyeOff : FiEye} className="w-5 h-5" />
                  </button>
                </div>
                <div className="mb-6">
                    <button
                        type="button"
                        onClick={generatePassword}
                        className="w-full flex items-center justify-center bg-gray-600 text-white py-3 rounded-lg font-semibold hover:bg-gray-500 transition-all duration-200"
                        data-test-id="generate-password-button"
                    >
                        <SafeIcon icon={FiZap} className="w-5 h-5 mr-2" />
                        Generate Password
                    </button>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
                  data-test-id="signup-button"
                >
                  Sign Up
                </button>
              </form>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default AuthPage;
