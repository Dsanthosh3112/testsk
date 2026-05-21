import React, { useState, useEffect } from 'react';

export default function ProductModal({ isOpen, onClose, product }) {
  // 1. Add state to track the selected weight/pack
  const [selectedPack, setSelectedPack] = useState(null);

  // Reset the selection whenever a new product is opened
  useEffect(() => {
    if (product && product.availablePacks && product.availablePacks.length > 0) {
      setSelectedPack(product.availablePacks[0]); // Default to first pack
    } else {
      setSelectedPack(null);
    }
  }, [product]);

  if (!isOpen || !product) return null;

  const handleWhatsApp = () => {
    // 2. Include selected weight and price in the WhatsApp message
    const weightInfo = selectedPack ? `${selectedPack.size} (Price: ₹${selectedPack.price})` : "General enquiry";
    const message = `Hello SK Masala! I am interested in ${product.name} (${product.tamilName}).\nSelected Size: ${weightInfo}.\nCan I get more details?`;
    
    const text = encodeURIComponent(message);
    window.open(`https://wa.me/917708906866?text=${text}`, '_blank');
  };

  const productImage = product.imageUrl || '/images/placeholder.png';

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 md:p-8">
      <div className="relative bg-white rounded-[3rem] w-full max-w-6xl min-h-[60vh] md:min-h-[75vh] overflow-hidden shadow-2xl flex flex-col md:flex-row animate-in fade-in zoom-in duration-300">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-8 right-8 text-white text-3xl font-bold z-50 hover:scale-110 transition-transform bg-black/30 hover:bg-black/50 w-12 h-12 flex items-center justify-center rounded-full"
          aria-label="Close modal"
        >
          ✕
        </button>

        {/* Left: Full Image Side */}
        <div className="flex-[1.2] relative overflow-hidden bg-stone-100">
          <img 
            src={productImage} 
            alt={product.name} 
            loading="eager" 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-transparent to-transparent"></div>
          
          <div className="absolute inset-x-0 bottom-0 p-10 z-10 text-center">
             <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter leading-tight">
               {product.name}
             </h2>
             <p className="text-emerald-400 text-2xl font-bold mt-2">{product.tamilName}</p>
          </div>
        </div>

        {/* Right: Info Side */}
        <div className="bg-white flex-1 p-10 md:p-16 flex flex-col justify-center">
          <div className="mb-8">
            <span className="text-[#C5A059] font-bold uppercase tracking-[0.3em] text-xs mb-3 block">
              Authentic Trichy Blend
            </span>
            <h3 className="text-5xl font-black text-emerald-950 leading-tight uppercase tracking-tighter">
              {product.name}
            </h3>
            <p className="text-emerald-700 font-bold text-2xl mt-2">{product.tamilName}</p>
          </div>
          
          <div className="space-y-6 mb-10">
            <p className="text-stone-600 text-lg leading-relaxed italic border-l-4 border-emerald-100 pl-6">
              "{product.description}"
            </p>
            
            {/* 3. Weight Selection Area with Prices */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-stone-400 font-bold uppercase tracking-widest text-xs">Select Quantity</span>
                {selectedPack && (
                  <span className="text-3xl font-black text-emerald-900 animate-in fade-in slide-in-from-right-4">
                    ₹{selectedPack.price}
                  </span>
                )}
              </div>
              
              <div className="flex flex-wrap gap-3">
                {product.availablePacks && product.availablePacks.map((pack) => (
                  <button 
                    key={pack.size} 
                    onClick={() => setSelectedPack(pack)}
                    className={`px-6 py-3 rounded-xl text-sm font-bold border-2 transition-all duration-200 ${
                      selectedPack?.size === pack.size 
                      ? "bg-emerald-900 border-emerald-900 text-white shadow-lg scale-105" 
                      : "bg-stone-50 border-stone-200 text-stone-700 hover:border-emerald-200"
                    }`}
                  >
                    {pack.size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button 
            onClick={handleWhatsApp} 
            className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl flex items-center justify-center gap-4 transition-all hover:translate-y-[-4px] active:scale-95 text-lg"
          >
            <span className="text-2xl">💬</span> Enquiry on WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}