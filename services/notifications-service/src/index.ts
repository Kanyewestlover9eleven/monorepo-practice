/**
 * Notifications Service
 * Handles: Push notifications, email notifications, in-app alerts
 * Frontend: mfe-dashboard
 * Port: 4007
 */

import express from 'express';

const app = express();
const PORT = process.env.PORT || 4007;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'notifications-service' });
});

app.get('/api/notifications/:userId', (req, res) => {
  res.json([
    { id: 'n1', message: 'New order received', read: false, createdAt: new Date() },
    { id: 'n2', message: 'Low stock alert', read: true, createdAt: new Date() }
  ]);
});

app.post('/api/notifications/:id/read', (req, res) => {
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Notifications Service running on port ${PORT}`);
});

export default app;
