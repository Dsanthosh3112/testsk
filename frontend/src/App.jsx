import { useEffect, useState } from 'react';
import axios from 'axios'; 
import { initialProducts, productCategories } from './data/products.js'; 
import ProductCard from './components/ProductCard'; 
import ProductModal from './components/ProductModal'; 

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [loading, setLoading] = useState(true); 

  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null); 
  const [isModalOpen, setIsModalOpen] = useState(false); 
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    category: 'Choose a category',
    message: ''
  });

  // --- OUR STORY SLIDESHOW LOGIC ---
  const storyImages = [
    "/images/Nameboard.jpeg",
    "/images/skmasala.jpeg",               // Added extension
    "/images/skdryfruits.jpeg",
    "/images/inshot.jpeg" // Replace with your actual 4 image paths
  ];
  const [currentStoryImg, setCurrentStoryImg] = useState(0);

  useEffect(() => {
    const storyTimer = setInterval(() => {
      setCurrentStoryImg((prev) => (prev === storyImages.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(storyTimer);
  }, [storyImages.length]);
  // --------------------------------

  useEffect(() => {
    setLoading(true); 
    setProducts(initialProducts);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500); 
    return () => clearTimeout(timer);
  }, []); 

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
  };

  const openModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  // const handleFormSubmit = (e) => {
  //   e.preventDefault();
  //   const businessNumber = "918778943100"; 
  //   const text = `*New Enquiry - SK Masala*%0a%0a` +
  //                `*Name:* ${formData.name}%0a` +
  //                `*Phone:* ${formData.phone}%0a` +
  //                `*Product Category:* ${formData.category}%0a` +
  //                `*Message:* ${formData.message}`;

  //   const whatsappUrl = `https://wa.me/${businessNumber}?text=${text}`;
  //   window.open(whatsappUrl, '_blank');
  //   setFormData({ name: '', phone: '', category: 'Choose a category', message: '' });
  //   alert("Opening WhatsApp to send your enquiry...");
  // };
  const handleFormSubmit = (e) => {
  e.preventDefault();
  
  // Get the selected weight and price from the modal's state or the product object
  // Assuming you will pass the selected weight back or handle it via a shared state
  const selectedWeight = selectedProduct?.selectedWeight || "Not specified";
  const selectedPrice = selectedProduct?.selectedPrice || "";

  const businessNumber = "917708906866"; 
  const text = `*New Enquiry - SK Masala*%0a%0a` +
               `*Product:* ${selectedProduct?.name || 'General Enquiry'}%0a` +
               `*Weight:* ${selectedWeight}%0a` +
               (selectedPrice ? `*Price:* ₹${selectedPrice}%0a` : "") +
               `*Name:* ${formData.name}%0a` +
               `*Phone:* ${formData.phone}%0a` +
               `*Message:* ${formData.message}`;

  const whatsappUrl = `https://wa.me/${businessNumber}?text=${text}`;
  window.open(whatsappUrl, '_blank');
  setFormData({ name: '', phone: '', category: 'Choose a category', message: '' });
};

  const filteredProducts = activeCategory === "All"
    ? products
    : products.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen w-full bg-[#66CDAA] text-stone-900 scroll-smooth overflow-x-hidden m-0 p-0 flex flex-col">
      
      {/* 1. NAVIGATION */}
      <nav className="fixed top-0 left-0 w-full z-[100] bg-white border-b border-stone-200/10 px-6 py-3 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img 
            src="/images/sklogo-removebg-preview.png"  
            alt="SK Masala Logo" 
            className="h-10 md:h-12 w-auto object-contain" 
          />
          <div className="flex flex-col border-l border-stone-200 pl-3">
            <span className="text-xl font-black tracking-tighter text-emerald-900 leading-none">SK MASALA</span>
            <span className="text-[9px] uppercase tracking-[0.2em] text-[#C5A059] font-bold mt-1">
              Premium Spices & Dry Fruits
            </span>
          </div>
        </div>

        <div className="hidden md:flex gap-10 text-sm font-bold uppercase tracking-widest text-stone-600">
          <a href="#" className="hover:text-emerald-600 transition-colors">Home</a>
          <a href="#about" className="hover:text-emerald-600 transition-colors">Our Story</a>
          <a href="#products" className="hover:text-emerald-600 transition-colors">Product</a>
          <a href="#contact" className="hover:text-emerald-600 transition-colors">Contact</a>
        </div>

        <a href="https://wa.me/917708906866" className="bg-emerald-900 text-white px-7 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider shadow-lg hover:bg-emerald-800 transition-all" target="_blank" rel="noopener noreferrer">
          Contact Us
        </a>
      </nav>

      {/* 2. HERO SECTION */}
      <header className="relative w-full h-screen flex items-center px-8 md:px-16 lg:px-24 bg-[#66CDAA] flex-shrink-0 overflow-hidden">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4 items-center h-full max-h-[80vh] mt-12">
          <div className="flex flex-col z-10 lg:pr-6 justify-center">
            <div className="flex flex-col mb-3">
             <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-emerald-950 tracking-tighter uppercase leading-[0.8]">
              SK MASALA
            </h1>
            </div>
            <h2 className="text-[#b38b00] text-2xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4">
              சுவையும் மணமும் <br /> நிறைந்த மசாலா வகைகள்!
            </h2>
            <h3 className="text-emerald-900/90 text-xl md:text-2xl font-serif italic font-light tracking-wide mb-6">
              Hotel Style Masala
            </h3>
            <div className="space-y-6">
              <p className="text-emerald-950 max-w-sm text-xs md:text-sm font-medium leading-relaxed">
                "Min. Usage. Max. Savings." <br />
                <span className="italic opacity-80">Experience the rich aroma of SK Masala's premium range.</span>
              </p>
              <a href="#products" className="inline-flex items-center gap-3 bg-emerald-900 text-white px-8 py-3 rounded-full font-bold hover:bg-emerald-800 transition-all uppercase text-[9px] tracking-widest shadow-xl group">
                Browse Products
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          </div>
          <div className="relative flex justify-center items-center h-full py-2 group">
            <div className="absolute top-8 right-4 md:right-12 z-30 animate-bounce duration-[2500ms]">
               <div className="backdrop-blur-2xl bg-white/30 border border-white/50 px-6 py-2.5 rounded-2xl shadow-xl">
                  <span className="text-emerald-950 font-black text-[11px] uppercase tracking-[0.25em] flex items-center gap-2 whitespace-nowrap">
                    <span className="w-2 h-2 bg-emerald-600 rounded-full animate-pulse"></span>
                    Premium Quality
                  </span>
               </div>
            </div>
            <div className="relative w-full max-h-[55vh] aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.2)] border border-white/20 transition-all duration-700 ease-out group-hover:scale-[1.02]">
              <img 
                src="/images/hero-bg.jpg" 
                alt="SK Masala Premium Selection" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#66CDAA]/90 via-transparent to-transparent"></div>
              <div className="absolute bottom-8 left-8 p-4 backdrop-blur-md bg-white/20 rounded-xl border border-white/30">
                <p className="text-emerald-950 text-[10px] font-black tracking-[0.3em] uppercase">
                  100% PURE & NATURAL BLENDS
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 3. ABOUT SECTION - SLIDESHOW & ATTACTIVE DESIGN */}
      <section id="about" className="py-24 bg-white px-6 relative z-20 overflow-hidden">
        {/* Decorative Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/leaf.png")` }}></div>
        
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Automatic Slideshow Container */}
          <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl border-8 border-[#f8f8f8]">
            {storyImages.map((img, index) => (
              <img 
                key={index}
                src={img} 
                alt={`Story Image ${index + 1}`} 
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${currentStoryImg === index ? 'opacity-100 scale-105' : 'opacity-0 scale-100'}`} 
              />
            ))}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {storyImages.map((_, i) => (
                <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${currentStoryImg === i ? 'w-8 bg-white' : 'w-2 bg-white/50'}`}></div>
              ))}
            </div>
          </div>

          {/* Animated Content Area */}
          <div className="space-y-6 relative transition-all duration-700">
            <div className="inline-block">
              <span className="text-emerald-700 font-bold uppercase tracking-[0.3em] text-[10px] bg-emerald-50 px-3 py-1 rounded-full">The SK Promise</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-black text-emerald-950 leading-tight">
              Hand-Picked Quality <br /> 
              <span className="text-[#C5A059]">From Our Land to Your Kitchen</span>
            </h3>
            <div className="w-20 h-1.5 bg-emerald-600 rounded-full"></div>
            <p className="text-stone-600 text-lg leading-relaxed font-medium">
              We bridge the gap between traditional grinding methods and modern hygiene. Our hotel-style masalas are designed for high potency, ensuring you use less while getting more flavor.
            </p>
            <div className="flex items-center gap-4 pt-4">
               <div className="h-12 w-12 rounded-full bg-emerald-900 flex items-center justify-center text-white font-bold">SK</div>
               <p className="text-stone-500 italic text-sm">Authentic Trichy blends since inception.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRODUCTS SECTION */}
      <section id="products" className="py-24 bg-[#faf9f6] px-6">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <span className="text-emerald-700 font-bold uppercase tracking-[0.4em] text-[10px]">Our Catalog</span>
            <h3 className="text-5xl font-black mt-4 text-emerald-950">Signature Products</h3>
            <div className="w-20 h-1 bg-emerald-600 mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="flex flex-wrap gap-2 justify-center mb-16 border-b border-stone-100 pb-8">
            {productCategories.map(category => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)} 
                className={`px-8 py-2.5 rounded-xl font-bold uppercase text-[9px] tracking-widest transition-all ${
                  activeCategory === category
                    ? "bg-[#C5A059] text-white shadow-lg scale-105" 
                    : "bg-white text-stone-500 hover:bg-emerald-50 border border-stone-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          {!loading && filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {filteredProducts.map(item => (
                <ProductCard 
                  key={item._id} 
                  product={item} 
                  onProductClick={() => openModal(item)} 
                />
              ))}
            </div>
          ) : (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-emerald-900"></div>
            </div>
          )}
        </div>
      </section>
      
      {/* 5. CONTACT SECTION */}
      <section id="contact" className="py-20 bg-white px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <span className="text-[#C5A059] font-bold uppercase tracking-widest text-[9px]">Get in Touch</span>
                <h3 className="text-5xl font-black text-emerald-950 tracking-tighter uppercase leading-none">Order or Visit Us</h3>
                <p className="text-stone-600">Call, WhatsApp, or visit our store in Trichy.</p>
              </div>
              
              <div className="space-y-4">
                <div className="bg-[#faf9f6] border border-stone-100 rounded-2xl p-5 flex items-start gap-4 shadow-sm">
                  <span className="text-2xl bg-white p-3 rounded-xl shadow-inner">📍</span>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">Store Address</span>
                    <p className="text-sm font-semibold text-emerald-950 mt-1 leading-snug">MS Traders, 138, Mullai Street, Sanjeevi Nagar, Trichy - 620002</p>
                  </div>
                </div>

                <div className="bg-[#faf9f6] border border-stone-100 rounded-2xl p-5 flex items-start gap-4 shadow-sm">
                  <span className="text-2xl bg-white p-3 rounded-xl shadow-inner">💬</span>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">Phone / Whatsapp</span>
                    <p className="text-sm font-semibold text-emerald-950 mt-1">77089 06866</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-[#faf9f6] border border-stone-100 rounded-2xl p-5 shadow-sm">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block mb-1">GST Number</span>
                    <p className="text-xs font-bold text-emerald-950">33CXGPS6190A1ZI</p>
                  </div>
                  <div className="bg-[#faf9f6] border border-stone-100 rounded-2xl p-5 shadow-sm">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block mb-1">FSSAI License</span>
                    <p className="text-xs font-bold text-emerald-950">22421591000206</p>
                  </div>
                </div>
              </div>

              <div className="w-full h-72 rounded-[2rem] overflow-hidden shadow-xl border-4 border-[#faf9f6]">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.765740117675!2d78.70983679999999!3d10.8292311!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baaf5005a8803f5%3A0xbb4afa80b000e2f5!2sSK%20MASALA!5e0!3m2!1sen!2sin!4v1779195490413!5m2!1sen!2sin"   width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white p-10 rounded-[2.5rem] border border-stone-100 shadow-xl">
                 <h4 className="text-3xl font-black text-emerald-950 mb-8 uppercase tracking-tighter">Send an Enquiry</h4>
                 <form className="space-y-6" onSubmit={handleFormSubmit}>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-stone-500 mb-2 block">Your Name</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="Enter your name" 
                        className="w-full bg-[#faf9f6] border border-stone-100 p-4 rounded-xl text-sm focus:ring-2 focus:ring-[#C5A059] outline-none transition-all" 
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-stone-500 mb-2 block">Phone Number</label>
                      <input 
                        type="tel" 
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        placeholder="Your mobile number" 
                        className="w-full bg-[#faf9f6] border border-stone-100 p-4 rounded-xl text-sm focus:ring-2 focus:ring-[#C5A059] outline-none transition-all" 
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-stone-500 mb-2 block">Product Category</label>
                      <select 
                        value={formData.category}
                        onChange={(e) => setFormData({...formData, category: e.target.value})}
                        className="w-full bg-[#faf9f6] border border-stone-100 p-4 rounded-xl text-sm text-stone-600 focus:ring-2 focus:ring-[#C5A059] outline-none transition-all"
                      >
                        <option value="Choose a category" disabled>Choose a category</option>
                        {productCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-stone-500 mb-2 block">Message</label>
                      <textarea 
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        placeholder="Your message or order details.." 
                        rows="4" 
                        className="w-full bg-[#faf9f6] border border-stone-100 p-4 rounded-xl text-sm focus:ring-2 focus:ring-[#C5A059] outline-none transition-all"
                      ></textarea>
                    </div>
                    <button type="submit" className="w-full bg-emerald-900 text-white py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-emerald-800 transition-all shadow-lg active:scale-95">
                      Send Enquiry
                    </button>
                 </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FOOTER */}
      <footer id="footer-contact" className="bg-[#041a13] text-stone-400 pt-12 pb-10 px-8 border-t border-white/5">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="space-y-6">
            <h2 className="text-white text-3xl font-black tracking-tighter">SK MASALA</h2>
            <p className="text-sm max-w-xs leading-relaxed">Specialists in Hotel Style Masalas, Premium Dry Fruits, and Traditional Flours.</p>
          </div>
          <div className="space-y-4">
            <h5 className="text-white font-bold uppercase tracking-widest text-[10px]">Registered Office</h5>
            <address className="not-italic text-sm text-emerald-100/60">
              138, Mullai Street, Sanjeevi Nagar,<br />
              Trichy - 620002
            </address>
          </div>
          <div className="space-y-4">
            <h5 className="text-white font-bold uppercase tracking-widest text-[10px]">Direct Contact</h5>
            <p className="text-xl font-bold text-white transition-colors cursor-pointer" onClick={() => window.location.href="tel:+918778943100"}>+91 77089 06866</p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-emerald-500"><img src='/images/emailicon.png' alt="Email" width="18" height="18" /></span>
                <p className="text-sm">kksuremech@gmail.com</p>
              </div>
              <div className="flex items-center gap-3 group">
                <a href="https://www.facebook.com/share/19gti4cKuX/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-emerald-400 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                  <p className="text-sm">SK Masala Official</p>
                </a>
              </div>
              <div className="flex items-center gap-3 group">
                <a href="https://www.instagram.com/masala_sk?igsh=M3Z2NTRqN2dpdHhi" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-emerald-400 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-pink-500">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                  <p className="text-sm">@sk_masala</p>
                </a>
              </div>
            </div>
          </div>
        </div>
      
      <div className="mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[10px] uppercase tracking-[0.3em] text-white opacity-80">
          © 2026 SK MASALA. ALL RIGHTS RESERVED.
        </p>
        <p className="text-[9px] uppercase tracking-[0.2em] text-stone-300">
          Designed & Developed by{" "}
          <a href="https://www.netkural.com" target="_blank" rel="noopener noreferrer" className="text-[#50C878] hover:text-white transition-all font-bold">
            Netkural Technology
          </a>
        </p>
      </div>
      </footer>

      <ProductModal isOpen={isModalOpen} onClose={closeModal} product={selectedProduct} />
    </div>
  );
}

export default App;