import React, { useState } from 'react';
import axios from 'axios';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    ID: '',
    password: '',
    role: 'student', // default role
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      axios.post('/api/users/signup', formData);
      setMessage('✅ Registered successfully!');
      setFormData({ username: '', ID: '', password: '', role: 'student' });
    } catch (error) {
      setMessage('❌ Registration failed. ' + (error?.response?.data?.message || 'Server error'));
    }
  };

  return (
    <div className="min-h-screen bg-amber-50 flex justify-center items-center">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md border border-amber-200">
        <h2 className="text-2xl font-bold text-red-900 mb-6 text-center">Register</h2>

        {message && (
          <div className="mb-4 text-sm text-center text-yellow-400 font-medium">{message}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="username"
            placeholder="Username"
            className="w-full px-4 py-2 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <input
            type="ID"
            name="ID"
            placeholder="ID"
            className="w-full px-4 py-2 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
            value={formData.ID}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full px-4 py-2 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
            value={formData.password}
            onChange={handleChange}
            required
          />

          {/* <select
            name="role"
            className="w-full px-4 py-2 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="student">Student</option>
            <option value="instructor">Instructor</option>
          </select> */}

          <button
            type="submit"
            className="w-full bg-red-700 hover:bg-red-800 text-white font-semibold py-2 rounded-lg"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
