import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Vote = () => {
  const [candidates, setCandidates] = useState([]);
  const [votedCandidates, setVotedCandidates] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const res = await axios.get('/api/candidate');
        setCandidates(res.data);
      } catch (error) {
        toast.error('Failed to fetch candidates');
      }
    };

    fetchCandidates();
  }, []);
  useEffect(() => {
  const role = localStorage.getItem('userRole');
  if (role && role !== 'student') {
    toast.error('Only students can vote');
    navigate('/');
  }
}, []);


  const handleVote = async (candidateId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('You must be logged in to vote');
      return navigate('/login');
    }

    try {
      await axios.post(
        '/api/vote/post',
        { candidateId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const votedCandidate = candidates.find((c) => c._id === candidateId);
      setVotedCandidates([...votedCandidates, votedCandidate]);
      toast.success('🗳️ Your vote has been cast!');
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to vote';
      toast.error('❌ ' + msg);
    }
  };

  return (
    <>
      <Header />
      <ToastContainer />
      <div className="min-h-screen bg-amber-50 py-10 px-4">
        <h2 className="text-3xl font-bold text-red-900 text-center mb-10">🗳️ Choose Your Candidate</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {candidates.map((candidate) => {
            const alreadyVoted = votedCandidates.find((v) => v._id === candidate._id);
            const hasVotedForSameTittle = votedCandidates.some((v) => v.tittle === candidate.tittle);
            const reachedMaxVotes = votedCandidates.length >= 2;
            const disableButton = hasVotedForSameTittle || reachedMaxVotes;

            return (
              <div key={candidate._id} className="bg-white rounded-xl shadow-md p-6 text-center">
                {candidate.image && (
                  <img
                    src={`http://localhost:7000/${candidate.image.replace(/\\/g, '/')}`}
                    alt={candidate.name}
                    className="w-32 h-32 object-cover rounded-full mx-auto mb-4"
                  />
                )}
                <h3 className="text-xl font-semibold text-red-900">{candidate.name}</h3>
                <p className="text-yellow-400 font-medium mb-2">{candidate.tittle}</p>
                <p className="text-red-800 text-sm mb-4">{candidate.description}</p>

                <button
                  onClick={() => handleVote(candidate._id)}
                  disabled={disableButton || alreadyVoted}
                  className={`w-full font-semibold px-4 py-2 rounded-lg transition 
                    ${
                      alreadyVoted
                        ? 'bg-yellow-800 text-white cursor-default'
                        : disableButton
                        ? 'bg-gray-400 text-white cursor-not-allowed'
                        : 'bg-red-900 hover:bg-yellow-400 hover:text-red-900 text-white'
                    }`}
                >
                  {alreadyVoted
                    ? '✅ Voted'
                    : hasVotedForSameTittle
                    ? '❌ Already voted for this position'
                    : reachedMaxVotes
                    ? '❌ Max votes reached'
                    : 'Vote Now'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Vote;
