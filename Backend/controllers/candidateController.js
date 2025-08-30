import Candidate from '../Models/Candidate.js';

// @desc    Create a new candidate
// @route   POST /api/candidates
// @access  Admin (ideally protected)
export const createCandidate = async (req, res) => {
  try {
    const { name, tittle, description } = req.body;
    const image = req.file ? req.file.path : null;

    // 🔐 Check if candidate already exists (by name )
    const existingCandidate = await Candidate.findOne({ name });
    if (existingCandidate) {
      return res.status(400).json({ message: 'Candidate already exists with this name' });
    }

    const candidate = new Candidate({
      name,
      tittle,
      description,
      image,
    });

    await candidate.save();
    res.status(201).json({ message: 'Candidate created successfully', candidate });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// @desc    Get all candidates
// @route   GET /api/candidates
// @access  Public
export const getAllCandidates = async (req, res) => {
  try {
    const candidates = await Candidate.find().sort({ createdAt: -1 });
    res.status(200).json(candidates);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get candidate by ID
// @route   GET /api/candidates/:id
// @access  Public
export const getCandidateById = async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id);
    if (!candidate) {
      return res.status(404).json({ message: 'Candidate not found' });
    }
    res.status(200).json(candidate);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update candidate by ID
// @route   PUT /api/candidates/:id
// @access  Admin
export const updateCandidate = async (req, res) => {
  try {
    const { name, tittle, description, image } = req.body;

    const candidate = await Candidate.findById(req.params.id);
    if (!candidate) {
      return res.status(404).json({ message: 'Candidate not found' });
    }

    candidate.name = name || candidate.name;
    candidate.tittle = tittle || candidate.tittle;
    candidate.description = description || candidate.description;
    candidate.image = image || candidate.image;

    await candidate.save();
    res.status(200).json({ message: 'Candidate updated', candidate });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete candidate by ID
// @route   DELETE /api/candidates/:id
// @access  Admin
export const deleteCandidate = async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id);
    if (!candidate) {
      return res.status(404).json({ message: 'Candidate not found' });
    }

    await candidate.deleteOne();
    res.status(200).json({ message: 'Candidate deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
