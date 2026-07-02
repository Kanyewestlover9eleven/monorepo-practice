/**
 * Shipping Service
 * Handles: Shipping rates, label generation, tracking
 * Frontend: mfe-orders
 * Port: 4014
 */

import express from 'express';

const app = express();
const PORT = process.env.PORT || 4014;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'shipping-service' });
});

app.post('/api/shipping/rates', (req, res) => {
  res.json([
    { carrier: 'FedEx', service: 'Ground', price: 9.99, days: 5 },
    { carrier: 'UPS', service: 'Express', price: 24.99, days: 2 }
  ]);
});

app.post('/api/shipping/label', (req, res) => {
  res.json({ trackingNumber: 'TRK123456789', labelUrl: 'https://...' });
});

app.get('/api/shipping/track/:trackingNumber', (req, res) => {
  res.json({
    trackingNumber: req.params.trackingNumber,
    status: 'in_transit',
    estimatedDelivery: '2024-01-15'
  });
});

app.listen(PORT, () => {
  console.log(`Shipping Service running on port ${PORT}`);
});

export default app;
