// backend/controllers/authController.js
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// --- Helper Functions ---

const signToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, {
        expiresIn: '1d', 
    });
};

// --- API Logic ---

// 1. User Registration (POST /api/v1/auth/register)
export const register = async (req, res) => {
    // Note: Added firstName to destructuring and required check
    const { firstName, username, email, password } = req.body; 
    try {
        // Input Validation (checks against required fields in the schema)
        if (!firstName || !username || !email || !password) {
            return res.status(400).json({ message: 'Please provide all required fields.' });
        }

        // Check if user already exists
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: 'User with this email already exists.' });
        }
        
        // Password hashing is handled by the UserSchema.pre('save') hook

        user = await User.create({
            firstName,
            username,
            email,
            password, 
        });

        const token = signToken(user._id, user.role);

        res.status(201).json({ 
            token, 
            user: { id: user._id, username: user.username, email: user.email, role: user.role } 
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during registration.' });
    }
};

// 2. User Login (POST /api/v1/auth/login)
export const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        if (!email || !password) {
            return res.status(400).json({ message: 'Please provide email and password.' });
        }

        // Must explicitly select the password field
        const user = await User.findOne({ email }).select('+password'); 

        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        // Use the custom method defined on the User model
        const isMatch = await user.matchPassword(password); 

        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        const token = signToken(user._id, user.role);

        res.status(200).json({ 
            token, 
            user: { id: user._id, username: user.username, email: user.email, role: user.role } 
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during login.' });
    }
};