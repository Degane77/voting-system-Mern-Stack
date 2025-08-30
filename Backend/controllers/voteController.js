import Vote from '../Models/Vote.js';
import User from '../Models/User.js';
import Candidate from '../Models/Candidate.js';

// @desc    Cast a vote
// @route   POST /api/votes
// @access  Protected (voter only)
export const castVote = async (req, res) => {
  try {
    const { candidateId } = req.body;
    const voterId = req.user._id;

    // 🔒 1. Role check
    if (req.user.role !== 'student') {
      return res.status(403).json({ message: 'Only students are allowed to vote' });
    }

    // 2. Check if candidate exists
    const candidate = await Candidate.findById(candidateId);
    if (!candidate) {
      return res.status(404).json({ message: 'Candidate not found' });
    }

    // 3. Check existing votes
    const existingVotes = await Vote.find({ voter: voterId }).populate('candidate');

    if (existingVotes.length >= 2) {
      return res.status(400).json({ message: 'You can vote only for two candidates' });
    }

    const hasSameTittle = existingVotes.some(
      (vote) => vote.candidate.tittle === candidate.tittle
    );
    if (hasSameTittle) {
      return res.status(400).json({ message: `You have already voted for a candidate with the tittle "${candidate.tittle}"` });
    }

    // 4. Save vote
    const vote = new Vote({
      voter: voterId,
      candidate: candidateId,
    });

    await vote.save();
    res.status(201).json({ message: 'Vote cast successfully', vote });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// @desc    Get all votes
// @route   GET /api/votes
// @access  Admin
export const getAllVotes = async (req, res) => {
  try {
    const votes = await Vote.find()
      .populate('voter', 'username email')
      .populate('candidate', 'name party');

    res.status(200).json(votes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Count votes per candidate
// @route   GET /api/votes/results
// @access  Public or Admin
export const getVoteResults = async (req, res) => {
  try {
    const results = await Vote.aggregate([
      {
        $group: {
          _id: '$candidate',
          totalVotes: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: 'candidates',
          localField: '_id',
          foreignField: '_id',
          as: 'candidate'
        }
      },
      {
        $unwind: '$candidate'
      },
      {
        $project: {
          _id: 0,
          candidateId: '$candidate._id',
          name: '$candidate.name',
          image:'$candidate.image',
          tittle: '$candidate.tittle',
          totalVotes: 1
        }
      },
      { $sort: { totalVotes: -1 } }
    ]);

    res.status(200).json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get vote by voter ID
// @route   GET /api/votes/user/:userId
// @access  Admin or Self
export const getVoteByUser = async (req, res) => {
  try {
    const vote = await Vote.findOne({ voter: req.params.userId })
      .populate('candidate', 'name party');

    if (!vote) {
      return res.status(404).json({ message: 'Vote not found for this user' });
    }

    res.status(200).json(vote);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
