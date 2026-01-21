import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles, Bot, User, Loader2, Zap } from 'lucide-react';
import { getAIResponse } from '../services/aiService';

export const AIChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Halo! Saya asisten AI Tech.AI. Butuh rekomendasi gadget yang sesuai dengan kebutuhanmu?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll ke pesan terbaru
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = { role: 'user', text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    // Context dikirim ke AI agar dia tahu katalog kita
    const productContext = `
      Katalog Toko: 
      - MacBook Pro M3 (Kategori: Laptop)
      - Pro Studio Headphone (Kategori: Audio)
      - Mechanical G-Pro (Kategori: Peripheral)
      - Ultra-Wide Monitor (Kategori: Display)
      - Smart Watch S9 (Kategori: Wearable)
      Tugasmu: Berikan saran singkat dan sebutkan nama produknya.
    `;

    try {
      const aiRes = await getAIResponse(input, productContext);
      
      // Simulasi sedikit delay agar terasa lebih "manusiawi"
      setTimeout(() => {
        setMessages((prev) => [...prev, { role: 'bot', text: aiRes }]);
        setLoading(false);
      }, 500);
      
    } catch (err) {
      setMessages((prev) => [
        ...prev, 
        { role: 'bot', text: 'Waduh, koneksi saya terputus. Bisa diulang?' }
      ]);
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 40, scale: 0.8, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 40, scale: 0.8, filter: "blur(10px)" }}
            className="bg-slate-900/95 backdrop-blur-2xl border border-white/10 shadow-[0_20px_60px_-15px_rgba(79,70,229,0.4)] rounded-[2.5rem] w-[400px] h-[600px] mb-6 flex flex-col overflow-hidden"
          >
            {/* Header: Glassmorphism Effect */}
            <div className="p-6 bg-gradient-to-br from-indigo-600/20 to-transparent border-b border-white/5 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-11 h-11 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                    <Bot size={22} color="white" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-slate-900 rounded-full" />
                </div>
                <div>
                  <h4 className="font-black text-sm tracking-tight leading-none mb-1 uppercase italic text-white">TechAI Assistant</h4>
                  <span className="text-[10px] text-indigo-400 font-black uppercase tracking-widest flex items-center gap-1">
                    <Zap size={10} fill="currentColor" /> Neural Engine Active
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="p-2 hover:bg-white/10 rounded-full text-slate-400 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Chat Body */}
            <div 
              ref={scrollRef} 
              className="flex-1 p-6 overflow-y-auto space-y-6 scroll-smooth"
              style={{ scrollbarWidth: 'thin', scrollbarColor: '#312e81 transparent' }}
            >
              {messages.map((m, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: m.role === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={i} 
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} items-start gap-3`}
                >
                  {m.role === 'bot' && (
                    <div className="w-8 h-8 rounded-xl bg-slate-800 flex items-center justify-center flex-shrink-0 border border-white/10 text-indigo-400">
                      <Sparkles size={14} />
                    </div>
                  )}
                  <div className={`max-w-[80%] p-4 rounded-[1.5rem] text-sm leading-relaxed shadow-sm ${
                    m.role === 'user' 
                      ? 'bg-indigo-600 text-white rounded-tr-none font-medium' 
                      : 'bg-white/5 text-slate-200 border border-white/10 rounded-tl-none'
                  }`}>
                    {m.text}
                  </div>
                  {m.role === 'user' && (
                    <div className="w-8 h-8 rounded-xl bg-indigo-500/20 flex items-center justify-center flex-shrink-0 border border-indigo-500/20 text-indigo-400">
                      <User size={14} />
                    </div>
                  )}
                </motion.div>
              ))}
              
              {loading && (
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-slate-800 flex items-center justify-center border border-white/10">
                    <Loader2 size={14} className="animate-spin text-indigo-400" />
                  </div>
                  <div className="px-4 py-2 bg-white/5 rounded-full border border-white/5">
                    <span className="text-[10px] font-bold text-slate-500 uppercase animate-pulse">AI is typing...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-6 pt-2 bg-slate-900/50">
              <div className="relative flex items-center group">
                <div className="absolute inset-0 bg-indigo-500/20 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity" />
                <input 
                  value={input} 
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  className="relative w-full bg-slate-800/50 border border-white/10 rounded-[1.5rem] px-6 py-4 pr-14 text-sm outline-none focus:border-indigo-500/50 transition-all placeholder:text-slate-500 text-white" 
                  placeholder="Tanya sesuatu tentang produk..."
                />
                <button 
                  onClick={handleSend}
                  disabled={loading || !input.trim()}
                  className="absolute right-2 p-3 bg-indigo-600 rounded-xl text-white hover:bg-indigo-500 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-lg shadow-indigo-600/20"
                >
                  <Send size={18} />
                </button>
              </div>
              <p className="text-[9px] text-center text-slate-600 mt-4 uppercase tracking-[0.2em] font-bold">
                Powered by OpenRouter AI Engine
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Floating Toggle Button */}
      <motion.button 
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-20 h-20 bg-indigo-600 rounded-[2.2rem] shadow-[0_15px_50px_-10px_rgba(79,70,229,0.6)] text-white flex items-center justify-center relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        {isOpen ? <X size={32} /> : <MessageSquare size={32} />}
        
        {/* Badge Notif */}
        {!isOpen && (
          <span className="absolute top-4 right-4 w-3 h-3 bg-pink-500 rounded-full border-2 border-indigo-600 animate-bounce" />
        )}
      </motion.button>
    </div>
  );
};