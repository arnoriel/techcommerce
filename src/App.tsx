import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AIChat } from "./components/AIChat";
import { ShoppingBag, Sparkles, Zap, Search } from "lucide-react";

// Database Produk yang lebih banyak
const ALL_PRODUCTS = [
  { id: 1, name: "Pro Studio Headphone", price: 3500000, category: "Audio", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800", tag: "Best Seller", desc: "Studio grade sound quality." },
  { id: 2, name: "Mechanical G-Pro", price: 1200000, category: "Peripheral", img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800", tag: "New", desc: "RGB Backlit tactile switches." },
  { id: 3, name: "Ultra-Wide Monitor", price: 7800000, category: "Display", img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800", tag: "Tech", desc: "144Hz 4K Curved Display." },
  { id: 4, name: "Minimalist Desk Pad", price: 4500000, category: "Accessory", img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800", tag: "Office", desc: "Premium felt material." },
  { id: 5, name: "MacBook Pro M3", price: 24000000, category: "Laptop", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800", tag: "Premium", desc: "Apple M3 Chip Performance." },
  { id: 6, name: "Ergonomic Chair Pro", price: 4200000, category: "Furniture", img: "https://i.redd.it/new-chair-alert-branch-ergonomic-chair-pro-v0-dd196oddxsod1.jpg?width=1280&format=pjpg&auto=webp&s=72e15b55cd5f686a26110414bc77277e464d6c00", tag: "Healthy", desc: "All-day comfort seating." },
  { id: 7, name: "Wireless Mouse G5", price: 850000, category: "Peripheral", img: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800", tag: "Gaming", desc: "Zero-latency wireless tech." },
  { id: 8, name: "Smart Watch S9", price: 5500000, category: "Wearable", img: "https://images.unsplash.com/photo-1544117519-31a4b719223d?w=800", tag: "Health", desc: "SpO2 and Heart tracking." },
];

export default function App() {
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isAiFiltering, setIsAiFiltering] = useState(false);

  // Logic Filtering
  const filteredProducts = useMemo(() => {
    return ALL_PRODUCTS.filter(p => {
      const matchCategory = filter === "All" || p.category === filter;
      const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [filter, searchQuery]);

  const toggleAiRecommendation = () => {
    setIsAiFiltering(true);
    // Simulasi AI sedang menganalisa preferensi
    setTimeout(() => {
      setFilter("Audio"); // Contoh: AI mendeteksi user suka audio
      setIsAiFiltering(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-indigo-500/30 font-sans">
      {/* Navbar Modern */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-[#020617]/80 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Zap size={24} fill="white" />
          </div>
          <h1 className="text-xl font-black tracking-tighter uppercase italic">Tech<span className="text-indigo-500">.AI</span></h1>
        </div>
        
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <button onClick={() => setFilter("All")} className={`hover:text-indigo-400 transition-colors ${filter === "All" ? 'text-indigo-400' : 'text-slate-400'}`}>Catalog</button>
          <button 
            onClick={toggleAiRecommendation}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all border ${isAiFiltering ? 'bg-indigo-600 border-indigo-500 animate-pulse' : 'bg-white/5 border-white/10 hover:border-indigo-500/50'}`}
          >
            <Sparkles size={16} className={isAiFiltering ? "animate-spin" : ""} />
            {isAiFiltering ? "AI Analyzing..." : "AI Picks"}
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center bg-white/5 border border-white/10 rounded-full px-4 py-1.5">
            <Search size={16} className="text-slate-500 mr-2" />
            <input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent outline-none text-xs w-32" 
              placeholder="Search gadgets..." 
            />
          </div>
          <button className="relative p-2 hover:bg-white/5 rounded-full transition-colors">
            <ShoppingBag size={22} />
            <span className="absolute top-0 right-0 w-4 h-4 bg-indigo-600 text-[10px] rounded-full flex items-center justify-center font-bold">0</span>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-48 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-indigo-600/20 blur-[150px] rounded-full -z-10" />
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-center gap-4 mb-8">
            {["Laptop", "Audio", "Display", "Peripheral"].map((cat) => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-all ${filter === cat ? 'bg-indigo-600 border-indigo-500' : 'border-white/10 hover:border-white/30'}`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-none"
          >
            FUTURE <br/><span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent italic">HARDWARE.</span>
          </motion.h2>
        </div>
      </header>

      {/* Product Grid */}
      <main className="max-w-7xl mx-auto px-6 pb-32">
        <AnimatePresence mode="popLayout">
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {filteredProducts.map((p) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={p.id}
                className="group relative bg-slate-900/40 border border-white/5 rounded-[2.5rem] p-5 hover:bg-slate-900/60 transition-all duration-500"
              >
                <div className="relative overflow-hidden rounded-[2rem] bg-slate-800 aspect-[4/5] mb-6 shadow-2xl">
                  <img src={p.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                    <p className="text-xs text-indigo-300 font-medium mb-1">{p.category}</p>
                    <p className="text-sm text-slate-300 line-clamp-2">{p.desc}</p>
                  </div>
                </div>
                
                <div className="px-2">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold group-hover:text-indigo-400 transition-colors tracking-tight">{p.name}</h3>
                    <span className="text-[10px] font-black bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded-full border border-indigo-500/20">{p.tag}</span>
                  </div>
                  <p className="text-slate-400 text-sm mb-6 font-semibold italic">Rp {p.price.toLocaleString('id-ID')}</p>
                  <button className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-500 hover:shadow-[0_0_20px_rgba(79,70,229,0.4)] transition-all active:scale-95">
                    Buy Now
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-500 text-xl font-medium italic">Oops! AI tidak menemukan produk yang cocok...</p>
            <button onClick={() => setFilter("All")} className="mt-4 text-indigo-500 font-bold underline">Reset Catalog</button>
          </div>
        )}
      </main>

      <AIChat />
    </div>
  );
}