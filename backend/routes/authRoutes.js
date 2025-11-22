// backend/routes/authRoutes.js
import express from 'express';
import { register, login } from '../controllers/authController.js';


const router = express.Router();

// Version 1 of the API
router.post('/register', register);
router.post('/login', login);

export default router;