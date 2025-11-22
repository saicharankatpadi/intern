// frontend/src/api/auth.js
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/v1/auth';

export const registerUser = (data) => {
    return axios.post(`${API_URL}/register`, data);
};

export const loginUser = (data) => {
    return axios.post(`${API_URL}/login`, data);
};