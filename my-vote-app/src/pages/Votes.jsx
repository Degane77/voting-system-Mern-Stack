import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Votes = () => {
  const [results, setResults] = useState([]);

  const fetchResults = async () => {
    try {
      const res = await axios.get('/api/vote/results');
      setResults(res.data);
    } catch (err) {
      toast.error('Failed to load vote results');
    }
  };

  useEffect(() => {
    fetchResults();
  }, []);

  return (
<div className="p-6 bg-amber-50">
  <h2 className="text-2xl font-bold text-red-900 mb-6">Vote Results</h2>
  <div className="overflow-x-auto">
    <table className="min-w-full bg-white border border-amber-200 shadow">
      <thead className="bg-red-900 text-white">
        <tr>
          <th className="py-2 px-4 text-left">Candidate</th>
          <th className="py-2 px-4 text-left">tittle</th>
          <th className="py-2 px-4 text-center">Total Votes</th>
        </tr>
      </thead>
      <tbody>
        {results.length > 0 ? (
          results.map((result, index) => (
            <tr key={index} className="border-t hover:bg-amber-100">
              <td className="py-2 px-4">{result.name}</td>
              <td className="py-2 px-4">{result.tittle}</td>
              <td className="py-2 px-4 text-center font-semibold text-red-800">
                {result.totalVotes}
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="3" className="text-center py-4 text-amber-700">
              No vote results found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>

  <ToastContainer />
</div>

  );
};

export default Votes;
