// backend/server.js
import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';

// Import Routes
import authRoutes from './routes/authRoutes.js';
import taskRoutes from './routes/taskRoutes.js';

// Load Environment Variables
dotenv.config();

const app = express();

// --- Middleware ---
app.use(cors()); // Enable CORS for frontend communication
app.use(express.json()); // Body parser for JSON requests

// --- Database Connection ---
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected successfully.');
    } catch (err) {
        console.error('MongoDB connection failed:', err.message);
        process.exit(1); // Exit process with failure
    }
};
connectDB();

// --- API Routes (Versioning) ---
// /api/v1/auth/register, /api/v1/auth/login
app.use('/api/v1/auth', authRoutes); 
app.use('/api/v1/tasks', taskRoutes);

// --- Simple Health Check ---
app.get('/', (req, res) => res.send('API is running...'));


// --- Start Server ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));