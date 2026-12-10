const Task = require("../models/task");

// Create New Task
const createTask = async (req, res) => {
    try {
        const { taskName, description } = req.body;

        if (!taskName) {
            return res.status(400).json({
                message: "Task name is required."
            });
        }

        const task = await Task.create({
            taskName,
            description,
            user: req.user._id
        });

        res.status(201).json({
            message: "Task created successfully.",
            task
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get All Tasks
const getTasks = async (req, res) => {
    try {
        const search = req.query.search;

        const filter = {
            user: req.user._id
        };

        if (search) {
            filter.taskName = {
                $regex: search,
                $options: "i"
            };
        }

        const tasks = await Task.find(filter).sort({
            createdAt: -1
        });

        res.status(200).json(tasks);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get Single Task
const getTaskById = async (req, res) => {
    try {
        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found."
            });
        }

        res.status(200).json(task);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Update Task
const updateTask = async (req, res) => {
    try {
        const { taskName, description, isDone } = req.body;

        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found."
            });
        }

        if (taskName !== undefined) {
            task.taskName = taskName;
        }

        if (description !== undefined) {
            task.description = description;
        }

        if (isDone !== undefined) {
            task.isDone = isDone;
        }

        await task.save();

        res.status(200).json({
            message: "Task updated successfully.",
            task
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Delete Task
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found."
            });
        }

        res.status(200).json({
            message: "Task deleted successfully."
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
};