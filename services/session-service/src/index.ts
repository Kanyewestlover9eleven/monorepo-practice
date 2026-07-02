/**
 * Session Service
 * Handles: Session management, active sessions, session invalidation
 * Frontend: mfe-auth
 * Port: 4003
 */

import express from 'express';

const app = express();
const PORT = process.env.PORT || 4003;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'session-service' });
});

// Get active sessions
app.get('/api/sessions/:userId', (req, res) => {
  res.json([
    { id: 'session-1', device: 'Chrome on MacOS', lastActive: new Date() },
    { id: 'session-2', device: 'Mobile App', lastActive: new Date() }
  ]);
});

// Invalidate session
app.delete('/api/sessions/:sessionId', (req, res) => {
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Session Service running on port ${PORT}`);
});

export default app;
