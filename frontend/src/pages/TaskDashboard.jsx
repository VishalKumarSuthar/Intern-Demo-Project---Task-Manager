import { useState, useEffect } from 'react';
import api from '../services/api';
import { Plus, Trash2, Edit2, CheckCircle, Circle, Search, Loader2 } from 'lucide-react';

const TaskDashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all'); // all, pending, completed
    const [search, setSearch] = useState('');
    const [isCreating, setIsCreating] = useState(false);

    // Form state
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [editingTask, setEditingTask] = useState(null);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const { data } = await api.get('/tasks');
            if (data.success) {
                setTasks(data.data);
            }
        } catch (error) {
            console.error('Error fetching tasks:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateTask = async (e) => {
        e.preventDefault();
        try {
            const { data } = await api.post('/tasks', { title, description });
            if (data.success) {
                setTasks([data.data, ...tasks]);
                setTitle('');
                setDescription('');
                setIsCreating(false);
            }
        } catch (error) {
            console.error('Error creating task:', error);
        }
    };

    const handleUpdateTask = async (e) => {
        e.preventDefault();
        if (!editingTask) return;
        try {
            const { data } = await api.put(`/tasks/${editingTask._id}`, { title, description });
            if (data.success) {
                setTasks(tasks.map(t => t._id === editingTask._id ? data.data : t));
                setEditingTask(null);
                setTitle('');
                setDescription('');
            }
        } catch (error) {
            console.error('Error updating task:', error);
        }
    };

    const handleDeleteTask = async (id) => {
        if (!window.confirm('Are you sure you want to delete this task?')) return;
        try {
            await api.delete(`/tasks/${id}`);
            setTasks(tasks.filter(t => t._id !== id));
        } catch (error) {
            console.error('Error deleting task:', error);
        }
    };

    const toggleStatus = async (task) => {
        try {
            const newStatus = task.status === 'completed' ? 'pending' : 'completed';
            // Optimistic update
            setTasks(tasks.map(t => t._id === task._id ? { ...t, status: newStatus } : t));

            await api.put(`/tasks/${task._id}`, { status: newStatus });
        } catch (error) {
            console.error('Error updating status:', error);
            fetchTasks(); // Revert on error
        }
    };

    const filteredTasks = tasks.filter(task => {
        const matchesFilter = filter === 'all' ? true : task.status === filter;
        const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    if (loading) return (
        <div className="flex justify-center items-center h-full">
            <Loader2 className="animate-spin h-8 w-8 text-indigo-600" />
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-900">My Tasks</h1>
                <button
                    onClick={() => { setIsCreating(true); setEditingTask(null); setTitle(''); setDescription(''); }}
                    className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
                >
                    <Plus className="h-5 w-5 mr-2" />
                    New Task
                </button>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                    <Search className="absolute top-3 left-3 h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search tasks..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="pl-10 w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                    />
                </div>
                <div className="flex gap-2">
                    {['all', 'pending', 'completed'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-2 rounded-md capitalize ${filter === f ? 'bg-indigo-100 text-indigo-700' : 'bg-white text-gray-600 border border-gray-300'
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* Create/Edit Form Modal or Inline */}
            {(isCreating || editingTask) && (
                <div className="mb-6 bg-white p-6 rounded-lg shadow-md border border-gray-200">
                    <h3 className="text-lg font-medium mb-4">{editingTask ? 'Edit Task' : 'Create Task'}</h3>
                    <form onSubmit={editingTask ? handleUpdateTask : handleCreateTask}>
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                            <input
                                type="text"
                                required
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                                rows="3"
                            ></textarea>
                        </div>
                        <div className="flex gap-2 justify-end">
                            <button
                                type="button"
                                onClick={() => { setIsCreating(false); setEditingTask(null); }}
                                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                            >
                                {editingTask ? 'Update' : 'Create'}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Task List */}
            <div className="space-y-4">
                {filteredTasks.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                        No tasks found. Start by creating one!
                    </div>
                ) : (
                    filteredTasks.map(task => (
                        <div key={task._id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center justify-between transition hover:shadow-md">
                            <div className="flex items-center gap-4 flex-1">
                                <button onClick={() => toggleStatus(task)} className="text-gray-400 hover:text-indigo-600">
                                    {task.status === 'completed' ? (
                                        <CheckCircle className="h-6 w-6 text-green-500" />
                                    ) : (
                                        <Circle className="h-6 w-6" />
                                    )}
                                </button>
                                <div>
                                    <h3 className={`font-medium text-lg ${task.status === 'completed' ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                                        {task.title}
                                    </h3>
                                    {task.description && (
                                        <p className="text-gray-500 text-sm">{task.description}</p>
                                    )}
                                </div>
                            </div>
                            <div className="flex gap-2 ml-4">
                                <button
                                    onClick={() => {
                                        setEditingTask(task);
                                        setTitle(task.title);
                                        setDescription(task.description);
                                        setIsCreating(false);
                                        window.scrollTo(0, 0);
                                    }}
                                    className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full"
                                >
                                    <Edit2 className="h-5 w-5" />
                                </button>
                                <button
                                    onClick={() => handleDeleteTask(task._id)}
                                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full"
                                >
                                    <Trash2 className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default TaskDashboard;
