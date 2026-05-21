import React from 'react';

const ProductCard = ({ product, onProductClick }) => {
  return (
    <div 
      className="bg-white rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group relative aspect-[4/5] border border-stone-100"
    >
      {/* 1. THE FULL BACKGROUND IMAGE AREA */}
      <div className="absolute inset-0 z-0">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          loading="eager"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Subtle Dark Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/20 to-transparent"></div>
      </div>

      {/* 2. OVERLAID TEXT AREA */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-6 flex flex-col">
        <div className="mb-4">
          <h3 className="text-xl font-black text-white uppercase tracking-tighter leading-tight">
            {product.name}
          </h3>
          <p className="text-emerald-100 font-bold text-sm mt-1">
            {product.tamilName}
          </p>
        </div>
        
        <p className="text-stone-100/90 text-xs leading-relaxed mb-6 line-clamp-2">
          {product.description}
        </p>

        <button 
          onClick={onProductClick}
          className="w-full py-3 rounded-xl border-2 border-white text-white font-black text-xs uppercase tracking-widest hover:bg-white hover:text-emerald-950 transition-all active:scale-95"
        >
          View Details
        </button>
      </div>

      {/* Category Badge Overlaid on Top */}
      <div className="absolute top-4 left-4 z-20">
        <span className="bg-white/90 backdrop-blur-sm text-emerald-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
          {product.category}
        </span>
      </div>
    </div>
  );
};

export default ProductCard;