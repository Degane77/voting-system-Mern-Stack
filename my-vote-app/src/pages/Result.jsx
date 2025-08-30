import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import { FaHandshake, FaBalanceScale, FaUsers, FaVoteYea, FaShieldAlt, FaGavel, FaPeace } from 'react-icons/fa';
import 'react-toastify/dist/ReactToastify.css';

const Result = () => {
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

  const principles = [
    { icon: <FaHandshake />, text: 'Fair Agreement for All' },
    { icon: <FaBalanceScale />, text: 'Justice in Every Vote' },
    { icon: <FaUsers />, text: 'People’s Voice Matters' },
    { icon: <FaVoteYea />, text: 'Free and Transparent Voting' },
    { icon: <FaShieldAlt />, text: 'Secure Voting Process' },
    { icon: <FaGavel />, text: 'Respect the Final Decision' },
    { icon: <FaPeace />, text: 'Peaceful Coexistence' },
  ];

  return (
    <>
      <Header />

      {/* Principles */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 p-6">
        {principles.map((item, index) => (
          <div key={index} className="bg-red-900 text-white p-4 rounded shadow flex items-center space-x-4">
            <div className="text-3xl">{item.icon}</div>
            <div className="text-sm font-medium">{item.text}</div>
          </div>
        ))}
      </div>

      {/* Vote Results */}
      <div className="p-6 mb-32 bg-amber-50">
        <h2 className="text-2xl font-bold text-red-900 mb-6">Vote Results</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.length > 0 ? (
            results.map((result, index) => (
              <div key={index} className="bg-white border border-yellow-100 shadow rounded p-4">
                {/* ✅ Candidate Image */}
                {result.image && (
                  <img
                    src={`http://localhost:7000/${result.image}`}
                    alt={result.name}
                    className="w-full h-48 object-cover rounded mb-4"
                  />
                )}
                <h3 className="text-xl font-bold text-red-900">{result.name}</h3>
                <p className="text-yellow-400 mb-2">{result.tittle}</p>
                <div className="text-lg font-semibold text-red-800">
                  Total Votes: {result.totalVotes}
                </div>
              </div>
            ))
          ) : (
            <div className="text-red-700 col-span-full text-center">No vote results found</div>
          )}
        </div>
      </div>

      <ToastContainer />
      <Footer />
    </>
  );
};

export default Result;
