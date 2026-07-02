/**
 * Warehouse Service
 * Handles: Warehouse locations, zones, bin management
 * Frontend: mfe-inventory
 * Port: 4009
 */

import express from 'express';

const app = express();
const PORT = process.env.PORT || 4009;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'warehouse-service' });
});

app.get('/api/warehouses', (req, res) => {
  res.json([
    { id: 'wh1', name: 'Main Warehouse', location: 'New York', capacity: 10000 },
    { id: 'wh2', name: 'West Coast DC', location: 'Los Angeles', capacity: 7500 }
  ]);
});

app.get('/api/warehouses/:id/zones', (req, res) => {
  res.json([
    { zone: 'A', type: 'receiving', items: 250 },
    { zone: 'B', type: 'storage', items: 1500 }
  ]);
});

app.listen(PORT, () => {
  console.log(`Warehouse Service running on port ${PORT}`);
});

export default app;
