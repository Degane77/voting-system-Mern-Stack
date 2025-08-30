import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Login = () => {
  const [formData, setFormData] = useState({ ID: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const res = await axios.post('/api/users/signin', formData);
      const { token } = res.data;

      localStorage.setItem('token', token);

      const payload = JSON.parse(atob(token.split('.')[1]));

      localStorage.setItem('userInitial', payload?.id?.charAt(0)?.toUpperCase() || '?');
      localStorage.setItem('userRole', payload?.role);

      setMessage('✅ Login successful!');
      setFormData({ ID: '', password: '' });

      const role = payload?.role;
      setTimeout(() => {
        if (role === 'admin') {
          navigate('/adminDash');
        } else {
          navigate('/');
        }
      }, 1000);

    } catch (error) {
      setMessage('❌ ' + (error.response?.data?.message || 'Login failed'));
    }
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-amber-50 flex items-center justify-center px-4">
        <div className="bg-white p-8 shadow-lg rounded-2xl w-full max-w-md border border-amber-100">
          <h2 className="text-2xl font-bold text-red-900 text-center mb-6">Login to Your Account</h2>

          {message && (
            <div className="text-center text-sm font-medium text-yellow-400 mb-4">{message}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="ID"
              name="ID"
              placeholder="ID"
              value={formData.ID}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
              required
            />

            <button
              type="submit"
              className="w-full bg-red-700 hover:bg-red-800 text-white font-semibold py-2 rounded-lg"
            >
              Login
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Login;
