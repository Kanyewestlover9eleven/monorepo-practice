/**
 * Analytics Service
 * Handles: Data aggregation, trend analysis, real-time analytics
 * Frontend: mfe-analytics
 * Port: 4016
 */

import express from 'express';

const app = express();
const PORT = process.env.PORT || 4016;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'analytics-service' });
});

app.get('/api/analytics/revenue', (req, res) => {
  res.json({
    daily: [1200, 1500, 1800, 1400, 2100, 2500, 2200],
    weekly: [8500, 9200, 10500, 11000],
    monthly: [42000, 45000, 48000]
  });
});

app.get('/api/analytics/customers', (req, res) => {
  res.json({
    newCustomers: 125,
    returningCustomers: 340,
    churnRate: 0.05
  });
});

app.listen(PORT, () => {
  console.log(`Analytics Service running on port ${PORT}`);
});

export default app;
