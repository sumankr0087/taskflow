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

let nextId = 3;

// Allowed values — used to validate input.
const VALID_STATUS = ['todo', 'in_progress', 'in_review', 'done'];
const VALID_PRIORITY = ['low', 'medium', 'high'];

// GET /api/tasks  — return all tasks
const getAllTasks = (req, res) => {
  res.json(tasks);
};

// GET /api/tasks/:id  — return a single task by its id
const getTaskById = (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  res.json(task);
};

// POST /api/tasks  — create a new task
const createTask = (req, res) => {
  const { title, description, status, priority } = req.body;

  // Required field check
  if (!title) {
    return res.status(400).json({ message: 'Title is required' });
  }

  // Validate enum values if provided
  if (status && !VALID_STATUS.includes(status)) {
    return res.status(400).json({ message: `Status must be one of: ${VALID_STATUS.join(', ')}` });
  }
  if (priority && !VALID_PRIORITY.includes(priority)) {
    return res.status(400).json({ message: `Priority must be one of: ${VALID_PRIORITY.join(', ')}` });
  }

  const newTask = {
    id: nextId++,
    title,
    description: description || '',
    status: status || 'todo',
    priority: priority || 'medium',
  };

  tasks.push(newTask);

  // 201 = Created. Return the new object so the client knows its id.
  res.status(201).json(newTask);
};

// PUT /api/tasks/:id  — replace a task (full update)
const updateTask = (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Task not found' });
  }

  const { title, description, status, priority } = req.body;

  if (!title) {
    return res.status(400).json({ message: 'Title is required' });
  }
  if (status && !VALID_STATUS.includes(status)) {
    return res.status(400).json({ message: `Status must be one of: ${VALID_STATUS.join(', ')}` });
  }
  if (priority && !VALID_PRIORITY.includes(priority)) {
    return res.status(400).json({ message: `Priority must be one of: ${VALID_PRIORITY.join(', ')}` });
  }

  tasks[index] = {
    id,
    title,
    description: description || '',
    status: status || 'todo',
    priority: priority || 'medium',
  };

  res.json(tasks[index]);
};

// PATCH /api/tasks/:id/status  — update ONLY the status
const updateTaskStatus = (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  const { status } = req.body;
  if (!status || !VALID_STATUS.includes(status)) {
    return res.status(400).json({ message: `Status must be one of: ${VALID_STATUS.join(', ')}` });
  }

  task.status = status;
  res.json(task);
};

// DELETE /api/tasks/:id  — remove a task
const deleteTask = (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Task not found' });
  }

  const [removed] = tasks.splice(index, 1);
  res.json({ message: 'Task deleted', task: removed });
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
};
