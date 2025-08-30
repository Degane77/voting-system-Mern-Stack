import React, { useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';

const AdminDash = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar - Responsive */}
      <div
        className={`fixed inset-y-0 right-0 w-64 bg-red-900 text-white p-6 space-y-6 transform transition-transform duration-300 ease-in-out z-50
        ${sidebarOpen ? 'translate-x-0' : 'translate-x-full'}
        md:translate-x-0 md:relative md:inset-y-0 md:w-64`}
      >
        {/* Mobile close button */}
        <div className="flex justify-between items-center md:hidden mb-4">
          <h2 className="text-xl font-bold">Menu</h2>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-white text-2xl"
          >
            <FaTimes />
          </button>
        </div>

        {/* Desktop heading */}
        <h1 className="text-2xl font-bold hidden md:block">Admin Dashboard</h1>

        <nav className="space-y-4">
          <Link to="register" className="block hover:bg-yellow-400 p-2 rounded">Add Student</Link>
          <Link to="all-users" className="block hover:bg-yellow-400 p-2 rounded">Get All Users</Link>
          <Link to="add-candidate" className="block hover:bg-yellow-400 p-2 rounded">Add Candidate</Link>
          <Link to="all-candidates" className="block hover:bg-yellow-400 p-2 rounded">Get All Candidates</Link>
          <Link to="all-Votes" className="block hover:bg-yellow-400 p-2 rounded">Get All Votes</Link>
        </nav>

        <button
          onClick={handleLogout}
          className="mt-10 bg-red-700 hover:bg-red-800 text-white py-2 px-4 rounded w-full"
        >
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Mobile Header */}
        <div className="md:hidden bg-red-900 text-white px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold">Admin Dashboard</h1>
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-white text-2xl"
          >
            <FaBars />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-amber-50 p-6 overflow-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminDash;
