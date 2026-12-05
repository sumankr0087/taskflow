const express = require('express');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

// Middleware: parses incoming JSON bodies (needed for POST/PUT in next step).
// Without this, req.body would be undefined on JSON requests.
app.use(express.json());

// Health-check route
app.get('/', (req, res) => {
  res.send('TaskFlow API is running');
});

// Mount the task router at /api/tasks.
// So router.get('/') inside taskRoutes becomes GET /api/tasks.
app.use('/api/tasks', taskRoutes);

module.exports = app;
