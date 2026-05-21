// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// require('dotenv').config(); // This is the secret sauce to read your .env file

// const app = express();

// // Middleware
// app.use(cors()); // Allows your React frontend to talk to this backend
// app.use(express.json()); // Allows the server to understand JSON data

// // Connect to MongoDB
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("🍃 MongoDB Connected!"))
//   .catch(err => console.log("❌ Connection Error: ", err));

// // Your test route
// app.get('/', (req, res) => {
//     res.send('SK Masala API is running and connected...');
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server started on port ${PORT}`));


const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// 1. PLACE THE REQUIRE AT THE TOP
const productRoutes = require('./routes/productRoutes'); 

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// 2. PLACE THE APP.USE HERE (After middleware, before DB connection)
app.use('/api/products', productRoutes);

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("🍃 MongoDB Connected!"))
  .catch(err => console.log("❌ Connection Error: ", err));

// Test Route
app.get('/', (req, res) => {
    res.send('SK Masala API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server started on port ${PORT}`));
const Enquiry = require('./models/Enquiry');

// POST route to handle form submission
app.post('/api/enquiry', async (req, res) => {
  try {
    const newEnquiry = new Enquiry(req.body);
    await newEnquiry.save();
    res.status(201).json({ message: "Enquiry sent successfully!" });
  } catch (err) {
    res.status(500).json({ error: "Failed to send enquiry" });
  }
});