import React from 'react';
import { useCart } from '../context/CartContext';

const CartDrawer = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, addToCart, getCartTotal, clearCart } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[300] overflow-hidden animate-fade-in">
      {/* Dark background overlay */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        {/* Sliding Panel */}
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full">
          
          {/* Header */}
          <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
            <h2 className="text-xl font-black text-emerald-950 uppercase tracking-wide">
              Your Spice Cart
            </h2>
            <button 
              onClick={onClose}
              className="text-zinc-400 hover:text-zinc-600 p-2 rounded-full hover:bg-zinc-100 transition-all"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <span className="text-4xl mb-2">🛒</span>
                <p className="text-zinc-500 font-medium">Your cart is empty!</p>
                <button 
                  onClick={onClose}
                  className="mt-4 text-emerald-800 font-semibold text-sm hover:underline"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div key={`${item._id}-${item.selectedWeight}`} className="flex items-center gap-4 p-3 bg-zinc-50 rounded-2xl border border-zinc-100">
                  <img 
                    src={item.imageUrl} 
                    alt={item.name} 
                    className="w-16 h-16 object-cover rounded-xl bg-zinc-200"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-zinc-800 font-bold truncate text-sm uppercase">{item.name}</h4>
                    <p className="text-xs text-zinc-400">{item.selectedWeight}</p>
                    <p className="text-emerald-700 font-bold text-sm mt-1">₹{item.price * item.quantity}</p>
                  </div>
                  
                  {/* Quantity Controls */}
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="flex items-center gap-2 bg-white border border-zinc-200 rounded-lg px-2 py-1">
                      <button 
                        onClick={() => addToCart(item, item.selectedWeight, -1)}
                        className="text-zinc-500 hover:text-zinc-800 font-bold text-xs px-1"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold text-zinc-800">{item.quantity}</span>
                      <button 
                        onClick={() => addToCart(item, item.selectedWeight, 1)}
                        className="text-zinc-500 hover:text-zinc-800 font-bold text-xs px-1"
                      >
                        +
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item._id, item.selectedWeight)}
                      className="text-rose-500 hover:text-rose-700 text-xs font-semibold"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Info */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-zinc-100 bg-zinc-50 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-zinc-500 font-semibold text-sm">Subtotal</span>
                <span className="text-zinc-800 text-2xl font-black">₹{getCartTotal()}</span>
              </div>
              
              <div className="flex gap-2">
                <button 
                  onClick={clearCart}
                  className="px-4 py-3 bg-zinc-200 hover:bg-zinc-300 text-zinc-700 font-bold text-xs uppercase tracking-wider rounded-xl transition-all"
                >
                  Clear
                </button>
                <button 
                  onClick={() => alert("Proceeding with your dynamic cart payment checkout flow...")}
                  className="flex-1 bg-emerald-800 hover:bg-emerald-900 text-white text-center font-bold text-sm uppercase tracking-wider py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-800/10 transition-all"
                >
                  Checkout Now
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default CartDrawer;