// frontend/src/pages/AdminDashboard.jsx
import React from 'react';
import TaskManager from './Dashboard'; // Import the existing TaskManager/Dashboard component

const AdminDashboard = () => {
    // We are simply reusing the main Dashboard component
    // because its logic already handles the 'admin' role visibility and features.
    
    // In a real application, this component might contain user management or
    // system settings panels unique to administrators.

    return (
        <TaskManager />
    );
};

export default AdminDashboard;