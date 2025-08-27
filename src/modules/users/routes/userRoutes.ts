import { Router } from 'express';
import { createUser, getUserById, getUsers } from '../controllers/userController';

const router = Router();

// POST /users - Create a new user
router.post('/', createUser);

// GET /users - Filter users by name, email, and birthdate
router.get('/', getUsers);

// GET /users/:id - Get user by ID
router.get('/:id', getUserById);

export default router;
