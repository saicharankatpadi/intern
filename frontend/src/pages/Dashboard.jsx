import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify'; // 🔑 NEW: Toast Imports
import 'react-toastify/dist/ReactToastify.css'; // 🔑 NEW: Toast Styles
import { getAllTasks, createTask, updateTask, deleteTask } from '../api/valid';

// --- Utility Components (Button and Skeleton) ---

const Button = ({ children, onClick, color = 'blue', disabled = false, className = '' }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className={`px-4 py-2 text-sm font-medium rounded-lg transition duration-150 ease-in-out ${
            disabled ? 'bg-gray-400 cursor-not-allowed' : 
            color === 'blue' ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md' :
            color === 'red' ? 'bg-red-600 hover:bg-red-700 text-white shadow-md' :
            color === 'green' ? 'bg-green-600 hover:bg-green-700 text-white shadow-md' :
            'bg-gray-200 hover:bg-gray-300 text-gray-800'
        } ${className}`}
    >
        {children}
    </button>
);

// 🔑 NEW: Skeleton Loader Component for polish
const SkeletonTaskItem = () => (
    <div className="flex justify-between items-center p-5 bg-white border border-gray-200 rounded-xl shadow-lg animate-pulse">
        <div className="space-y-2 w-full">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-3 bg-gray-200 rounded w-1/2"></div>
        </div>
        <div className="h-8 bg-gray-200 rounded w-16"></div>
    </div>
);


// =======================================================
// Task Manager Component (Main Dashboard Logic)
// =======================================================
const TaskManager = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [currentTask, setCurrentTask] = useState(null); 
    const navigate = useNavigate();
    
    const userRole = localStorage.getItem('userRole'); 
    const userId = localStorage.getItem('userId'); 

    const handleLogout = () => {
        localStorage.removeItem('jwtToken');
        localStorage.removeItem('userRole');
        localStorage.removeItem('userId');
        navigate('/login');
    };

    const fetchTasks = async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await getAllTasks();
            setTasks(res.data.data);
        } catch (err) {
            if (err.response?.status === 401 || err.response?.status === 403) {
                 toast.error('Session expired or unauthorized. Logging out...');
                 setTimeout(handleLogout, 2000); 
            } else {
                 toast.error(err.response?.data?.message || 'Failed to fetch tasks.');
                 setError(err.response?.data?.message || 'Failed to fetch tasks.');
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // --- CRUD Handlers ---

    const handleSave = async (data) => {
        setLoading(true);
        setError(null);
        const isUpdate = currentTask && currentTask._id;
        try {
            if (isUpdate) {
                await updateTask(currentTask._id, data);
                toast.success(`Task "${data.title}" updated successfully!`);
            } else {
                await createTask(data);
                toast.success(`Task "${data.title}" created successfully!`);
            }
            setCurrentTask(null); 
            await fetchTasks(); 
        } catch (err) {
            // Display error from backend (e.g., 403 Forbidden message)
            const message = err.response?.data?.message || `Failed to ${isUpdate ? 'update' : 'create'} task.`;
            toast.error(message);
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this task?')) return;
        setLoading(true);
        setError(null);
        try {
            await deleteTask(id);
            await fetchTasks();
            toast.info('Task deleted.');
        } catch (err) {
            const message = err.response?.data?.message || 'Failed to delete task.';
            toast.error(message);
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    // --- Task Form Component (Nested) ---
    const TaskForm = ({ task, onSave, onCancel }) => {
        const [formData, setFormData] = useState(task || { title: '', description: '', status: 'To Do' });
        const [validationError, setValidationError] = useState('');

        const handleSubmit = (e) => {
            e.preventDefault();
            
            // 🔑 NEW: Client-side Input Validation
            if (!formData.title.trim()) {
                setValidationError('Task Title is required.');
                toast.warn('Task Title is required.');
                return;
            }
            setValidationError('');
            onSave(formData);
        };

        return (
            <div className="p-8 bg-white rounded-2xl shadow-2xl border border-blue-100 mb-8 transition-all duration-300">
                <h3 className="text-2xl font-bold text-blue-800 mb-6">{task ? 'Edit Task' : 'Create New Task'}</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="text"
                        placeholder="Task Title (required)"
                        required
                        value={formData.title}
                        onChange={(e) => {
                            setFormData({ ...formData, title: e.target.value });
                            // Clear validation error when user starts typing
                            if (validationError && e.target.value.trim()) setValidationError(''); 
                        }}
                        // 🔑 NEW: Highlight field if invalid
                        className={`w-full p-3 border rounded-lg shadow-sm focus:ring-purple-500 focus:border-purple-500 ${validationError ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {validationError && <p className="text-red-500 text-sm">{validationError}</p>}
                    
                    <textarea
                        placeholder="Description"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-purple-500 focus:border-purple-500"
                        rows="4"
                    />
                    <div className="flex space-x-4 items-center">
                        <label className="text-gray-700 font-medium">Status:</label>
                        <select
                            value={formData.status}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                            className="p-3 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                        >
                            <option value="To Do">To Do</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Done">Done</option>
                        </select>
                    </div>

                    <div className="flex justify-end space-x-3 pt-4">
                        {task && (
                            <Button type="button" onClick={onCancel} color="gray" disabled={loading}>Cancel Edit</Button>
                        )}
                        <Button type="submit" color="green" disabled={loading}>
                            {/* 🔑 NEW: Button disabling with loading state */}
                            {loading ? (task ? 'Updating...' : 'Adding...') : (task ? 'Update Task' : 'Add New Task')}
                        </Button>
                    </div>
                </form>
            </div>
        );
    };

    // --- Task Item Component (Nested) ---
    const TaskItem = ({ task }) => {
        // UI visibility check: is the user admin OR the task owner?
        const isAuthorizedToEdit = userRole === 'admin' || task.userId === userId;

        return (
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-5 bg-white border border-gray-200 rounded-xl shadow-lg hover:shadow-xl transition duration-300 hover:border-purple-300">
                <div className="mb-2 md:mb-0">
                    <h4 className="text-xl font-bold text-gray-800">{task.title}</h4>
                    <p className="text-sm text-gray-500 mt-1">{task.description}</p>
                    {userRole === 'admin' && task.userId && (
                        <p className="text-xs text-purple-500 mt-2 font-medium bg-purple-50 p-1 rounded inline-block">
                            Owner ID: {task.userId.substring(0, 8)}...
                        </p>
                    )}
                </div>
                <div className="flex items-center space-x-3 flex-shrink-0">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                        task.status === 'Done' ? 'bg-green-100 text-green-800' :
                        task.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                    }`}>
                        {task.status}
                    </span>
                    
                    {isAuthorizedToEdit && (
                        <>
                        <Button onClick={() => setCurrentTask(task)} color="gray" className="text-xs" disabled={loading}>Edit</Button>
                        <Button onClick={() => handleDelete(task._id)} color="red" className="text-xs" disabled={loading}>Delete</Button>
                        </>
                    )}
                    {!isAuthorizedToEdit && userRole === 'user' && (
                        <span className="text-xs text-gray-400">View Only</span>
                    )}
                </div>
            </div>
        );
    };

    // =======================================================
    // Main Render
    // =======================================================
    return (
        <div className="min-h-screen bg-gray-50 p-6 sm:p-10">
            {/* 🔑 NEW: Toast Container must be present once */}
            <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />
            
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center pb-6 border-b-4 border-purple-400 mb-8">
                <h1 className="text-4xl font-extrabold text-purple-900 flex items-center">
                    Prime Trade Dashboard 📈
                </h1>
                <div className="flex items-center space-x-4 mt-4 md:mt-0">
                    <span className={`text-lg font-semibold px-3 py-1 rounded-full ${userRole === 'admin' ? 'bg-purple-600 text-white shadow-lg' : 'bg-blue-100 text-blue-800'}`}>
                        Role: {userRole ? userRole.toUpperCase() : 'N/A'}
                    </span>
                    <Button onClick={handleLogout} color="red">Logout</Button>
                </div>
            </header>

            {userRole === 'admin' && (
                <div className="p-4 mb-6 bg-yellow-50 border-l-4 border-yellow-500 text-yellow-800 font-bold rounded-md shadow-md">
                    <p>⚠️ ADMIN VIEW: Full access to all {tasks.length} system tasks.</p>
                </div>
            )}
            
            {/* Error Message Display is now primarily handled by ToastContainer, but we keep the block for persistence */}
            {error && (
                <div className="p-4 mb-6 text-red-700 bg-red-100 border border-red-300 rounded-lg font-medium shadow-sm">{error}</div>
            )}
            
            <TaskForm 
                key={currentTask?._id || 'new'} 
                task={currentTask} 
                onSave={handleSave} 
                onCancel={() => setCurrentTask(null)}
            />
            
            <h2 className="text-3xl font-bold text-gray-700 mb-6 mt-10 border-b pb-2">Task List ({tasks.length})</h2>
            <div className="space-y-5">
                {/* 🔑 NEW: Skeleton Loader rendering */}
                {loading ? (
                    <>
                        <SkeletonTaskItem /><SkeletonTaskItem /><SkeletonTaskItem />
                    </>
                ) : (
                    <>
                        {tasks.length === 0 ? (
                            <p className="text-center text-gray-500 p-10 border-2 border-dashed border-gray-300 rounded-lg">No tasks found. Get started by creating one above!</p>
                        ) : (
                            tasks.map(task => (
                                <TaskItem key={task._id} task={task} />
                            ))
                        )}
                    </>
                )}
            </div>

            <footer className="mt-16 text-center text-gray-500 text-sm border-t pt-4">
                © {new Date().getFullYear()} Prime Trade AI Intern Project.
            </footer>
        </div>
    );
};

export default TaskManager;