import Task from '../models/Task.js';

export const getTasks = async (req, res) => {
  const { status, assignee } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (assignee) filter.assigneeId = assignee;

  try {
    const tasks = await Task.find(filter).populate('assigneeId', 'name email role');
    res.json(tasks);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

export const createTask = async (req, res) => {
  try {
    const { title, description, priority, assigneeId } = req.body;
    const task = await Task.create({
      title,
      description,
      priority,
      assigneeId,
      creatorId: req.user._id
    });
    res.status(201).json(task);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = { ...req.body, updatedAt: Date.now() };
    const task = await Task.findByIdAndUpdate(id, updates, { new: true });
    res.json(task);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    await Task.findByIdAndDelete(id);
    res.json({ message: 'Task deleted' });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};
