/**
 * Permissions Service
 * Handles: RBAC, role management, permission checks
 * Frontend: mfe-auth
 * Port: 4004
 */

import express from 'express';

const app = express();
const PORT = process.env.PORT || 4004;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'permissions-service' });
});

// Get user permissions
app.get('/api/permissions/:userId', (req, res) => {
  res.json({
    roles: ['admin', 'user'],
    permissions: ['read:orders', 'write:orders', 'read:inventory']
  });
});

// Check permission
app.post('/api/permissions/check', (req, res) => {
  const { userId, permission } = req.body;
  res.json({ allowed: true });
});

app.listen(PORT, () => {
  console.log(`Permissions Service running on port ${PORT}`);
});

export default app;
