/**
 * Inventory Service
 * Handles: Product CRUD, inventory levels, categories
 * Frontend: mfe-inventory
 * Port: 4008
 */

import express from 'express';

const app = express();
const PORT = process.env.PORT || 4008;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'inventory-service' });
});

app.get('/api/inventory', (req, res) => {
  res.json([
    { sku: 'SKU-001', name: 'Product A', stock: 150, price: 29.99 },
    { sku: 'SKU-002', name: 'Product B', stock: 75, price: 49.99 }
  ]);
});

app.post('/api/inventory', (req, res) => {
  res.status(201).json({ sku: 'SKU-003', ...req.body });
});

app.put('/api/inventory/:sku', (req, res) => {
  res.json({ sku: req.params.sku, ...req.body });
});

app.listen(PORT, () => {
  console.log(`Inventory Service running on port ${PORT}`);
});

export default app;
