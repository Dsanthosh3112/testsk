const express = require('express');
const router = express.Router();
const Razorpay = require('razorpay');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// ✅ Correct path is '/orders' (NOT '/api/payment/orders')
router.post('/orders', async (req, res) => {
  try {
    const options = {
      amount: Math.round(req.body.amount * 100), // convert rupees to paise
      currency: req.body.currency || 'INR',
      receipt: `receipt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error) {
    console.error('Razorpay Error:', error);
    res.status(500).json({ message: 'Order creation failed' });
  }
});

// ✅ Correct path is '/verify'
router.post('/verify', (req, res) => {
  // Verification logic...
});

module.exports = router;