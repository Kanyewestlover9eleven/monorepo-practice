/**
 * Payments Service
 * Handles: Payment processing, refunds, payment methods
 * Frontend: mfe-orders
 * Port: 4013
 */

import express from 'express';

const app = express();
const PORT = process.env.PORT || 4013;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'payments-service' });
});

app.post('/api/payments/charge', (req, res) => {
  const { orderId, amount, paymentMethod } = req.body;
  res.json({ transactionId: 'txn_123456', status: 'completed', amount });
});

app.post('/api/payments/refund', (req, res) => {
  const { transactionId, amount } = req.body;
  res.json({ refundId: 'ref_123456', status: 'processed', amount });
});

app.listen(PORT, () => {
  console.log(`Payments Service running on port ${PORT}`);
});

export default app;
