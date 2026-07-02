/**
 * Suppliers Service
 * Handles: Supplier management, purchase orders, supplier performance
 * Frontend: mfe-inventory
 * Port: 4011
 */

import express from 'express';

const app = express();
const PORT = process.env.PORT || 4011;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'suppliers-service' });
});

app.get('/api/suppliers', (req, res) => {
  res.json([
    { id: 's1', name: 'Supplier A', rating: 4.5, leadTime: 7 },
    { id: 's2', name: 'Supplier B', rating: 4.2, leadTime: 14 }
  ]);
});

app.post('/api/suppliers/:id/order', (req, res) => {
  res.json({ orderId: 'PO-12345', supplierId: req.params.id, status: 'pending' });
});

app.listen(PORT, () => {
  console.log(`Suppliers Service running on port ${PORT}`);
});

export default app;
