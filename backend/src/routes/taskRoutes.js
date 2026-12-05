const express = require('express');
const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
} = require('../controllers/taskController');

const router = express.Router();

// Collection endpoints
router.get('/', getAllTasks);          // GET    /api/tasks
router.post('/', createTask);          // POST   /api/tasks

// Single-task endpoints
router.get('/:id', getTaskById);       // GET    /api/tasks/:id
router.put('/:id', updateTask);        // PUT    /api/tasks/:id
router.delete('/:id', deleteTask);     // DELETE /api/tasks/:id

// Partial update (status only)
router.patch('/:id/status', updateTaskStatus);  // PATCH /api/tasks/:id/status

module.exports = router;
