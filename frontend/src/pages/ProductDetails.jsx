import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!product) return <div className="p-20 text-center">Loading Excellence...</div>;

  return (
    <div className="min-h-screen bg-white pt-32 px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* Left: Product Image */}
        <div className="bg-stone-50 p-10 rounded-2xl flex items-center justify-center border border-stone-100">
          <img src={product.imageUrl} alt={product.name} className="max-h-[500px] object-contain drop-shadow-2xl" />
        </div>

        {/* Right: Details */}
        <div className="flex flex-col justify-center">
          <nav className="text-xs font-bold text-stone-400 mb-4 uppercase tracking-widest">
            Home &gt; Products &gt;  {product.category}
          </nav>
          <h1 className="text-5xl font-black text-stone-900 mb-2 underline decoration-emerald-500 decoration-8 underline-offset-8">
            {product.name}
          </h1>
          <p className="text-emerald-700 font-bold mt-4 uppercase tracking-tighter text-sm">Manufacturer & Exporter</p>
          
          <div className="mt-8 space-y-6 text-stone-600 leading-relaxed">
            <p className="text-lg italic font-serif">"{product.description}"</p>
            <ul className="space-y-3">
               <li className="flex items-center gap-3">✅ <span className="font-bold text-stone-800">100% Pure:</span> No artificial colors</li>
               <li className="flex items-center gap-3">✅ <span className="font-bold text-stone-800">Premium Grade:</span> Sourced directly from farms</li>
               <li className="flex items-center gap-3">✅ <span className="font-bold text-stone-800">Quality:</span> FSSAI Certified processing</li>
            </ul>
          </div>

          <a 
            href={`https://wa.me/917708906866?text=I want to get a price quote for ${product.name}`}
            className="mt-12 bg-orange-500 hover:bg-orange-600 text-white text-center py-4 rounded-xl font-black uppercase tracking-widest transition-all shadow-xl shadow-orange-200"
          >
            Get Price Quote
          </a>
        </div>
      </div>
    </div>
  );
}