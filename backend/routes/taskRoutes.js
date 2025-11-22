// backend/routes/taskRoutes.js

import express from 'express';
import { protect } from '../middleware/auth.js'; // For securing the routes
import { // Controller functions for CRUD
    createTask, 
    getTasks, 
    updateTask, 
    deleteTask 
} from '../controllers/taskController.js'; 

const router = express.Router();

// --- ALL routes below require authentication (JWT) ---

router.route('/')
    .post(protect, createTask) // Create Task
    .get(protect, getTasks);   // Get All Tasks (Scope handled in controller)
    
router.route('/:id')
    .put(protect, updateTask)   // Update Task (Ownership check in controller)
    .delete(protect, deleteTask); // Delete Task (Ownership check in controller)

export default router;