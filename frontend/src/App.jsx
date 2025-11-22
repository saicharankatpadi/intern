// frontend/src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
// Next step: Protected Dashboard
 import AdminDashboard from './pages/AdminDashboard'; // Next step: Admin Protected Dashboard

// Simple component to protect routes
const ProtectedRoute = ({ children, allowedRoles }) => {
    const token = localStorage.getItem('jwtToken');
    const role = localStorage.getItem('userRole');

    if (!token) {
        return <Navigate to="/login" replace />;
    }
    // Simple role check: If allowedRoles is provided, check if user's role is included
    if (allowedRoles && !allowedRoles.includes(role)) {
        return <div className="p-8 text-center text-red-600">Access Denied!</div>; 
    }
    return children;
};


const App = () => {
    return (
        <Router>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                
                {/* User Dashboard - Protected Route */}
               <Route 
                    path="/dashboard" 
                    element={
                        <ProtectedRoute allowedRoles={['user', 'admin']}>
                            <Dashboard />
                        </ProtectedRoute>
                    } 
                />
                
                {/* Admin Dashboard - Role-Based Access */}
               
                <Route 
                    path="/admin/dashboard" 
                    element={
                        <ProtectedRoute allowedRoles={['admin']}>
                            <AdminDashboard /> 
                        </ProtectedRoute>
                    } 
                />
                

                {/* Redirect root to login */}
                <Route path="/" element={<Navigate to="/login" replace />} />
                
            </Routes>
        </Router>
    );
};

export default App;

