import express from 'express';
import {
    signUp,
    signIn,
    logout,
    getAllUsers,
 
    updateUser,
    deleteUser
} from '../controllers/UserController.js';

const router = express.Router();

// Route for user sign-up
router.post('/signup', signUp);

// Route for user sign-in
router.post('/signin', signIn);

// Route for user logout
router.post('/logout', logout);

// Route to get all users
router.get('/', getAllUsers);
// Route to update a user by ID
router.put('/:id', updateUser);
// Route to delete a user by ID
router.delete('/:id', deleteUser);

export default router;