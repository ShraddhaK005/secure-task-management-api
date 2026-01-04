const Task = require("../models/task.model");

const createTask = async ({ title, description }, userId) => {
  if (!title) {
    throw new Error("Task title is required");
  }

  const task = await Task.create({
    title,
    description,
    user: userId,
  });

  return task;
};

const getUserTasks = async (userId) => {
  return await Task.find({ user: userId }).sort({ createdAt: -1 });
};

const updateTask = async (taskId, userId, updates) => {
  const task = await Task.findOne({ _id: taskId, user: userId });

  if (!task) {
    throw new Error("Task not found");
  }

  Object.assign(task, updates);
  await task.save();

  return task;
};

const deleteTask = async (taskId, userId) => {
  const task = await Task.findOneAndDelete({
    _id: taskId,
    user: userId,
  });

  if (!task) {
    throw new Error("Task not found");
  }

  return task;
};

module.exports = {
  createTask,
  getUserTasks,
  updateTask,
  deleteTask,
};
