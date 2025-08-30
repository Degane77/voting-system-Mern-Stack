import React, { useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AddCandidate = () => {
  const [formData, setFormData] = useState({
    name: '',
    tittle: '',
    description: '',
    image: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, image: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('tittle', formData.tittle);
      data.append('description', formData.description);
      if (formData.image) {
        data.append('image', formData.image);
      }

      const res = await axios.post('/api/candidate/post', data);
      toast.success('Candidate added successfully!');
      setFormData({
        name: '',
        tittle: '',
        description: '',
        image: null,
      });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error adding candidate');
    }
  };

  return (
   <div className="max-w-2xl mx-auto bg-white p-8 rounded shadow">
  <h2 className="text-2xl font-bold mb-6 text-red-900">Add Candidate</h2>
  <form onSubmit={handleSubmit} className="space-y-4" encType="multipart/form-data">
    <div>
      <label className="block mb-1 text-red-900 font-semibold">Name</label>
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        required
        className="w-full border border-amber-200 p-2 rounded"
      />
    </div>

    <div>
      <label className="block mb-1 text-red-900 font-semibold">Tittle</label>
      <select
        name="tittle"
        value={formData.tittle}
        onChange={handleChange}
        required
        className="w-full border border-amber-200 p-2 rounded"
      >
        <option value="">-- Select Tittle --</option>
        <option value="Musharax Goodmiye midowga ardayda">
          Musharax Goodmiye midowga ardayda
        </option>
        <option value="Musharax Goodmiye ku xigeen midowga ardayda">
          Musharax Goodmiye ku xigeen midowga ardayda
        </option>
      </select>
    </div>

    <div>
      <label className="block mb-1 text-red-900 font-semibold">Description</label>
      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        className="w-full border border-amber-200 p-2 rounded"
      ></textarea>
    </div>

    <div>
      <label className="block mb-1 text-red-900 font-semibold">Image</label>
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="w-full"
      />
    </div>

    <button
      type="submit"
      className="bg-red-700 text-white px-6 py-2 rounded hover:bg-red-800"
    >
      Submit
    </button>
  </form>
  <ToastContainer />
</div>

  );
};

export default AddCandidate;
