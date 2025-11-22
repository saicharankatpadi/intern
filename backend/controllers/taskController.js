// backend/controllers/taskController.js
import Task from '../models/Task.js';

// --- Create Task (POST /api/v1/tasks) ---
export const createTask = async (req, res) => {
    try {
        const userId = req.user.id; // From JWT
        const { title, description, status } = req.body;

        if (!title) {
            return res.status(400).json({ message: 'Task title is required.' });
        }

        const task = await Task.create({ title, description, status, userId });
        res.status(201).json({ success: true, data: task });
    } catch (error) {
        res.status(500).json({ message: 'Server error creating task.' });
    }
};

// --- Get All Tasks (READ) (GET /api/v1/tasks) ---
export const getTasks = async (req, res) => {
    try {
        const { role, id } = req.user;
        // 🔑 Extract query parameters for filtering/sorting
        const { status, sortBy } = req.query; 

        let query = {};
        let sortOptions = { createdAt: -1 }; // Default: Sort by newest first

        // 1. Role-Based Access Control (RBAC) - Ownership Filtering
        if (role === 'user') {
            query.userId = id; 
        } 
        
        // 2. Status Filtering
        if (status) {
            query.status = status;
        }

        // 3. Sorting Logic
        if (sortBy) {
            const parts = sortBy.split(':'); 
            if (parts.length === 2) {
                const field = parts[0];
                const direction = parts[1];
                sortOptions = { [field]: direction === 'desc' ? -1 : 1 };
            }
        }

        const tasks = await Task.find(query).sort(sortOptions);

        res.status(200).json({ success: true, count: tasks.length, data: tasks });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching tasks.' });
    }
};

// --- Update Task (PUT /api/v1/tasks/:id) ---
export const updateTask = async (req, res) => {
    try {
        let task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ message: 'Task not found.' });

        // FIX for Update RBAC: Check if Admin OR Owner
        if (req.user.role !== 'admin' && task.userId.toString() !== req.user.id.toString()) {
            return res.status(403).json({ message: 'Forbidden: Not authorized to update this task.' });
        }

        task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        res.status(200).json({ success: true, data: task });
    } catch (error) {
        res.status(500).json({ message: 'Server error updating task.' });
    }
};

// --- Delete Task (DELETE /api/v1/tasks/:id) ---
export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ message: 'Task not found.' });

        // FIX for Delete RBAC: Check if Admin OR Owner
        if (req.user.role !== 'admin' && task.userId.toString() !== req.user.id.toString()) {
            return res.status(403).json({ message: 'Forbidden: Not authorized to delete this task.' });
        }

        await task.deleteOne(); 

        res.status(200).json({ success: true, message: 'Task successfully removed.' });
    } catch (error) {
        console.error(error); 
        res.status(500).json({ message: 'Server error deleting task.' });
    }
};