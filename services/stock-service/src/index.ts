/**
 * Stock Service
 * Handles: Stock levels, low stock alerts, stock adjustments
 * Frontend: mfe-inventory
 * Port: 4010
 */

import express from 'express';

const app = express();
const PORT = process.env.PORT || 4010;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'stock-service' });
});

app.get('/api/stock/alerts', (req, res) => {
  res.json([
    { sku: 'SKU-005', name: 'Product E', currentStock: 5, minStock: 20 },
    { sku: 'SKU-012', name: 'Product L', currentStock: 0, minStock: 10 }
  ]);
});

app.post('/api/stock/adjust', (req, res) => {
  const { sku, adjustment, reason } = req.body;
  res.json({ sku, newStock: 100 + adjustment, reason });
});

app.listen(PORT, () => {
  console.log(`Stock Service running on port ${PORT}`);
});

export default app;
