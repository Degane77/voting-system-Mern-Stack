import express from 'express';
import {
  createCandidate,
  getAllCandidates,
  getCandidateById,
  updateCandidate,
  deleteCandidate
} from '../controllers/candidateController.js';
import upload from '../middleware/upload.js';

const Canrouter = express.Router();

// Add candidate with image upload
Canrouter.post('/post', upload.single('image'), createCandidate);

Canrouter.get('/', getAllCandidates);
Canrouter.get('/:id', getCandidateById);
Canrouter.put('/:id', upload.single('image'), updateCandidate);
Canrouter.delete('/:id', deleteCandidate);

export default Canrouter;
