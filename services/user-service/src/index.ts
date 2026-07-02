/**
 * User Service
 * Handles: User CRUD, profile management, user preferences
 * Frontend: mfe-auth
 * Port: 4002
 */

import express from 'express';

const app = express();
const PORT = process.env.PORT || 4002;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'user-service' });
});

// Get user profile
app.get('/api/users/:id', (req, res) => {
  res.json({ id: req.params.id, name: 'John Doe', email: 'john@example.com' });
});

// Update user profile
app.put('/api/users/:id', (req, res) => {
  res.json({ ...req.body, id: req.params.id });
});

// Create user
app.post('/api/users', (req, res) => {
  res.status(201).json({ id: 'new-user-id', ...req.body });
});

app.listen(PORT, () => {
  console.log(`User Service running on port ${PORT}`);
});

export default app;
