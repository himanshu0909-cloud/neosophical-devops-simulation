const express = require('express');
const helmet = require('helmet');
const { pool, checkDatabase } = require('./db');

const app = express();

app.use(helmet());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Neosophical DevOps Task Manager API',
    version: '1.0.0'
  });
});

// Liveness check: confirms that the application process is running.
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Readiness check: confirms that the database is reachable.
app.get('/ready', async (req, res) => {
  try {
    await checkDatabase();
    res.status(200).json({ status: 'ready', database: 'connected' });
  } catch (error) {
    res.status(503).json({ status: 'not_ready', database: 'disconnected' });
  }
});

// Create a task.
app.post('/api/tasks', async (req, res) => {
  try {
    const { title, description = '' } = req.body;

    if (!title || typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({ error: 'A valid task title is required' });
    }

    const result = await pool.query(
      'INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING *',
      [title.trim(), description]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Create task failed:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// List all tasks.
app.get('/api/tasks', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM tasks ORDER BY created_at DESC'
    );
    res.json(result.rows);
  } catch (error) {
    console.error('List tasks failed:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update task completion status.
app.patch('/api/tasks/:id', async (req, res) => {
  try {
    const { completed } = req.body;

    if (typeof completed !== 'boolean') {
      return res.status(400).json({ error: 'completed must be a boolean' });
    }

    const result = await pool.query(
      'UPDATE tasks SET completed = $1 WHERE id = $2 RETURNING *',
      [completed, req.params.id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Update task failed:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete a task.
app.delete('/api/tasks/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM tasks WHERE id = $1 RETURNING *',
      [req.params.id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json({ message: 'Task deleted', task: result.rows[0] });
  } catch (error) {
    console.error('Delete task failed:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = app;
