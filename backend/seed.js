const mongoose = require('mongoose');
const Product = require('./models/product'); // Verify this path is correct
require('dotenv').config();

const fullProductList = [
  // --- SPICE BLENDS ---
  { 
    name: "SPL Sambar Powder",
    tamilName: "SPL சாம்பார் பொடி", 
    imageUrl: "/images/Sambarpow.png", 
    description: "Authentic homemade style Sambar powder.", 
    category: "Spice Blends", 
    availablePacks: [
      { size: '100g', price: '50' },
      { size: '250g', price: '100' },
      { size: '500g', price: '175' },
      { size: '1000g', price: '350' }
    ]
  },
  { 
    name: "SPL Aravai Sambar Powder",
    tamilName: "SPL அரவை சாம்பார் பொடி", 
    imageUrl: "/images/splsambarpodi.png", 
    description: "Traditional stone-ground texture Sambar mix.", 
    category: "Spice Blends", 
    availablePacks: [
      { size: '100g', price: '50' },
      { size: '250g', price: '100' },
      { size: '500g', price: '175' },
      { size: '1000g', price: '350' }
    ]
  },
  { 
    name: "SPL Rasam Powder", 
    tamilName: "SPL ரசம் பொடி",
    imageUrl: "/images/RasamPowder.png",
    description: "Tangy and aromatic Rasam spice blend.",
    category: "Spice Blends", 
    availablePacks: [
      { size: '100g', price: '50' },
      { size: '250g', price: '125' },
      { size: '500g', price: '225' },
      { size: '1000g', price: '450' }
    ] 
  },
  { 
    name: "SPL Aravai Rasam Powder", 
    tamilName: "SPL அரவை ரசம் பொடி", 
    imageUrl: "/images/AravaiRasampowder.png", 
    description: "Stone-ground traditional Rasam powder.", 
    category: "Spice Blends", 
    availablePacks: [
      { size: '100g', price: '50' },
      { size: '250g', price: '125' },
      { size: '500g', price: '225' },
      { size: '1000g', price: '450' }
    ] 
  },
  { 
    name: "Garlic Idli Milagai Podi", 
    tamilName: "பூண்டு இட்லி மிளகாய் பொடி", 
    imageUrl: "/images/garlicidlymilagaipodi.png", 
    description: "Poondu Idli Podi with roasted garlic.", 
    category: "Spice Blends", 
    availablePacks: [
      { size: '100g', price: '50' },
      { size: '250g', price: '100' },
      { size: '500g', price: '175' },
      { size: '1000g', price: '350' }
    ] 
  },
  { 
    name: "Black Sesame Idli Podi", 
    tamilName: "கருப்பு எள்ளு இட்லி மிளகாய் பொடி", 
    imageUrl: "/images/karuppuelluidlypodi.png", 
    description: "Karuppu Ellu Idli Podi.", 
    category: "Spice Blends", 
    availablePacks: [
      { size: '100g', price: '50' },
      { size: '250g', price: '100' },
      { size: '500g', price: '175' },
      { size: '1000g', price: '350' }
    ] 
  },
  { 
    name: "SPL Idli Milagai Podi", 
    tamilName: "SPL இட்லி மிளகாய் பொடி", 
    imageUrl: "/images/idlymilagaipodi.png", 
    description: "Signature traditional Idli Podi.", 
    category: "Spice Blends", 
    availablePacks: [
      { size: '100g', price: '50' },
      { size: '250g', price: '100' },
      { size: '500g', price: '175' },
      { size: '1000g', price: '350' }
    ] 
  },
  { 
    name: "White Sesame Idli Podi", 
    tamilName: "வெள்ளை எள்ளு இட்லி மிளகாய் பொடி", 
    imageUrl: "/images/whitesesameidlypodi.png", 
    description: "Vellai Ellu Idli Podi.", 
    category: "Spice Blends", 
    availablePacks: [
      { size: '100g', price: '50' },
      { size: '250g', price: '100' },
      { size: '500g', price: '175' },
      { size: '1000g', price: '350' }
    ] 
  },

  // --- MASALAS ---
  { 
    name: "Chettinad Chicken Masala", 
    tamilName: "செட்டிநாடு சிக்கன் மசாலா", 
    imageUrl: "/images/chettinadchick.png", 
    description: "Authentic spicy Chettinad style blend.", 
    category: "Masalas", 
    availablePacks: [
      { size: '100g', price: '60' },
      { size: '250g', price: '150' },
      { size: '500g', price: '325' },
      { size: '1000g', price: '650' }
    ] 
  },
  { 
    name: "Kulambu Milagai Thool", 
    tamilName: "குழம்பு மிளகாய் தூள்", 
    imageUrl: "/images/kulambuchillipowder.png", 
    description: "All-purpose curry chilly powder.", 
    category: "Masalas", 
    availablePacks: [
      { size: '100g', price: '50' },
      { size: '250g', price: '125' },
      { size: '500g', price: '225' },
      { size: '1000g', price: '450' }
    ] 
  },
  { 
    name: "Garam Masala", 
    tamilName: "SPL செட்டிநாடு கரம் மசாலா", 
    imageUrl: "/images/Garammasala.png", 
    description: "Rich and aromatic warming spices.", 
    category: "Masalas", 
    availablePacks: [
      { size: '100g', price: '100' },
      { size: '250g', price: '250' },
      { size: '500g', price: '500' },
      { size: '1000g', price: '1000' }
    ] 
  },
  { 
    name: "SPL Briyani Masala", 
    tamilName: "SPL பிரியாணி மசாலா", 
    imageUrl: "/images/Biriyanimasla.png", 
    description: "Special blend for fragrant Biryani.", 
    category: "Masalas", 
    availablePacks: [
      { size: '100g', price: '180' },
      { size: '250g', price: '450' },
      { size: '500g', price: '900' },
      { size: '1000g', price: '1800' }
    ] 
  },

  // --- PURE SPICES ---
  { 
    name: "Roasted Chilli Powder", 
    tamilName: "வறுத்த மிளகாய் தூள்", 
    imageUrl: "/images/varuthachillipowder1.png", 
    description: "Varutha Milagai Thool.", 
    category: "Pure Spices", 
    availablePacks: [
      { size: '100g', price: '50' },
      { size: '250g', price: '100' },
      { size: '500g', price: '175' },
      { size: '1000g', price: '350' }
    ] 
  },
  { 
    name: "SPL Chilli Powder", 
    tamilName: "SPL மிளகாய்தூள்", 
    imageUrl: "/images/chillipowder.png", 
    description: "Pure Red Chilli Powder.", 
    category: "Pure Spices", 
    availablePacks: [
      { size: '100g', price: '50' },
      { size: '250g', price: '100' },
      { size: '500g', price: '175' },
      { size: '1000g', price: '350' }
    ] 
  },

  // --- FLOURS & MIXES ---
  { 
    name: "SPL Sathu Maavu", 
    tamilName: "SPL சத்துமாவு", 
    imageUrl: "/images/satthumaavu.png", 
    description: "Health mix powder.", 
    category: "Flours & Mixes", 
    availablePacks: [
      { size: '250g', price: '100' },
      { size: '500g', price: '175' },
      { size: '1000g', price: '350' }
    ] 
  },

  // --- NUTS & AROMATICS ---
  { 
    name: "Whole Cashew", 
    tamilName: "முழு முந்திரி", 
    imageUrl: "/images/fullcashew.png", 
    description: "Full premium cashews.", 
    category: "Nuts", 
    availablePacks: [
      { size: '1000g', price: '750' }
    ] 
  },
  { 
    name: "Almonds", 
    tamilName: "பாதம்", 
    imageUrl: "/images/Almonds.png", 
    description: "Premium California Almonds.", 
    category: "Nuts", 
    availablePacks: [
      { size: '1000g', price: '1000' }
    ] 
  },
  { 
    name: "Pistachio", 
    tamilName: "பிஸ்தா", 
    imageUrl: "/images/pista.png", 
    description: "Premium Pistachios.", 
    category: "Nuts", 
    availablePacks: [
      { size: '1000g', price: '2300' }
    ] 
  }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("Connected to MongoDB for seeding...");
    // Clear old variant records completely
    await Product.deleteMany({}); 
    await Product.insertMany(fullProductList);
    console.log("✅ Success: All products corrected with physical list prices added to MongoDB!");
    process.exit();
  })
  .catch(err => {
    console.error("❌ Error seeding data:", err);
    process.exit(1);
  });