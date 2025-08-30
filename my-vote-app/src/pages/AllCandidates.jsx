import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaEdit, FaTrash } from 'react-icons/fa';

const AllCandidates = () => {
  const [candidates, setCandidates] = useState([]);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [updateForm, setUpdateForm] = useState({
    name: '',
    tittle: '',
    description: '',
    image: null,
  });

  const fetchCandidates = async () => {
    try {
      const res = await axios.get('/api/candidate');
      setCandidates(res.data);
    } catch (error) {
      toast.error('Failed to fetch candidates');
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  const handleDelete = async () => {
    try {
      await axios.delete(`/api/candidate/${selectedCandidate._id}`);
      toast.success('Candidate deleted');
      setShowDeleteModal(false);
      fetchCandidates();
    } catch (error) {
      toast.error('Delete failed');
    }
  };

  const handleUpdateClick = (candidate) => {
    setSelectedCandidate(candidate);
    setUpdateForm({
      name: candidate.name,
      tittle: candidate.tittle,
      description: candidate.description,
      image: null,
    });
    setShowUpdateModal(true);
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('name', updateForm.name);
      formData.append('tittle', updateForm.tittle);
      formData.append('description', updateForm.description);
      if (updateForm.image) {
        formData.append('image', updateForm.image);
      }

      await axios.put(`/api/candidate/${selectedCandidate._id}`, formData);
      toast.success('Candidate updated');
      setShowUpdateModal(false);
      fetchCandidates();
    } catch (error) {
      toast.error('Update failed');
    }
  };

  const handleInputChange = (e) => {
    setUpdateForm({ ...updateForm, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setUpdateForm({ ...updateForm, image: e.target.files[0] });
  };

  return (
    <div className="px-4 py-6 sm:px-6 lg:px-8 bg-amber-50 min-h-screen">
      <h2 className="text-2xl font-bold text-red-900 mb-6 text-center sm:text-left">All Candidates</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-amber-200 rounded-lg shadow">
          <thead className="bg-red-900 text-white">
            <tr>
              <th className="py-3 px-4 text-left">Image</th>
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">Tittle</th>
              <th className="py-3 px-4 text-left">Description</th>
              <th className="py-3 px-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map((candidate) => (
              <tr key={candidate._id} className="border-t hover:bg-amber-100 text-sm sm:text-base">
                <td className="py-2 px-4">
                  {candidate.image ? (
                    <img
                      src={`http://localhost:7000/${candidate.image}`}
                      alt="candidate"
                      className="w-12 h-12 object-cover rounded"
                    />
                  ) : (
                    <span>No image</span>
                  )}
                </td>
                <td className="py-2 px-4">{candidate.name}</td>
                <td className="py-2 px-4">{candidate.tittle}</td>
                <td className="py-2 px-4">{candidate.description}</td>
                <td className="py-2 px-4 text-center space-x-3">
                  <button
                    className="text-red-700 hover:text-red-900"
                    onClick={() => handleUpdateClick(candidate)}
                  >
                    <FaEdit />
                  </button>
                  <button
                    className="text-red-600 hover:text-red-800"
                    onClick={() => {
                      setSelectedCandidate(candidate);
                      setShowDeleteModal(true);
                    }}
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
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <div className="bg-white p-6 rounded shadow w-full max-w-sm text-center">
            <h3 className="text-lg font-bold text-red-700 mb-4">Confirm Delete</h3>
            <p className="mb-6">
              Are you sure you want to delete <strong>{selectedCandidate?.name}</strong>?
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
                className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Update Modal */}
      {showUpdateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <div className="bg-white p-6 rounded shadow w-full max-w-md">
            <h3 className="text-xl font-bold text-red-900 mb-4">Update Candidate</h3>
            <form onSubmit={handleUpdateSubmit} encType="multipart/form-data" className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={updateForm.name}
                onChange={handleInputChange}
                className="w-full border border-amber-300 p-2 rounded"
                required
              />
              <input
                type="text"
                name="tittle"
                placeholder="Tittle"
                value={updateForm.tittle}
                onChange={handleInputChange}
                className="w-full border border-amber-300 p-2 rounded"
                required
              />
              <textarea
                name="description"
                placeholder="Description"
                value={updateForm.description}
                onChange={handleInputChange}
                className="w-full border border-amber-300 p-2 rounded"
              />
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full"
              />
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
                  className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded"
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

export default AllCandidates;
