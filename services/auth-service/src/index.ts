/**
 * Auth Service
 * Handles: Login, logout, token refresh, password reset
 * Frontend: mfe-auth
 * Port: 4001
 */

import express from 'express';

const app = express();
const PORT = process.env.PORT || 4001;

app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'auth-service' });
});

// Login endpoint
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  // TODO: Implement authentication logic
  res.json({ token: 'jwt-token-here', user: { email } });
});

// Logout endpoint
app.post('/api/auth/logout', (req, res) => {
  res.json({ success: true });
});

// Refresh token
app.post('/api/auth/refresh', (req, res) => {
  res.json({ token: 'new-jwt-token' });
});

app.listen(PORT, () => {
  console.log(`Auth Service running on port ${PORT}`);
});

export default app;
