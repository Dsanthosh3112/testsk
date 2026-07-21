import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate(); // For the back button action
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get(`https://skmasala-backend.onrender.com/api/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!product) return <div className="p-20 text-center">Loading Excellence...</div>;

  const whatsappMessage = `Hello SK Masala, I want to get a price quote for:\n\n` +
                          `Product: ${product.name}\n` +
                          `Category: ${product.category}`;

  return (
    <div className="min-h-screen bg-white pt-20 md:pt-32 px-4 md:px-6 relative">
      
      {/* 🛠️ FIXED: Floating Back/Close Button for Mobile & Desktop */}
      <div className="max-w-6xl mx-auto pt-4 pb-2">
        <button
          onClick={() => navigate(-1)} // Navigates back seamlessly
          className="inline-flex items-center gap-2 bg-stone-100 hover:bg-stone-200 text-stone-800 px-4 py-2 rounded-xl text-sm font-bold transition-all border border-stone-200 shadow-sm active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Products
        </button>
      </div>

      {/* Main Grid Wrapper with optimized cross-browser gap parameters */}
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 pb-12">
        
        {/* Left: Product Image */}
        <div className="bg-stone-50 p-6 md:p-10 rounded-2xl flex items-center justify-center border border-stone-100 h-64 md:h-auto max-h-[500px]">
          <img src={product.imageUrl} alt={product.name} className="max-h-full md:max-h-[500px] object-contain drop-shadow-2xl" />
        </div>

        {/* Right: Details */}
        <div className="flex flex-col justify-center">
          <nav className="text-xs font-bold text-stone-400 mb-3 md:mb-4 uppercase tracking-widest">
            Home &gt; Products &gt; {product.category}
          </nav>
          
          {/* Managed responsive title text sizes for mobile views */}
          <h1 className="text-3xl md:text-5xl font-black text-stone-900 mb-2 underline decoration-emerald-500 decoration-4 md:decoration-8 underline-offset-4 md:underline-offset-8">
            {product.name}
          </h1>
          <p className="text-emerald-700 font-bold mt-2 md:mt-4 uppercase tracking-tighter text-xs md:text-sm">Manufacturer & Exporter</p>
          
          <div className="mt-6 md:mt-8 space-y-4 md:space-y-6 text-stone-600 leading-relaxed">
            <p className="text-base md:text-lg italic font-serif">"{product.description}"</p>
            <ul className="space-y-3 text-sm md:text-base">
               <li className="flex items-center gap-3">✅ <span className="font-bold text-stone-800">100% Pure:</span> No artificial colors</li>
               <li className="flex items-center gap-3">✅ <span className="font-bold text-stone-800">Premium Grade:</span> Sourced directly from farms</li>
               <li className="flex items-center gap-3">✅ <span className="font-bold text-stone-800">Quality:</span> FSSAI Certified processing</li>
            </ul>
          </div>

          <a 
            href={`https://wa.me/917708906866?text=${encodeURIComponent(whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 md:mt-12 bg-orange-500 hover:bg-orange-600 text-white text-center py-3.5 md:py-4 rounded-xl font-black uppercase tracking-widest transition-all shadow-xl shadow-orange-200 text-sm md:text-base"
          >
            Get Price Quote
          </a>
        </div>
      </div>
    </div>
  );
}