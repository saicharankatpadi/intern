// backend/middleware/auth.js
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Protect function: Checks for a valid JWT token
export const protect = async (req, res, next) => {
    let token;

    // 1. Check if token exists in the header (e.g., Authorization: Bearer <token>)
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Extract the token (remove "Bearer ")
            token = req.headers.authorization.split(' ')[1];

            // 2. Verify the token using the secret
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // 3. Find the user associated with the token ID
            // We select only the id and role from the User model for efficiency and security
            const user = await User.findById(decoded.id).select('role');
            
            if (!user) {
                return res.status(401).json({ message: 'User belonging to this token no longer exists.' });
            }

            // 4. Attach the user's ID and Role to the request object (req.user)
            req.user = { 
                id: user._id, 
                role: user.role 
            };

            next(); // Move to the next middleware or controller function
        } catch (error) {
            console.error(error);
            return res.status(401).json({ message: 'Not authorized, token failed or expired.' });
        }
    }

    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token provided.' });
    }
};

// Role Check middleware (Optional, but useful for strict routing)
export const roleCheck = (allowedRoles) => (req, res, next) => {
    // Check if req.user exists (set by the 'protect' middleware)
    if (!req.user || !req.user.role) {
        return res.status(500).json({ message: 'Role check failed: User information missing.' });
    }

    // Check if the user's role is included in the array of allowed roles
    if (!allowedRoles.includes(req.user.role)) {
        return res.status(403).json({ message: `Forbidden: Role ${req.user.role} is not allowed to access this resource.` });
    }

    next();
};