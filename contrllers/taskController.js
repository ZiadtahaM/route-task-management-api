const Task = require('../models/task');

// Get all tasks
exports.getalltasks = async (req, res, next) => {
    try {
        const tasks = await Task.find({ user: req.user.id }); // Assuming tasks are associated with users
        res.status(200).json({ success: true, data: tasks });
    } catch (error) {
        next(error);
    }
};

// Create a new task
exports.creattask = async (req, res, next) => {
    try {
        const { title, description, status } = req.body;
        const task = await Task.create({ title, description, status, user: req.user.id });
        res.status(201).json({ success: true, data: task });
    } catch (error) {
        next(error);
    }
};

// Get a single task
exports.gettask = async (req, res, next) => {
    try {
        const task = await Task.findOne({ _id: req.params.id, user: req.user.id });
        if (!task) {
            return res.status(404).json({ success: false, message: 'Task not found' });
        }
        res.status(200).json({ success: true, data: task });
    } catch (error) {
        next(error);
    }
};

// Update a task
exports.upadtask = async (req, res, next) => {
    try {
        const { title, description, status } = req.body;
        let task = await Task.findOne({ _id: req.params.id, user: req.user.id });
        if (!task) {
            return res.status(404).json({ success: false, message: 'Task not found' });
        }
        task.title = title || task.title;
        task.description = description || task.description;
        task.status = status || task.status;
        await task.save();
        res.status(200).json({ success: true, data: task });
    } catch (error) {
        next(error);
    }
};

// Delete a task
exports.delettask = async (req, res, next) => {
    try {
        const task = await Task.findOne({ _id: req.params.id, user: req.user.id });
        if (!task) {
            return res.status(404).json({ success: false, message: 'Task not found' });
        }
        await task.remove();
        res.status(200).json({ success: true, message: 'Task deleted' });
    } catch (error) {
        next(error);
    }
};
