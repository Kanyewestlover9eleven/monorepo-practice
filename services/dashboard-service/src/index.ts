/**
 * Dashboard Service
 * Handles: Dashboard data aggregation, KPIs, summaries
 * Frontend: mfe-dashboard
 * Port: 4005
 */

import express from 'express';

const app = express();
const PORT = process.env.PORT || 4005;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'dashboard-service' });
});

app.get('/api/dashboard/summary', (req, res) => {
  res.json({
    totalOrders: 1250,
    revenue: 125000,
    activeUsers: 450,
    pendingShipments: 32
  });
});

app.listen(PORT, () => {
  console.log(`Dashboard Service running on port ${PORT}`);
});

export default app;
