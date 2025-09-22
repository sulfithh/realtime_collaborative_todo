const express = require('express');
const Task = require('../models/Task');
const auth = require('../middleware/auth');

module.exports = function(io) {
  const router = express.Router();

  router.use(auth);

  router.post('/', async (req, res) => {
    const { title, description } = req.body;
    const task = await Task.create({ title, description, owner: req.user._id });
    const populated = await task.populate('owner', 'name email');
    io.emit('taskAdded', populated); // broadcast to all connected clients
    res.status(201).json(populated);
  });

  router.get('/', async (req, res) => {
    const tasks = await Task.find().populate('owner', 'name email').sort({createdAt: -1});
    res.json(tasks);
  });

  router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const update = req.body;
    const task = await Task.findByIdAndUpdate(id, update, { new: true }).populate('owner','name email');
    if (!task) return res.status(404).json({ error: 'Not found' });
    io.emit('taskUpdated', task);
    res.json(task);
  });

  router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    const task = await Task.findByIdAndDelete(id);
    if (!task) return res.status(404).json({ error: 'Not found' });
    io.emit('taskDeleted', { id });
    res.json({ ok: true });
  });

  return router;
};
