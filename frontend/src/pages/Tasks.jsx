import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import API from "../api";
import { useAuth } from "../context/AuthContext";

const Tasks = () => {
    const [tasks, setTasks] = useState([]);
    const [taskName, setTaskName] = useState("");
    const [description, setDescription] = useState("");
    const [search, setSearch] = useState("");

    const { user, logout } = useAuth();

    // Get Tasks
    const fetchTasks = async (searchValue = "") => {
        try {
            const response = await API.get(
                `/tasks?search=${encodeURIComponent(searchValue)}`
            );

            setTasks(response.data);
        } catch (error) {
            toast.error("Unable to load tasks.");
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Add Task
    const handleAddTask = async (e) => {
        e.preventDefault();

        try {
            await API.post("/tasks", {
                taskName,
                description
            });

            toast.success("Task added successfully!");

            setTaskName("");
            setDescription("");

            fetchTasks(search);
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Unable to add task."
            );
        }
    };

    // Search Tasks
    const handleSearch = (e) => {
        const value = e.target.value;
        setSearch(value);
        fetchTasks(value);
    };

    // Mark Task Complete or Incomplete
    const handleToggle = async (task) => {
        try {
            await API.put(`/tasks/${task._id}`, {
                isDone: !task.isDone
            });

            toast.success("Task status updated!");
            fetchTasks(search);
        } catch (error) {
            toast.error("Unable to update task.");
        }
    };

    // Edit Task
    const handleEdit = async (task) => {
        const newName = window.prompt(
            "Enter new task name:",
            task.taskName
        );

        if (newName === null || !newName.trim()) {
            return;
        }

        const newDescription = window.prompt(
            "Enter new description:",
            task.description
        );

        if (newDescription === null) {
            return;
        }

        try {
            await API.put(`/tasks/${task._id}`, {
                taskName: newName.trim(),
                description: newDescription
            });

            toast.success("Task updated successfully!");
            fetchTasks(search);
        } catch (error) {
            toast.error("Unable to update task.");
        }
    };

    // Delete Task
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await API.delete(`/tasks/${id}`);

            toast.success("Task deleted successfully!");
            fetchTasks(search);
        } catch (error) {
            toast.error("Unable to delete task.");
        }
    };

    // Logout
    const handleLogout = () => {
        logout();
        toast.success("Logged out successfully!");
    };

    return (
        <div className="tasks-container">
            <header className="tasks-header">
                <h2>Task Manager</h2>

                <div>
                    <span>Welcome, {user?.name}</span>
                    <button onClick={handleLogout}>Logout</button>
                </div>
            </header>

            <form className="task-form" onSubmit={handleAddTask}>
                <h3>Add New Task</h3>

                <input
                    type="text"
                    placeholder="Enter task name"
                    value={taskName}
                    onChange={(e) => setTaskName(e.target.value)}
                    required
                />

                <textarea
                    placeholder="Enter task description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <button type="submit">Add Task</button>
            </form>

            <div className="task-list">
                <h3>My Tasks</h3>

                <input
                    type="text"
                    placeholder="Search tasks..."
                    value={search}
                    onChange={handleSearch}
                />

                {tasks.length === 0 ? (
                    <p>No tasks found.</p>
                ) : (
                    tasks.map((task) => (
                        <div className="task-item" key={task._id}>
                            <div>
                                <h4
                                    style={{
                                        textDecoration: task.isDone
                                            ? "line-through"
                                            : "none"
                                    }}
                                >
                                    {task.taskName}
                                </h4>

                                <p>{task.description}</p>

                                <span>
                                    {task.isDone ? "Completed" : "Pending"}
                                </span>
                            </div>

                            <div className="task-actions">
                                <button
                                    onClick={() => handleToggle(task)}
                                >
                                    {task.isDone
                                        ? "Undo"
                                        : "Complete"}
                                </button>

                                <button
                                    onClick={() => handleEdit(task)}
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => handleDelete(task._id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Tasks;