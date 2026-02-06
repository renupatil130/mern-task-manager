const Task = require("../models/Task");

// Create a new task
exports.createTask = async (req, res) => {
  try {
    const task = await Task.create({
      title: req.body.title,
      category: req.body.category,
      dueDate: req.body.dueDate,
      priority: req.body.priority,
      userId: req.user.id
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Get all tasks (with pagination & search)
exports.getTasks = async (req, res) => {
  try {
    const { page = 1, limit = 5, search } = req.query;

    const query = search
      ? { title: { $regex: search, $options: "i" } }
      : {};

    const tasks = await Task.find(query)
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Mark task as completed
exports.updateTaskStatus = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { completed: req.body.completed },
      { new: true }
    );

    res.json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

