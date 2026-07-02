/**
 * Widgets Service
 * Handles: Widget configuration, layouts, data sources
 * Frontend: mfe-dashboard
 * Port: 4006
 */

import express from 'express';

const app = express();
const PORT = process.env.PORT || 4006;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'widgets-service' });
});

app.get('/api/widgets/:userId', (req, res) => {
  res.json([
    { id: 'w1', type: 'chart', position: { x: 0, y: 0 } },
    { id: 'w2', type: 'stats', position: { x: 1, y: 0 } }
  ]);
});

app.put('/api/widgets/:widgetId', (req, res) => {
  res.json({ ...req.body, id: req.params.widgetId });
});

app.listen(PORT, () => {
  console.log(`Widgets Service running on port ${PORT}`);
});

export default app;
