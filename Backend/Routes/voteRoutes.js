import express from 'express';
import {
  castVote,
  getAllVotes,
  getVoteResults,
  getVoteByUser
} from '../controllers/voteController.js';

import authMiddleware from '../middleware/authMiddleware.js'; // Protect routes

const Voterouter = express.Router();

// ✅ Cast a vote (voter only, must be logged in)
Voterouter.post('/post', authMiddleware, castVote);

// ✅ Get all votes (admin only - you can restrict later if needed)
Voterouter.get('/', authMiddleware, getAllVotes);

// ✅ Get results (open to all or protect with admin)
Voterouter.get('/results', getVoteResults);

// ✅ Get a user's vote (admin or self)
Voterouter.get('/user/:userId', authMiddleware, getVoteByUser);

export default Voterouter;
