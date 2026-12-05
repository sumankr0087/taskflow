const express = require('express');

const app = express();
const PORT = 5000;

app.get('/', (req, res) => {
  res.send('TaskFlow API is running — v2---');
});

app.get('/hello', (req, res) => {
  res.send('Hello from TaskFlow');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
