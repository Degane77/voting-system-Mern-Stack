import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaEdit, FaTrash } from 'react-icons/fa';

const AllUsers = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [form, setForm] = useState({ username: '', role: '' });

  const fetchUsers = async () => {
    try {
      const res = await axios.get('/api/users');
      setUsers(res.data);
    } catch (err) {
      toast.error('Error fetching users');
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async () => {
    try {
      await axios.delete(`/api/users/${selectedUser._id}`);
      toast.success('User deleted successfully');
      setShowDeleteModal(false);
      fetchUsers();
    } catch (err) {
      toast.error('Failed to delete user');
    }
  };

  const handleUpdateClick = (user) => {
    setSelectedUser(user);
    setForm({ username: user.username, role: user.role });
    setShowUpdateModal(true);
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`/api/users/${selectedUser._id}`, form);
      toast.success('User updated');
      setShowUpdateModal(false);
      fetchUsers();
    } catch (err) {
      toast.error('Update failed');
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
  <div className="p-6 bg-amber-50">
  <h2 className="text-2xl font-bold text-red-900 mb-4">All Users</h2>
  <div className="overflow-x-auto">
    <table className="min-w-full bg-white border border-amber-200 shadow">
      <thead className="bg-red-900 text-white">
        <tr>
          <th className="py-2 px-4 text-left">Username</th>
          <th className="py-2 px-4 text-left">ID</th>
          <th className="py-2 px-4 text-left">Role</th>
          <th className="py-2 px-4 text-center">Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user._id} className="border-t hover:bg-amber-100">
            <td className="py-2 px-4">{user.username}</td>
            <td className="py-2 px-4">{user.ID}</td>
            <td className="py-2 px-4 capitalize">{user.role}</td>
            <td className="py-2 px-4 text-center space-x-4">
              <button
                className="text-red-700 hover:text-red-800"
                onClick={() => handleUpdateClick(user)}
                aria-label="Edit User"
              >
                <FaEdit />
              </button>
              <button
                className="text-red-600 hover:text-red-700"
                onClick={() => {
                  setSelectedUser(user);
                  setShowDeleteModal(true);
                }}
                aria-label="Delete User"
              >
                <FaTrash />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>

  {/* Delete Modal */}
  {showDeleteModal && (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow w-96 text-center">
        <h3 className="text-lg font-bold text-red-700 mb-4">Confirm Delete</h3>
        <p className="mb-6">
          Are you sure you want to delete <strong>{selectedUser?.username}</strong>?
        </p>
        <div className="flex justify-center space-x-4">
          <button
            onClick={handleDelete}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
          >
            Yes, Delete
          </button>
          <button
            onClick={() => setShowDeleteModal(false)}
            className="bg-amber-100 hover:bg-amber-200 text-amber-900 px-4 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )}

  {/* Update Modal */}
  {showUpdateModal && (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow w-full max-w-md">
        <h3 className="text-xl font-bold text-red-900 mb-4">Update User</h3>
        <form onSubmit={handleUpdateSubmit} className="space-y-4">
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            className="w-full border border-amber-200 p-2 rounded"
            required
          />
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="w-full border border-amber-200 p-2 rounded"
            required
          >
            <option value="admin">Admin</option>
            <option value="student">Student</option>
          </select>
          <div className="flex justify-end space-x-4">
            <button
              type="submit"
              className="bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded"
            >
              Update
            </button>
            <button
              type="button"
              onClick={() => setShowUpdateModal(false)}
              className="bg-amber-100 hover:bg-amber-200 text-amber-900 px-4 py-2 rounded"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )}

  <ToastContainer />
</div>

  );
};

export default AllUsers;
