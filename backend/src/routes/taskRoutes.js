const express = require('express');
const { getAllTasks, getTaskById } = require('../controllers/taskController');

const router = express.Router();

// GET /api/tasks       — all tasks
router.get('/', getAllTasks);

// GET /api/tasks/:id   — one task by id
router.get('/:id', getTaskById);

module.exports = router;
