const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Razorpay = require('razorpay');
const crypto = require('crypto');
require('dotenv').config();

// Models & Routes imports
const productRoutes = require('./routes/productRoutes');
const Enquiry = require('./models/Enquiry');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Razorpay Instance
const keyId = process.env.RAZORPAY_KEY_ID || 'rzp_live_TG8pejm6pECepY';
const keySecret = process.env.RAZORPAY_KEY_SECRET;

if (!keySecret) {
  console.warn("⚠️ Warning: RAZORPAY_KEY_SECRET is not set in environment variables!");
}

const razorpay = new Razorpay({
  key_id: keyId,
  key_secret: keySecret,
});

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("🍃 MongoDB Connected!"))
  .catch(err => console.log("❌ Connection Error: ", err));

// 1. Product Routes
app.use('/api/products', productRoutes);

// 2. Enquiry Form Route
app.post('/api/enquiry', async (req, res) => {
  try {
    const newEnquiry = new Enquiry(req.body);
    await newEnquiry.save();
    res.status(201).json({ message: "Enquiry sent successfully!" });
  } catch (err) {
    res.status(500).json({ error: "Failed to send enquiry" });
  }
});

// 3. Payment - Create Razorpay Order Route
app.post('/api/payment/orders', async (req, res) => {
  try {
    const { amount, currency } = req.body;

    if (!amount) {
      return res.status(400).json({ error: "Amount is required" });
    }

    const options = {
      amount: Math.round(Number(amount) * 100), // Convert ₹ to Paise
      currency: currency || 'INR',
      receipt: `receipt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);
    res.status(200).json(order);
  } catch (error) {
    console.error("Razorpay Order Error:", error);
    res.status(500).json({ error: "Failed to create order", details: error.message });
  }
});

// 4. Payment - Verify Payment Signature Route
app.post('/api/payment/verify', (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || '')
      .update(body.toString())
      .digest('hex');

    if (expectedSignature === razorpay_signature) {
      res.status(200).json({ success: true, message: "Payment verified successfully" });
    } else {
      res.status(400).json({ success: false, message: "Invalid signature" });
    }
  } catch (error) {
    console.error("Payment Verification Error:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

// Test / Root Route
app.get('/', (req, res) => {
  res.send('SK Masala API is running...');
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server started on port ${PORT}`));