/**
 * Orders Service
 * Handles: Order CRUD, order status, order history
 * Frontend: mfe-orders
 * Port: 4012
 */

import express from 'express';

const app = express();
const PORT = process.env.PORT || 4012;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'orders-service' });
});

app.get('/api/orders', (req, res) => {
  res.json([
    { id: 'ORD-001', customer: 'John Doe', total: 299.99, status: 'processing' },
    { id: 'ORD-002', customer: 'Jane Smith', total: 149.50, status: 'shipped' }
  ]);
});

app.post('/api/orders', (req, res) => {
  res.status(201).json({ id: 'ORD-003', ...req.body, status: 'pending' });
});

app.put('/api/orders/:id/status', (req, res) => {
  res.json({ id: req.params.id, status: req.body.status });
});

app.listen(PORT, () => {
  console.log(`Orders Service running on port ${PORT}`);
});

export default app;
