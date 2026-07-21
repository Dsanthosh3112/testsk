import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import CartDrawer from './CartDrawer'; // 1. Import our CartDrawer component

const Navbar = () => {
  const { getCartCount } = useCart(); // 2. Retrieve dynamic badge count
  const [isCartOpen, setIsCartOpen] = useState(false); // 3. Manage Drawer Visibility

  return (
    <>
      <nav className="bg-white border-b border-zinc-100 sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        {/* Your Brand Logo */}
        <div className="text-emerald-800 font-extrabold text-xl tracking-tight">
          SK MASALA
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          
          {/* CART ICON BUTTON */}
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2.5 bg-zinc-50 hover:bg-zinc-100 rounded-full border border-zinc-200 transition-all active:scale-95"
            aria-label="View shopping cart"
          >
            {/* Simple Cart SVG Icon */}
            <svg className="w-5 h-5 text-zinc-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>

            {/* DYNAMIC RED BADGE COUNT */}
            {getCartCount() > 0 && (
              <span className="absolute -top-1 -right-1 bg-rose-600 text-white font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-white animate-pulse">
                {getCartCount()}
              </span>
            )}
          </button>
          
        </div>
      </nav>

      {/* 4. Render the Sliding Drawer UI outside the standard layout hierarchy */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Navbar;