import React, { useState, useEffect } from 'react';
// 1. IMPORT THE USE_CART HOOK
import { useCart } from '../context/CartContext';
import axios from 'axios';

const ProductModal = ({ product, onClose }) => {
  const [selectedPack, setSelectedPack] = useState({ size: 'Unavailable', price: 'N/A' });
  
  // 2. RETRIEVE CART ACTIONS
  const { addToCart } = useCart();

  // Automatically update the selected pack to the first available size whenever a new product is opened
  useEffect(() => {
    if (product?.availablePacks && product.availablePacks.length > 0) {
      setSelectedPack(product.availablePacks[0]);
    } else {
      setSelectedPack({ size: 'Unavailable', price: 'N/A' });
    }
  }, [product]);

  if (!product) return null;

  // Formatted text safely to prevent special characters or brackets from breaking the mobile URL intent
  const cleanProductName = product.name.replace(/[()]/g, '');
  const cleanTamilName = product.tamilName ? product.tamilName.replace(/[()]/g, '') : '';

  // Included a delivery address placeholder for WhatsApp
  const whatsappMessage = `Hello SK Masala, I want to order/enquire about:\n` +
                          `• Product: ${cleanProductName} - ${cleanTamilName}\n` +
                          `• Pack Size: ${selectedPack.size}\n` +
                          `• Price: ₹${selectedPack.price}\n\n` +
                          `*My Delivery Details:*\n` +
                          `• Name: \n` +
                          `• Address: `;

  // 3. ACTION HANDLERS FOR NEW BUTTONS
  const handleAddToCart = () => {
    if (selectedPack.price === 'N/A') {
      alert("This pack size is currently unavailable.");
      return;
    }
    // Add product item, selected weight variant and quantity (default 1) to cart
    addToCart(product, selectedPack.size, 1);
    alert(`${product.name} (${selectedPack.size}) added to your cart!`);
  };

  const handleBuyNow = async () => {
    if (selectedPack.price === 'N/A') {
      alert("This pack size is currently unavailable.");
      return;
    }

    try {
      const priceAmount = Number(selectedPack.price);

      // UPDATE THIS BASE URL TO YOUR ACTUAL BACKEND SERVICE URL
      const BACKEND_URL = "https://skmasala-backend.onrender.com"; // OR "http://localhost:5000" if testing locally

      // Create a Razorpay Order through your backend
      const response = await axios.post(`${BACKEND_URL}/api/payment/orders`, {
        amount: priceAmount,
        currency: 'INR',
      });

      const orderData = response.data;

      // Configure checkout settings
      const options = {
        key: "rzp_live_TG8pejm6pECepY", // Your Live Razorpay Key
        amount: orderData.amount,
        currency: orderData.currency,
        name: "SK Masala",
        description: `Purchase: ${product.name} (${selectedPack.size})`,
        image: "/images/sklogo-removebg-preview.png",
        order_id: orderData.id,
        notes: {
          shipping_address: "Address collected during checkout"
        },
        handler: async function (paymentResponse) {
          // Verify signature on backend
          const verificationResponse = await axios.post(
            `${BACKEND_URL}/api/payment/verify`, 
            paymentResponse
          );
          
          if (verificationResponse.data.success) {
            alert("Payment successful! Your order has been placed.");
            onClose(); // Auto close modal after successful purchase
          } else {
            alert("Payment verification failed.");
          }
        },
        prefill: {
          name: "",       // Left empty so customer inputs their name
          email: "",      // Left empty so customer inputs their email
          contact: "",    // Left empty so customer inputs their phone number
        },
        theme: {
          color: "#065f46", // Brand Emerald green color
        },
      };

      const razorpayInstance = new window.Razorpay(options);
      razorpayInstance.open();

    } catch (error) {
      console.error("Order creation failed:", error);
      alert("Could not initialize payment window. Please verify your backend server is active.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-start justify-center p-4 z-[200] overflow-y-auto pt-24 md:pt-12">
      
      {/* FIXED CLOSE BUTTON */}
      <button 
        onClick={onClose}
        className="fixed top-20 right-4 md:absolute md:top-4 md:right-4 bg-emerald-900 md:bg-black/40 hover:bg-emerald-800 md:hover:bg-black/60 text-white rounded-full p-3 md:p-2 z-[210] transition-all shadow-lg border border-white/20"
        aria-label="Close modal"
      >
        <svg className="w-6 h-6 md:w-5 md:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div className="bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row w-full max-w-4xl min-h-[480px] relative animate-fade-in mb-8">
        
        {/* LEFT COLUMN: IMAGE LAYER */}
        <div className="w-full md:w-1/2 relative bg-zinc-900 h-64 md:h-auto min-h-[300px] md:min-h-[400px]">
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-full object-cover absolute inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 md:p-8">
            <h3 className="text-white text-2xl md:text-3xl font-bold uppercase tracking-wide">
              {product.name}
            </h3>
            <p className="text-emerald-400 font-medium text-sm md:text-base mt-1">
              {product.tamilName}
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: INTERACTION LAYER */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between bg-white">
          <div>
            <span className="text-amber-600 font-semibold text-xs tracking-widest uppercase block mb-1">
              Authentic Trichy Blend
            </span>
            <h2 className="text-zinc-800 text-2xl md:text-3xl font-extrabold uppercase tracking-tight leading-tight">
              {product.name}
            </h2>
            <p className="text-emerald-700 font-semibold text-lg mt-1">
              {product.tamilName}
            </p>

            <div className="border-l-2 border-zinc-200 pl-3 my-4">
              <p className="text-zinc-500 italic text-sm md:text-base leading-relaxed">
                "{product.description}"
              </p>
            </div>

            {/* Price Display Block */}
            <div className="flex items-center justify-between items-baseline my-4">
              <span className="text-zinc-400 text-xs font-bold uppercase tracking-wider">
                Select Quantity
              </span>
              <span className="text-zinc-800 text-2xl md:text-3xl font-black flex items-center">
                {selectedPack.price !== 'N/A' ? `₹${selectedPack.price}` : 'N/A'}
              </span>
            </div>

            {/* Pack Buttons */}
            <div className="flex flex-wrap gap-2 mb-6">
              {product.availablePacks && product.availablePacks.length > 0 ? (
                product.availablePacks.map((pack, idx) => {
                  const isSelected = selectedPack.size === pack.size;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedPack(pack)}
                      className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-xl border transition-all duration-200 ${
                        isSelected
                          ? 'bg-emerald-800 border-emerald-800 text-white shadow-md shadow-emerald-800/20'
                          : 'bg-zinc-50 border-zinc-200 text-zinc-600 hover:bg-zinc-100'
                      }`}
                    >
                      {pack.size}
                    </button>
                  );
                })
              ) : (
                <span className="text-xs text-rose-600 font-medium bg-rose-50 px-3 py-1.5 rounded-lg">
                  Out of stock sizes
                </span>
              )}
            </div>
          </div>

          {/* DYNAMIC THREE-BUTTON ACTION LAYOUT */}
          <div className="flex flex-col gap-2 mt-4 w-full">
            
            {/* 1. Add To Cart Button */}
            <button
              onClick={handleAddToCart}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white text-center font-bold uppercase tracking-wider py-3.5 px-6 rounded-2xl shadow-lg shadow-amber-500/10 flex items-center justify-center gap-2 transform active:scale-[0.98] transition-all"
            >
              Add To Cart
            </button>

            {/* 2. Buy Now Button */}
            <button
              onClick={handleBuyNow}
              className="w-full bg-emerald-800 hover:bg-emerald-900 text-white text-center font-bold uppercase tracking-wider py-3.5 px-6 rounded-2xl shadow-lg shadow-emerald-800/20 flex items-center justify-center gap-2 transform active:scale-[0.98] transition-all"
            >
              Buy Now
            </button>

            {/* 3. WhatsApp Direct Action CTA */}
            <a
              href={`https://wa.me/917708906866?text=${encodeURIComponent(whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white text-center font-bold uppercase tracking-wider py-3.5 px-6 rounded-2xl shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transform active:scale-[0.98] transition-all"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397 0 12.008 0c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 12.004-11.95 12.004-.003 0-.005 0-.008 0-1.996-.001-3.951-.5-5.688-1.448L0 24zm6.59-4.859c1.62.962 3.377 1.469 5.323 1.47l.006.001c5.441 0 9.865-4.422 9.869-9.866.002-2.637-1.023-5.117-2.887-6.981C17.035 1.898 14.558 1.86 11.99 1.86c-5.443 0-9.866 4.421-9.87 9.865-.001 1.839.48 3.633 1.392 5.2l-.993 3.628 3.712-.973z"/>
              </svg>
              Enquiry on WhatsApp
            </a>

          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductModal;