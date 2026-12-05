const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

// Allow the React dev server (localhost:5173) to call this API.
app.use(cors({ origin: 'http://localhost:5173' }));

// Parse incoming JSON bodies
app.use(express.json());

// Health-check
app.get('/', (req, res) => {
  res.send('TaskFlow API is running');
});

// Routes
app.use('/api/tasks', taskRoutes);

module.exports = app;
