// frontend/src/api/tasks.js
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';

// --- Utility to get authenticated client ---
const getClient = () => {
    const token = localStorage.getItem('jwtToken');
    if (!token) {
        throw new Error('No authentication token found.');
    }
    return axios.create({
        baseURL: API_BASE_URL,
        headers: {
            // Crucial: Send JWT with every protected request
            Authorization: `Bearer ${token}`,
        },
    });
};

// --- CRUD Operations ---

// 1. CREATE Task (POST /tasks)
export const createTask = (taskData) => {
    return getClient().post('/tasks', taskData);
};

// 2. READ All Tasks (GET /tasks)
export const getAllTasks = () => {
    return getClient().get('/tasks');
};

// 3. UPDATE Task (PUT /tasks/:id)
export const updateTask = (id, taskData) => {
    return getClient().put(`/tasks/${id}`, taskData);
};

// 4. DELETE Task (DELETE /tasks/:id)
export const deleteTask = (id) => {
    return getClient().delete(`/tasks/${id}`);
};