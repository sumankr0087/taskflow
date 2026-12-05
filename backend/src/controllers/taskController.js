// In-memory "database" — just a plain JavaScript array.
// Will be replaced by MongoDB in Phase 3. For now this lets us focus on Express.
let tasks = [
  {
    id: 1,
    title: 'Design homepage',
    description: 'Create mockups for the landing page',
    status: 'todo',
    priority: 'high',
  },
  {
    id: 2,
    title: 'Set up database',
    description: 'Install MongoDB and connect',
    status: 'in_progress',
    priority: 'medium',
  },
];

// Simple auto-increment ID. Mongo will handle IDs for us later.
let nextId = 3;

// GET /api/tasks  — return all tasks
const getAllTasks = (req, res) => {
  res.json(tasks);
};

// GET /api/tasks/:id  — return a single task by its id
const getTaskById = (req, res) => {
  // req.params.id comes from the ":id" placeholder in the route.
  // It's always a string, so convert to a number to match our data.
  const id = Number(req.params.id);

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  res.json(task);
};

module.exports = {
  getAllTasks,
  getTaskById,
};
