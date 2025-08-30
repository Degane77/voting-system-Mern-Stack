import mongoose from 'mongoose';

const candidateSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  tittle: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: false,
    trim: true,
  },
  image: {
    type: String, // This will store the image URL or path
    required: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

const Candidate = mongoose.model('Candidate', candidateSchema);

export default Candidate;
