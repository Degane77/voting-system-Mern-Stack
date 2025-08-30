import User from '../Models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Sign Up
// Sign Up
export const signUp = async (req, res) => {
    const { username, role, password, ID } = req.body;
    try {
        // Check if ID is already used
        const existingUser = await User.findOne({ ID });
        if (existingUser) {
            return res.status(400).json({ message: 'ID already in use by another user' });
        }


        // Check if the user should be automatically assigned as admin
        let userRole = role; // Default role from the request body
        if (ID === 1100 && password === 'xasan@2025') {
            userRole = 'admin'; // Automatically assign admin role
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ username, role: userRole, ID, password: hashedPassword });
        await newUser.save();
        res.status(201).json({ message: 'User created successfully', user: newUser });
    } catch (error) {
        res.status(500).json({ message: 'Error creating user', error });
    }
};


// Sign In
export const signIn = async (req, res) => {
    const { ID, password } = req.body;
    try {
        const user = await User.findOne({ ID });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET, // Ensure this is defined
            { expiresIn: '1h' }
        );
        res.status(200).json({ message: 'Login successful', token });
    } catch (error) {
        console.error('Error during sign-in:', error); // Log the error for debugging
        res.status(500).json({ message: 'Error signing in', error: error.message || error });
    }
};

// Logout
export const logout = (req, res) => {
    res.status(200).json({ message: 'Logout successful' });
};

// Get All Users
export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching users', error });
    }
};





// Update User
export const updateUser = async (req, res) => {
    const { id } = req.params;
    const { username, role } = req.body;
    try {
        const updatedUser = await User.findByIdAndUpdate(id, { username, role }, { new: true });
        res.status(200).json({ message: 'User updated successfully', user: updatedUser });
    } catch (error) {
        res.status(500).json({ message: 'Error updating user', error });
    }
};

// Delete User
export const deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        await User.findByIdAndDelete(id);
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting user', error });
    }
};