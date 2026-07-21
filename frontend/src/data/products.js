// src/data/products.js

export const initialProducts = [
  // --- SPICE BLENDS ---
  { 
    _id: "sb1",
    name: "SPL Sambar Powder",
    tamilName: "SPL சாம்பார் பொடி", 
    imageUrl: "/images/Sambarpow.png", 
    description: "Authentic homemade style Sambar powder.", 
    category: "Spice Blends", 
    availablePacks: [
      { size: '100g', price: '50' },
      { size: '250g', price: '100' },
      { size: '500g', price: '175' },
      { size: '1kg', price: '350' }
    ]
  },
  { 
    _id: "sb2", 
    name: "SPL Aravai Sambar Powder",
    tamilName: "SPL அரவை சாம்பார் பொடி", 
    imageUrl: "/images/splsambarpodi.png", 
    description: "Traditional stone-ground texture Sambar mix.", 
    category: "Spice Blends", 
    availablePacks: [
      { size: "100g", price: '50' },
      { size: "250g", price: '100' },
      { size: "500g", price: '175' },
      { size: "1kg", price: '350' }
    ]
  },
  { 
    _id: "sb3", 
    name: "SPL Rasam Powder", 
    tamilName: "SPL ரசம் பொடி",
    imageUrl: "/images/RasamPowder.png",
    description: "Tangy and aromatic Rasam spice blend.",
    category: "Spice Blends", 
    availablePacks: [
      { size: "100g", price: '50' },
      { size: "250g", price: '125' },
      { size: "500g", price: '225' },
      { size: "1kg", price: '450' }
    ] 
  },
  { 
    _id: "sb4", 
    name: "SPL Aravai Rasam Powder", 
    tamilName: "SPL அரவை ரசம் பொடி", 
    imageUrl: "/images/AravaiRasampowder.png", 
    description: "Stone-ground traditional Rasam powder.", 
    category: "Spice Blends", 
    availablePacks: [
      { size: "100g", price: '50' },
      { size: "250g", price: '125' },
      { size: "500g", price: '225' },
      { size: "1kg", price: '450' }
    ] 
  },
  { 
    _id: "sb5", 
    name: "Garlic Idli Milagai Podi", 
    tamilName: "பூண்டு இட்லி மிளகாய் பொடி", 
    imageUrl: "/images/garlicidlymilagaipodi.png", 
    description: "Poondu Idli Podi with roasted garlic.", 
    category: "Spice Blends", 
    availablePacks: [
      { size: "100g", price: '50' },
      { size: "250g", price: '100' },
      { size: "500g", price: '175' },
      { size: "1kg", price: '350' }
    ] 
  },
  { 
    _id: "sb6", 
    name: "Black Sesame Idli Podi", 
    tamilName: "கருப்பு எள்ளு இட்லி மிளகாய் பொடி", 
    imageUrl: "/images/karuppuelluidlypodi.png", 
    description: "Karuppu Ellu Idli Podi.", 
    category: "Spice Blends", 
    availablePacks: [
      { size: "100g", price: '50' },
      { size: "250g", price: '100' },
      { size: "500g", price: '175' },
      { size: "1kg", price: '350' }
    ] 
  },
  { 
    _id: "sb7", 
    name: "SPL Idli Milagai Podi", 
    tamilName: "SPL இட்லி மிளகாய் பொடி", 
    imageUrl: "/images/idlymilagaipodi.png", 
    description: "Signature traditional Idli Podi.", 
    category: "Spice Blends", 
    availablePacks: [
      { size: "100g", price: '50' },
      { size: "250g", price: '100' },
      { size: "500g", price: '175' },
      { size: "1kg", price: '350' }
    ] 
  },
  { 
    _id: "sb8", 
    name: "White Sesame Idli Podi", 
    tamilName: "வெள்ளை எள்ளு இட்லி மிளகாய் பொடி", 
    imageUrl: "/images/whitesesameidlypodi.png", 
    description: "Vellai Ellu Idli Podi.", 
    category: "Spice Blends", 
    availablePacks: [
      { size: "100g", price: '50' },
      { size: "250g", price: '100' },
      { size: "500g", price: '175' },
      { size: "1kg", price: '350' }
    ] 
  },

  // --- MASALAS (ETHNIC RANGE) ---
  { 
    _id: "er1",
    name: "Chettinad Chicken Masala", 
    tamilName: "செட்டிநாடு சிக்கன் மசாலா", 
    imageUrl: "/images/chettinadchick.png", 
    description: "Authentic spicy Chettinad style blend.", 
    category: "Masalas", 
    availablePacks: [
      { size: "100g", price: '60' },
      { size: "250g", price: '150' },
      { size: "500g", price: '325' },
      { size: "1kg", price: '650' }

    ] 
  },
  { 
    _id: "er2", 
    name: "Kulambu Milagai Thool", 
    tamilName: "குழம்பு மிளகாய் தூள்", 
    imageUrl: "/images/kulambuchillipowder.png", 
    description: "All-purpose curry chilly powder.", 
    category: "Masalas", 
    availablePacks: [
      { size: "100g", price: '50' }, 
      { size: "250g", price: '125' }, 
      { size: "500g", price: '225' },
      { size: "1kg", price: '450' }
    ] 
  },
  { 
    _id: "er3", 
    name: "Garam Masala", 
    tamilName: "கரம் மசாலா", 
    imageUrl: "/images/Garammasala.png", 
    description: "Rich and aromatic warming spices.", 
    category: "Masalas", 
    availablePacks: [
      { size: "100g", price: '100' }, 
      { size: "250g", price: '250' }, 
      { size: "500g", price: '500' },
      { size: "1kg", price: '1000' }
    ] 
  },
  {
     _id: "er4", 
     name: "SPL Briyani Masala", 
     tamilName: "SPL பிரியாணி மசாலா", 
     imageUrl: "/images/Biriyanimasla.png", 
     description: "Special blend for fragrant Biryani.", 
     category: "Masalas", 
     availablePacks: [
      { size: "100g", price: '180' },
      { size: "250g", price: '450' },
      { size: "500g", price: '900' },
      { size: "1kg", price: '1800' }

    ] 
  },
  { 
    _id: "er5", 
    name: "Chicken Masala", 
    tamilName: "சிக்கன் மசாலா", 
    imageUrl: "/images/Chickenmasala.png", 
    description: "Perfect blend for chicken gravy.", 
    category: "Masalas", 
    availablePacks: [
      { size: "100g", price: '50' },
      { size: "250g", price: '125' },
      { size: "500g", price: '250' },
      { size: "1kg", price: '450' }
    ] 
  },
  {
     _id: "er6", 
     name: "Mutton Masala", 
     tamilName: "மட்டன் மசாலா", 
     imageUrl: "/images/muttonmasala.png", 
     description: "Perfect blend for mutton gravy.", 
     category: "Masalas", 
     availablePacks: [
      { size: "100g", price: '50' },
      { size: "250g", price: '125' },
      { size: "500g", price: '250' },
      { size: "1kg", price: '450' }
    ] 
  },
  { 
    _id: "er7", 
    name: "Fish Fry Masala", 
    tamilName: "மீன் வறுவல் மசாலா", 
    imageUrl: "/images/fishfrymasala.png", 
    description: "Crispy and spicy fish fry blend.", 
    category: "Masalas", 
    availablePacks: [
      { size: "100g", price: '50' },
      { size: "250g", price: '125' },
      { size: "500g", price: '250' },
      { size: "1kg", price: '450' }
    ] 
  },
  {
     _id: "er8", 
     name: "Chicken65 Masala", 
     tamilName: "சிக்கன்65 மசாலா", 
     imageUrl: "/images/chicken65masala.png", 
     description: "Crispy and spicy chicken 65 blend.", 
     category: "Masalas", 
     availablePacks: [
      { size: "100g", price: '50' },
      { size: "250g", price: '125' },
      { size: "500g", price: '250' },
      { size: "1kg", price: '450' }
    ] 
  },

  // --- PURE SPICES ---
  { 
    _id: "ps1", 
    name: "Roasted Chilli Powder", 
    tamilName: "வறுத்த மிளகாய் தூள்", 
    imageUrl: "/images/varuthachillipowder1.png", 
    description: "Varutha Milagai Thool.", 
    category: "Pure Spices", 
    availablePacks: [
      { size: "100g", price: '50' }, 
      { size: "250g", price: '100' },
      { size: "500g", price: '175' },
      { size: "1kg", price: '350' }
    ] 
  },
  { 
    _id: "ps2", 
    name: "SPL Chilli Powder", 
    tamilName: "SPL மிளகாய்தூள்", 
    imageUrl: "/images/chillipowder.png", 
    description: "Pure Red Chilli Powder.", 
    category: "Pure Spices", 
    availablePacks: [
      { size: "100g", price: '50' }, 
      { size: "250g", price: '100' },
      { size: "500g", price: '175' },
      { size: "1kg", price: '350' }
    ] 
  },
  { 
    _id: "ps3", 
    name: "SPL Kashmiri Chilli Powder", 
    tamilName: "SPL காஷ்மீர் மிளகாய்தூள்", 
    imageUrl: "/images/kashmirichillipowder.png", 
    description: "High color, mild heat.", 
    category: "Pure Spices", 
    availablePacks: [
      { size: "100g", price: '75' },
      { size: "250g", price: '200' },
      { size: "500g", price: '275' },
      { size: "1kg", price: '550' }
    ] 
  },
  { 
    _id: "ps4", 
    name: "Country Chilli Powder", 
    tamilName: "நாட்டு மிளகாய் தூள்", 
    imageUrl: "/images/nattuchillipowder.png", 
    description: "Nattu Milagai Thool.", 
    category: "Pure Spices", 
    availablePacks: [
      { size: "100g", price: '50' },
      { size: "250g", price: '100' },
      { size: "500g", price: '175' },
      { size: "1kg", price: '350' }
    ] 
  },
  { 
    _id: "ps5", 
    name: "Coriander Powder", 
    tamilName: "கொத்தமல்லி தூள்", 
    imageUrl: "/images/corrianderpowder.png", 
    description: "Pure Malli Thool.", 
    category: "Pure Spices", 
    availablePacks: [
      { size: "100g", price: '40' }, 
      { size: "250g", price: '80' }, 
      { size: "500g", price: '125' },
      { size: "1kg", price: '225' }
    ] 
  },
  { 
    _id: "ps6", 
    name: "Roasted Country Coriander", 
    tamilName: "வறுத்த நாட்டு கொத்தமல்லி தூள்", 
    imageUrl: "/images/nattucorrianderpowder.png", 
    description: "Varutha Nattu Malli Thool.", 
    category: "Pure Spices", 
    availablePacks: [
      { size: "100g", price: '50' },
      { size: "250g", price: '100' },
      { size: "500g", price: '150' },
      { size: "1kg", price: '250' }
    ] 
  },
  { 
    _id: "ps7", 
    name: "Roasted Pepper Powder", 
    tamilName: "வறுத்த மிளகு தூள்", 
    imageUrl: "/images/pepperpowder.png", 
    description: "Varutha Milagu Thool.", 
    category: "Pure Spices", 
    availablePacks: [ 
      { size: "100g", price: '100' },
      { size: "250g", price: '250' },
      { size: "500g", price: '500' },
      { size: "1kg", price: '1000' }
    ] 
  },
  { 
    _id: "ps8", 
    name: "Cumin Powder", 
    tamilName: "சீரகப்பொடி", 
    imageUrl: "/images/cuminpowder.png", 
    description: "Seeraga Podi.", 
    category: "Pure Spices", 
    availablePacks: [
      { size: "100g", price: '50' },
      { size: "250g", price: '125' },
      { size: "500g", price: '250' },
      { size: "1kg", price: '450' }
    ] 
  },
  { 
    _id: "ps9", 
    name: "Fennel Powder", 
    tamilName: "சோம்பு பொடி", 
    imageUrl: "/images/fennelpowder.png", 
    description: "Sombu Podi.", 
    category: "Pure Spices", 
    availablePacks: [
      { size: "100g", price: '50' },
      { size: "250g", price: '100' },
      { size: "500g", price: '175' },
      { size: "1kg", price: '350' }
    ] 
  },

  // --- FLOURS & MIXES ---
  { 
    _id: "fl1", 
    name: "SPL Sathu Maavu", 
    tamilName: "SPL சத்துமாவு", 
    imageUrl: "/images/satthumaavu.png", 
    description: "Health mix powder.", 
    category: "Flours & Mixes", 
    availablePacks: [
      { size: "250g", price: '100' },
      { size: "500g", price: '175' }, 
      { size: "1kg", price: '350' }
    ] 
  },
  { 
    _id: "fl2", 
    name: "Gram Flour (Besan)", 
    tamilName: "கடலை மாவு", 
    imageUrl: "/images/kadalaimaavu.png", 
    description: "Kadalai Maavu.", 
    category: "Flours & Mixes", 
    availablePacks: [
      { size: "250g", price: '50' },
      { size: "500g", price: '100' }, 
      { size: "1kg", price: '150' }
    ] 
  },
  { 
    _id: "fl3", 
    name: "Green Gram Flour", 
    tamilName: "பச்சை பயிறு மாவு", 
    imageUrl: "/images/greengramflour.png", 
    description: "Pachai Payaru Maavu.", 
    category: "Flours & Mixes", 
    availablePacks: [
      { size: "250g", price: '50' },
      { size: "500g", price: '100' }, 
      { size: "1kg", price: '150' }
    ] 
  },
  { 
    _id: "fl4", 
    name: "Rice Flour", 
    tamilName: "பச்சரிசி மாவு", 
    imageUrl: "/images/riceflour.png", 
    description: "Pacharisi Maavu.", 
    category: "Flours & Mixes", 
    availablePacks: [
      { size: "250g", price: '50' },
      { size: "500g", price: '75' }, 
      { size: "1kg", price: '100' }
    ] 
  },
  { 
    _id: "fl5", 
    name: "Wheat Flour", 
    tamilName: "கோதுமை மாவு", 
    imageUrl: "/images/wheatflour.png", 
    description: "Godhumai Maavu.", 
    category: "Flours & Mixes", 
    availablePacks: [
      { size: "500g", price: '50' }, 
      { size: "1kg", price: '100' }
    ] 
  },
  { 
    _id: "fl6", 
    name: "Idiyappam Maavu", 
    tamilName: "இடியாப்பம் மாவு", 
    imageUrl: "/images/idiyappamflour.png", 
    description: "Fine rice flour for Idiyappam.", 
    category: "Flours & Mixes", 
    availablePacks: [
      { size: "250g", price: '50' },
      { size: "500g", price: '100' }, 
      { size: "1kg", price: '150' }
    ] 
  },
  { 
    _id: "fl8", 
    name: "Bajji Bonda Mix", 
    tamilName: "பஜ்ஜி மாவு", 
    imageUrl: "/images/bajji.png", 
    description: "Instant Bajji Maavu.", 
    category: "Flours & Mixes", 
    availablePacks: [
      { size: "250g", price: '75' },
      { size: "500g", price: '125' }, 
      { size: "1kg", price: '250' }
    ] 
  },
  { 
    _id: "fl9", 
    name: "Adai Maavu", 
    tamilName: "அடை மாவு", 
    imageUrl: "/images/adaidosa.png", 
    description: "Traditional Adai mix.", 
    category: "Flours & Mixes", 
    availablePacks: [
      { size: "250g", price: '75' },
      { size: "500g", price: '125' }, 
      { size: "1kg", price: '250' }
    ] 
  },
  { 
    _id: "fl10", 
    name: "Ragi Flour", 
    tamilName: "ராகி மாவு", 
    imageUrl: "/images/ragiflour.png", 
    description: "Finger Millet flour.", 
    category: "Flours & Mixes", 
    availablePacks: [
      { size: "250g", price: '50' },
      { size: "500g", price: '75' }, 
      { size: "1kg", price: '100' }
    ] 
  },
  { 
    _id: "fl11", 
    name: "Red Rice Flour", 
    tamilName: "சிவப்பரிசி மாவு", 
    imageUrl: "/images/redrice.png", 
    description: "Sivappu Arisi Maavu.", 
    category: "Flours & Mixes", 
    availablePacks: [
      { size: "250g", price: '60' },
      { size: "500g", price: '120' }, 
      { size: "1kg", price: '150' }
    ] 
  },
  { 
    _id: "fl14", 
    name: "Navadhanya Dosa Mix", 
    tamilName: "நவதானிய தோசை மாவு", 
    imageUrl: "/images/navadosa.png", 
    description: "Multi-grain Dosa mix.", 
    category: "Flours & Mixes", 
    availablePacks: [
      { size: "250g", price: '75' },
      { size: "500g", price: '125' }, 
      { size: "1kg", price: '250' }
    ] 
  },
  { 
    _id: "fl15", 
    name: "Murukku Maavu", 
    tamilName: "முறுக்கு மாவு", 
    imageUrl: "/images/murukku1.png", 
    description: "Perfect mix for crispy Murukku.", 
    category: "Flours & Mixes", 
    availablePacks: [
      { size: "250g", price: '75' },
      { size: "500g", price: '125' }, 
      { size: "1kg", price: '250' }
    ] 
  },
  { 
    _id: "fl16", 
    name: "Black Rice Flour", 
    tamilName: "கறுப்பு கவுனி அரிசி மாவு", 
    imageUrl: "/images/blackrice.png", 
    description: "Karuppu Kavuni Arisi Maavu.", 
    category: "Flours & Mixes", 
    availablePacks: [
      { size: "250g", price: '100' },
      { size: "500g", price: '200' }, 
      { size: "1kg", price: '300' }
    ] 
  },
  { 
    _id: "fl17", 
    name: "SPL Poondu Paruppu Podi", 
    tamilName: "SPL பூண்டு பருப்பு பொடி", 
    imageUrl: "/images/poonduparuppupodi.png", 
    description: "Garlic Lentil powder for rice.", 
    category: "Flours & Mixes", 
    availablePacks: [
      { size: "100g", price: '50' },
      { size: "250g", price: '100' },
      { size: "500g", price: '175' }, 
      { size: "1kg", price: '350' }
    ] 
  },

  // --- AROMATIC SPICES ---
  { 
    _id: "as1", 
    name: "Cardamom", 
    tamilName: "ஏலக்காய்", 
    imageUrl: "/images/cardoman.png", 
    description: "Premium whole cardamom pods.", 
    category: "Aromatic spices", 
    availablePacks: [
      { size: "1kg", price: '2800' }
    ] 
  },
  { 
    _id: "as2", 
    name: "Cloves", 
    tamilName: "கிராம்பு", 
    imageUrl: "/images/cloves.png", 
    description: "Whole aromatic cloves.", 
    category: "Aromatic spices", 
    availablePacks: [
      { size: "1kg", price: '800' }
    ] 
  },
  { 
    _id: "as3", 
    name: "Cinnamon Sticks", 
    tamilName: "இலவங்கப்பட்டை", 
    imageUrl: "/images/cinnamon.png", 
    description: "Whole cinnamon sticks.", 
    category: "Aromatic spices", 
    availablePacks: [
      { size: "1kg", price: '300' }
    ] 
  },
  { 
    _id: "as4", 
    name: "Star Anise", 
    tamilName: "தாரா அனைஸ்", 
    imageUrl: "/images/staranise.png", 
    description: "Whole star anise pods.", 
    category: "Aromatic spices", 
    availablePacks: [
      { size: "1kg", price: '650' }
    ] 
  },
  { 
    _id: "as5", 
    name: "Mace", 
    tamilName: "ஜாதிக்காய்", 
    imageUrl: "/images/mace.png", 
    description: "Whole mace blades.", 
    category: "Aromatic spices", 
    availablePacks: [
      { size: "1kg", price: '850' }
    ] 
  },
  { 
    _id: "as6", 
    name: "Dry Ginger", 
    tamilName: "சுக்கு", 
    imageUrl: "/images/dryginger.png", 
    description: "Whole dry ginger pieces.", 
    category: "Aromatic spices", 
    availablePacks: [
      { size: "1kg", price:'350' }
    ]
  },
  { 
    _id: "as7", 
    name: "Black Peppercorns", 
    tamilName: "கருப்பு மிளகு", 
    imageUrl: "/images/blackpepper.png", 
    description: "Whole black peppercorns.", 
    category: "Aromatic spices", 
    availablePacks: [
      { size: "1kg", price: '800' }
    ] 
  },
  { 
    _id: "as8", 
    name: "White Peppercorns", 
    tamilName: "வெள்ளை மிளகு", 
    imageUrl: "/images/whitepepper.png", 
    description: "Whole white peppercorns.", 
    category: "Aromatic spices", 
    availablePacks: [
      { size: "1kg", price: '650' }
  ] 
  },
  { 
    _id: "as9", 
    name: "Cumin Seeds", 
    tamilName: "சீரகம்", 
    imageUrl: "/images/cuminseeds.png", 
    description: "Whole cumin seeds.", 
    category: "Aromatic spices", 
    availablePacks: [
      { size: "1kg", price: '350' }
    ] 
  },
  { 
    _id: "as10", 
    name: "Fennel Seeds", 
    tamilName: "சோம்பு", 
    imageUrl: "/images/fennelseeds.png", 
    description: "Whole fennel seeds.", 
    category: "Aromatic spices", 
    availablePacks: [
      { size: "1kg", price: '225' }
    ] 
  },
  { 
    _id: "as11", 
    name: "Mustard Seeds", 
    tamilName: "கடுகு", 
    imageUrl: "/images/mustardseeds.png", 
    description: "Whole mustard seeds.", 
    category: "Aromatic spices", 
    availablePacks: [
      { size: "1kg", price: '90' }
    ] 
  },
  { 
    _id: "as12", 
    name: "Fenugreek Seeds", 
    tamilName: "வெந்தயம்", 
    imageUrl: "/images/fenugreek.png", 
    description: "Whole fenugreek seeds.", 
    category: "Aromatic spices", 
    availablePacks: [
      { size: "1kg", price: '85' }
    ] 
  },
   { 
    _id: "as13", 
    name: "Biriyani leaf", 
    tamilName: "பிரியாணி இலை", 
    imageUrl: "/images/Biriyanileaf.png", 
    description: "Whole biriyani leaves.", 
    category: "Aromatic spices", 
    availablePacks: [
      { size: "1kg", price: '150' }
    ] 
  },

  { 
    _id: "as14", 
    name: "Stone flower", 
    tamilName: "கடல் பாசி", 
    imageUrl: "/images/stoneflower.png", 
    description: "Whole stone flowers.", 
    category: "Aromatic spices", 
    availablePacks: [
      { size: "1kg", price: '600' }
    ] 
  },
  { 
    _id: "as15", 
    name: "Kapok Buds", 
    tamilName: "மராட்டி மூக்கு", 
    imageUrl: "/images/kapokbuds.png", 
    description: "Whole kapok buds.", 
    category: "Aromatic spices", 
    availablePacks: [
      { size: "1kg", price: '350' }
    ] 
  },
  { 
    _id: "as16", 
    name: "Poppy seeds", 
    tamilName: "கசகசா", 
    imageUrl: "/images/poppyseeds.png", 
    description: "Whole poppy seeds.", 
    category: "Aromatic spices", 
    availablePacks: [
      { size: "1kg", price: '1800' }
    ] 
  },
  { 
    _id: "as17", 
    name: "Turmeric Finger", 
    tamilName: "விரலி மஞ்சள்", 
    imageUrl: "/images/turmericfinger.png", 
    description: "Whole turmeric fingers.", 
    category: "Aromatic spices", 
    availablePacks: [
      { size: "1kg", price: '225' }
    ] 
  },
  { 
    _id: "as18", 
    name: "Corriander seeds", 
    tamilName: "மல்லி", 
    imageUrl: "/images/corrianderseeds.png", 
    description: "Whole corriander seeds.", 
    category: "Aromatic spices", 
    availablePacks: [
      { size: "1kg", price: '180' }
    ] 
  },
  { 
    _id: "as19", 
    name: "Garlic", 
    tamilName: "பூண்டு", 
    imageUrl: "/images/garlic.png", 
    description: "Whole garlic cloves.", 
    category: "Aromatic spices", 
    availablePacks: [
      { size: "1kg", price: '250' }
    ] 
  },

  // --- PULSES ---
  { 
    _id: "gn1", 
    name: "Kadalai Paruppu", 
    tamilName: "கடலை பருப்பு", 
    imageUrl: "/images/kadalaiparuppu1.png", 
    description: "Premium Split Pigeon Pea.", 
    category: "Pulses", 
    availablePacks: [
      { size: "1kg", price: '100' }
    ] 
  },
  { 
    _id: "gn2", 
    name: "Urad Dal", 
    tamilName: "உருட்டு உளுந்து", 
    imageUrl: "/images/ulunthu1.png", 
    description: "Premium Urad Dal.", 
    category: "Pulses", 
    availablePacks: [
      { size: "1kg", price: '140' }
    ] 
  },
  { 
    _id: "gn3", 
    name: "Toor Dal", 
    tamilName: "துவரம் பருப்பு", 
    imageUrl: "/images/thuvaram.png", 
    description: "Premium Split Pigeon Pea.", 
    category: "Pulses", 
    availablePacks: [
      { size: "1kg", price: '150' }
    ] 
  },
  { 
    _id: "gn4", 
    name: "Black Urad Dal", 
    tamilName: "கருப்பு உளுந்து", 
    imageUrl: "/images/karuppuuraddal.png", 
    description: "Whole black gram.", 
    category: "Pulses", 
    availablePacks: [
      { size: "1kg", price: '120' }
    ] 
  },
  { 
    _id: "gn5", 
    name: "White Urad Dal", 
    tamilName: "வெள்ளை உளுந்து", 
    imageUrl: "/images/whiteuraddal.png",
     description: "Premium split white gram.",
     category: "Pulses",
     availablePacks: [
       { size: "1kg",price: "120"}
     ]
   },
   { 
     _id:"gn6" ,
     name: "Moong Dal",
     tamilName: "மூங் பருப்பு",
     imageUrl: "/images/moongdal.png",
     description: "Premium Moong Dal.",
     category: "Pulses",
     availablePacks: [
       { size: "1kg", price: '120'}
     ]
   },
  { 
    _id: "gn7", 
    name: "Roasted Gram", 
    tamilName: "பொட்டுக்கடலை", 
    imageUrl: "/images/pottukdalai.png", 
    description: "Pottu Kadalai.", 
    category: "Pulses", 
    availablePacks: [
      { size: "1kg", price: '120' }
    ] 
  },
  { 
    _id: "gn8", 
    name: "Groundnut", 
    tamilName: "நிலக்கடலை", 
    imageUrl: "/images/groundnut.png", 
    description: "Premium Peanuts.", 
    category: "Pulses", 
    availablePacks: [
      { size: "1kg", price: '180' }
    ] 
  },

  // -- NUTS ---
  {
     _id: "nu1", 
     name: "Whole Cashew", 
     tamilName: "முழு முந்திரி", 
     imageUrl: "/images/fullcashew.png", 
     description: "Full premium cashews.", 
     category: "Nuts", 
     availablePacks: [
      { size: "1kg", price: '750' }
    ]
  },
  { 
    _id: "nu2", 
    name: "Half Cashew", 
    tamilName: "அரை முந்திரி", 
    imageUrl: "/images/halfcashew.png", 
    description: "Split half cashews.",
    category: "Nuts", 
    availablePacks: [
      { size: "1kg", price: '700' }
    ] 
  },
  { 
    _id: "nu3", 
    name: "Quarter Cashew", 
    tamilName: "முந்திரி துண்டுகள்", 
    imageUrl: "/images/quatercashew.png", 
    description: "Pieces of premium cashew.", 
    category: "Nuts", 
    availablePacks: [ 
      { size: "1kg", price: '650' }
    ]
  },
  { 
    _id: "nu4", 
    name: "Cashew 1/8 Special", 
    tamilName: "முந்திரி குருணை", 
    imageUrl: "/images/kalcashew.png", 
    description: "Fine cashew bits for sweets.", 
    category: "Nuts", 
    availablePacks: [
      { size: "1kg", price: '450' }
    ] 
  },
  { 
    _id: "nu5", 
    name: "Almonds", 
    tamilName: "பாதம்", 
    imageUrl: "/images/Almonds.png", 
    description: "Premium California Almonds.", 
    category: "Nuts", 
    availablePacks: [
      { size: "1kg", price: '1000' }
    ] 
  },
  { 
    _id: "nu6", 
    name: "Pistachio", 
    tamilName: "பிஸ்தா", 
    imageUrl: "/images/pista.png", 
    description: "Premium Pistachios.", 
    category: "Nuts", 
    availablePacks: [
      { size: "1kg", price: '2300' }
    ] 
  },
  { 
    _id: "nu7", 
    name: "Salted pistachios", 
    tamilName: "உப்பு பிஸ்தா", 
    imageUrl: "/images/saltpista.png", 
    description: "Roasted and salted pistachios.", 
    category: "Nuts", 
    availablePacks: [
      { size: "1kg", price: '1300' }
    ] 
  },
  { 
    _id: "nu8", 
    name: "Walnut", 
    tamilName: "வால்நட்", 
    imageUrl: "/images/walnuts.png", 
    description: "Premium Walnut kernels.", 
    category: "Nuts", 
    availablePacks: [
      { size: "1kg", price: '950' }
    ] 
  },
  { 
    _id: "nu9", 
    name: "Black Raisins", 
    tamilName: "கருப்பு திராட்சை", 
    imageUrl: "/images/blackgrapes.png", 
    description: "Sweet seedless black raisins.", 
    category: "Nuts", 
    availablePacks: [
      { size: "1kg", price: '475' }
    ] 
  }, 
  { 
    _id: "nu10", 
    name: "White Raisins", 
    tamilName: "வெள்ளை திராட்சை", 
    imageUrl: "/images/whitegrapes.png", 
    description: "Premium long white raisins.", 
    category: "Nuts",
     availablePacks:[
      { size:"1kg" , price:'475'}]
 },
 { 
  _id:"nu11" , 
  name:"Figs" , 
  tamilName:"அத்திப்பழம்" , 
  imageUrl:"/images/fig.png" , 
  description:"Soft premium dried figs." , 
  category:"Nuts" , 
  availablePacks:[
    { size:"1kg" , price:'900'}
  ] 
}
];

export const productCategories = ["All", "Pure Spices", "Spice Blends", "Masalas", "Flours & Mixes", "Aromatic spices", "Pulses", "Nuts"];