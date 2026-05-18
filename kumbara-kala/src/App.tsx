import { useState, useEffect } from 'react';
import { auth, signInWithGoogle, logout, db } from './lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { collection, query, where, getDocs, addDoc, serverTimestamp, orderBy } from 'firebase/firestore';
import { PRODUCTS, Product, StoryCard, ArtisanDetails, CardStyle } from './constants';
import { generateStory } from './services/geminiService';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Palette, 
  History, 
  Sparkles, 
  Download, 
  Share2, 
  Plus, 
  ArrowLeft, 
  User as UserIcon,
  LogOut,
  Image as ImageIcon,
  CheckCircle2
} from 'lucide-react';

// --- Components ---

const Landing = ({ onEnter }: { onEnter: () => void }) => (
  <div className="min-h-screen bg-earth-white p-6 md:p-12">
    <div className="max-w-7xl mx-auto grid grid-cols-12 grid-rows-6 gap-4 min-h-[85vh]">
      {/* Title Block */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="col-span-12 md:col-span-8 row-span-3 bg-olive border-2 border-earth-black p-8 md:p-12 flex flex-col justify-between text-white"
      >
        <div>
          <p className="bento-label text-white/70">Heritage Initiative</p>
          <h1 className="text-6xl md:text-9xl font-black mt-4 leading-[0.85] tracking-tighter">
            KUMBARA<br/>KALA
          </h1>
        </div>
        <div className="flex items-end justify-between">
          <p className="text-2xl font-serif italic text-accent-cream">Digital Story Cards for Clay Products</p>
          <div className="hidden md:block bg-clay-red px-4 py-2 text-xs font-bold uppercase tracking-widest border-2 border-earth-black shadow-[4px_4px_0px_#000]">
            V.1.0
          </div>
        </div>
      </motion.div>

      {/* Hero Action */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="col-span-12 md:col-span-4 row-span-4 bg-white border-2 border-earth-black p-8 flex flex-col justify-between"
      >
        <div className="space-y-4">
          <h2 className="text-3xl font-black leading-none">ARTISAN<br/>WORKSHOP</h2>
          <p className="text-sm text-gray-600 font-medium leading-relaxed uppercase tracking-tight">Enter the digital furnace where heritage meets artificial intelligence to preserve the craft of the soil.</p>
        </div>
        <button 
          onClick={onEnter}
          className="w-full py-6 bg-earth-black text-white font-black text-xl hover:bg-clay-red transition-all shadow-[8px_8px_0px_#bc6c25] flex items-center justify-center gap-4 group"
        >
          ENTER <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform" />
        </button>
      </motion.div>

      {/* Feature 1 */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="col-span-6 md:col-span-4 row-span-3 bg-earth-orange border-2 border-earth-black p-6 text-white flex flex-col justify-between"
      >
        <Sparkles className="w-10 h-10" />
        <div>
          <h3 className="font-black text-xl mb-1">AI WISDOM</h3>
          <p className="text-[10px] uppercase font-bold tracking-widest opacity-80">Automated Narrative Generation</p>
        </div>
      </motion.div>

      {/* Feature 2 */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="col-span-6 md:col-span-4 row-span-3 bg-dusky-brown border-2 border-earth-black p-6 text-white flex flex-col justify-between"
      >
        <Share2 className="w-10 h-10" />
        <div>
          <h3 className="font-black text-xl mb-1">GLOBAL REACH</h3>
          <p className="text-[10px] uppercase font-bold tracking-widest opacity-80">Digital Heritage Preservation</p>
        </div>
      </motion.div>

      {/* Meta Block */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="hidden md:flex col-span-4 row-span-2 bg-accent-cream border-2 border-earth-black p-6 items-center justify-between"
      >
        <div className="font-mono text-xs font-bold space-y-1">
          <p>[ LAT: 15.3173° N ]</p>
          <p>[ LON: 75.7139° E ]</p>
          <p className="text-clay-red">HUBBALLI, INDIA</p>
        </div>
        <div className="w-12 h-12 border-2 border-earth-black rounded-full flex items-center justify-center animate-spin-slow">
          <div className="w-1 h-6 bg-earth-black" />
        </div>
      </motion.div>
    </div>
  </div>
);

const AuthBarrier = ({ onLogin }: { onLogin: () => void }) => {
  return (
    <div className="fixed inset-0 bg-earth-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-12 border-4 border-earth-black max-w-md w-full shadow-[12px_12px_0px_#ae2012] text-center"
      >
        <div className="w-20 h-20 border-2 border-earth-black flex items-center justify-center mx-auto mb-8 bg-accent-cream">
          <UserIcon className="w-10 h-10 text-earth-black" />
        </div>
        <h2 className="text-4xl font-black mb-4 tracking-tighter">MASTER ENTRY</h2>
        <p className="text-gray-600 mb-10 font-bold uppercase text-[10px] tracking-widest leading-relaxed">Identity verification required to access the digital kiln and preserve clay heritage.</p>
        <button 
          onClick={onLogin}
          className="w-full py-5 bg-white border-4 border-earth-black text-earth-black font-black text-lg hover:bg-earth-black hover:text-white transition-all flex items-center justify-center gap-4"
        >
          SIGN IN WITH GOOGLE
        </button>
      </motion.div>
    </div>
  );
};

const ProductCatalog = ({ onSelect }: { onSelect: (p: Product) => void }) => (
  <div className="p-6 md:p-12 max-w-7xl mx-auto">
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-20">
      <div className="md:col-span-8 flex flex-col justify-center">
        <h2 className="text-6xl md:text-8xl font-black text-earth-black leading-none mb-6">THE EARTH<br/>CATALOG</h2>
        <div className="h-2 w-32 bg-clay-red mb-4" />
        <p className="text-lg font-bold text-olive uppercase tracking-tight">Select a traditional vessel to generate its digital aura</p>
      </div>
      <div className="md:col-span-4 bg-accent-cream border-2 border-earth-black p-8 hidden md:block">
        <div className="flex justify-between items-center mb-6">
          <span className="bento-label">Workshop Log</span>
          <span className="font-mono text-xs">V-12.0</span>
        </div>
        <div className="space-y-4 font-mono text-[10px] font-bold">
          <p className="flex justify-between border-b border-earth-black/10 pb-1"><span>ACTIVE VESSELS</span> <span>08/08</span></p>
          <p className="flex justify-between border-b border-earth-black/10 pb-1"><span>KILN STATE</span> <span className="text-earth-orange">READY</span></p>
          <p className="flex justify-between border-b border-earth-black/10 pb-1"><span>AMBIENT TEMP</span> <span>31.2°C</span></p>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
      {PRODUCTS.map((product, idx) => {
        const isHorizontal = idx === 3 || idx >= 6;
        const isSmallSquare = idx === 4 || idx === 5;
        
        return (
          <motion.div 
            key={product.id}
            whileHover={{ y: -5, boxShadow: '0px 10px 0px #1a1a1a' }}
            onClick={() => onSelect(product)}
            className={`cursor-pointer border-2 border-earth-black group overflow-hidden bg-white ${
              idx === 0 ? 'md:col-span-7 md:row-span-2' : 
              idx === 1 ? 'md:col-span-5 md:row-span-1' :
              idx === 2 ? 'md:col-span-5 md:row-span-1' :
              isSmallSquare ? 'md:col-span-6 md:row-span-1' :
              'md:col-span-12 md:row-span-1 flex flex-col md:flex-row'
            }`}
          >
            <div className={`${!isHorizontal ? 'h-80' : 'md:h-64 md:w-1/2'} overflow-hidden relative border-b-2 ${isHorizontal ? 'md:border-b-0 md:border-r-2' : ''} border-earth-black`}>
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out" 
              />
              <div className="absolute top-4 left-4 bg-earth-black text-white px-3 py-1 text-[8px] font-bold uppercase tracking-[0.3em]">
                CAT-ID: {product.id}
              </div>
            </div>
            <div className={`p-8 flex flex-col justify-between ${isHorizontal ? 'md:w-1/2' : ''}`}>
              <div>
                <span className="bento-label text-earth-orange mb-2 block">{product.type}</span>
                <h3 className="text-4xl font-black text-earth-black mb-4 group-hover:text-clay-red transition-colors leading-none uppercase">{product.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {product.benefits.map(b => (
                    <span key={b} className="text-[10px] font-mono border border-earth-black/20 px-2 py-0.5 bg-earth-white">{b}</span>
                  ))}
                </div>
              </div>
              <div className={`mt-8 flex items-center justify-between transition-opacity ${isHorizontal ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                <span className="text-[10px] font-black uppercase tracking-widest bg-clay-red text-white py-1 px-3">Begin Process</span>
                <Plus className="w-6 h-6" />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  </div>
);

const StoryEditor = ({ 
  product, 
  user,
  onBack,
  onSave 
}: { 
  product: Product, 
  user: User,
  onBack: () => void,
  onSave: (card: StoryCard) => void
}) => {
  const [step, setStep] = useState(1);
  const [story, setStory] = useState('');
  const [loading, setLoading] = useState(false);
  const [artisan, setArtisan] = useState<ArtisanDetails>({
    name: '',
    village: '',
    phone: '',
    whatsapp: ''
  });
  const [style, setStyle] = useState<CardStyle>({
    fontFamily: 'font-serif',
    fontSize: 'text-xl',
    color: 'text-white',
    position: 'bottom'
  });

  const generateAIText = async () => {
    setLoading(true);
    const text = await generateStory(product.name, product.type);
    setStory(text);
    setLoading(false);
    setStep(2);
  };

  const handleCreate = async () => {
    const card: any = {
      userId: user.uid,
      productId: product.id,
      productName: product.name,
      imageUrl: product.imageUrl,
      storyText: story,
      artisanDetails: artisan,
      style,
      createdAt: serverTimestamp()
    };

    try {
      const docRef = await addDoc(collection(db, 'storyCards'), card);
      onSave({ ...card, id: docRef.id, createdAt: { toDate: () => new Date() } } as StoryCard);
    } catch (e) {
      console.error("Error adding document: ", e);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 md:p-12">
      <button onClick={onBack} className="mb-12 flex items-center gap-2 bento-label hover:text-clay-red transition-colors group">
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> Workshop Library
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Card Preview Display */}
        <div className="lg:col-span-5 sticky top-28">
           <div className="relative aspect-[4/5] overflow-hidden bg-earth-black border-[12px] border-white shadow-[0_30px_60px_rgba(0,0,0,0.4)] ring-4 ring-earth-black">
            <img src={product.imageUrl} className="absolute inset-0 w-full h-full object-cover opacity-80" />
            
            <div className={`absolute inset-0 bg-gradient-to-t ${style.position === 'bottom' ? 'from-black/90 via-black/40' : style.position === 'top' ? 'from-transparent via-black/40 to-black/90' : 'from-black/50 via-black/70 to-black/50'} to-transparent`} />
            
            <div className={`absolute inset-0 p-12 flex flex-col ${style.position === 'bottom' ? 'justify-end' : style.position === 'top' ? 'justify-start' : 'justify-center'} gap-6`}>
              <h2 className={`text-5xl font-black ${style.color} leading-[0.9] tracking-tighter italic font-serif uppercase text-center`}>{product.name}</h2>
              <p className={`${style.fontFamily} ${style.fontSize} ${style.color} leading-relaxed font-medium`}>
                {story || "CRAFTING YOUR HERITAGE STORY..."}
              </p>
              
              {artisan.name && (
                <div className="mt-6 pt-6 border-t border-white/30 flex justify-between items-end">
                  <div className="space-y-1">
                    <p className="text-white text-base font-black tracking-tight uppercase">{artisan.name}</p>
                    <p className="text-white/70 text-[10px] font-bold uppercase tracking-[0.2em]">{artisan.village}</p>
                  </div>
                  <Sparkles className="w-6 h-6 text-white/50" />
                </div>
              )}
            </div>
            
            <div className="absolute top-6 right-6 bg-earth-black/80 backdrop-blur-xl border border-white/20 text-white px-4 py-2 text-[9px] font-black tracking-[0.3em] uppercase">
              EARTH CERTIFIED
            </div>
          </div>
          <div className="mt-8 p-6 bg-accent-cream border-2 border-earth-black font-mono text-[10px] font-bold uppercase tracking-widest leading-relaxed">
            "Every vessel holds a thousand years of earth, fire, and human touch. Preserve the legacy."
          </div>
        </div>

        {/* Right: Studio Controls */}
        <div className="lg:col-span-7 space-y-8">
          <div className="bento-card bg-earth-black text-white">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-black italic tracking-tighter">STUDIO v.1.0</h2>
              <span className="font-mono text-xs opacity-60">PHASE: 0{step}</span>
            </div>
            <div className="flex gap-2">
              {[1, 2, 3].map(s => (
                <div key={s} className={`h-2 flex-1 transition-all duration-500 border border-white/20 ${step >= s ? 'bg-clay-red' : 'bg-white/5'}`} />
              ))}
            </div>
          </div>

          {step === 1 && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bento-card">
              <div className="w-16 h-16 bg-clay-red text-white flex items-center justify-center mb-6 shadow-[4px_4px_0px_#000]">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-4xl font-black mb-4 tracking-tighter uppercase">Generate Narrative</h3>
              <p className="text-sm text-gray-500 mb-8 font-bold uppercase tracking-tight leading-relaxed">Consulting ancestral patterns to weave heritage and health benefits for this {product.type}.</p>
              <button 
                onClick={generateAIText}
                disabled={loading}
                className="w-full py-6 bg-earth-black text-white font-black text-xl hover:bg-olive transition-all transform active:scale-95 disabled:opacity-50 flex items-center justify-center gap-4 shadow-[8px_8px_0px_#ae2012]"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    CONSULTING ELDERS...
                  </>
                ) : 'MANIFEST STORY'}
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <div className="bento-card">
                <h3 className="text-3xl font-black mb-8 flex items-center gap-4 tracking-tighter uppercase">
                  <div className="w-10 h-10 bg-earth-orange flex items-center justify-center"><UserIcon className="text-white w-5 h-5" /></div>
                  ARTISAN SIGNATURE
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="bento-label ml-1">Master Artisan</label>
                    <input 
                      className="w-full p-4 border-2 border-earth-black bg-earth-white focus:bg-white focus:outline-none transition-all font-bold placeholder:opacity-30"
                      placeholder="Name"
                      value={artisan.name}
                      onChange={e => setArtisan({...artisan, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="bento-label ml-1">Ancestral Village</label>
                    <input 
                      className="w-full p-4 border-2 border-earth-black bg-earth-white focus:bg-white focus:outline-none transition-all font-bold placeholder:opacity-30"
                      placeholder="Location"
                      value={artisan.village}
                      onChange={e => setArtisan({...artisan, village: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="bento-label ml-1">Contact Dial</label>
                    <input 
                      className="w-full p-4 border-2 border-earth-black bg-earth-white focus:bg-white focus:outline-none transition-all font-bold placeholder:opacity-30"
                      placeholder="Phone"
                      value={artisan.phone}
                      onChange={e => setArtisan({...artisan, phone: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="bento-label ml-1">Digital Link</label>
                    <input 
                      className="w-full p-4 border-2 border-earth-black bg-earth-white focus:bg-white focus:outline-none transition-all font-bold placeholder:opacity-30"
                      placeholder="WhatsApp"
                      value={artisan.whatsapp}
                      onChange={e => setArtisan({...artisan, whatsapp: e.target.value})}
                    />
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setStep(3)}
                className="w-full py-6 bg-earth-black text-white font-black text-xl hover:bg-olive transition-all shadow-[8px_8px_0px_#bc6c25]"
              >
                SEALING THE STORY
              </button>
              <button onClick={() => setStep(1)} className="w-full text-[10px] font-black text-clay-red uppercase tracking-[0.2em] hover:underline">Re-generate narrative / Restart</button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <div className="bento-card space-y-10">
                <h3 className="text-3xl font-black tracking-tighter uppercase">Aesthetic Configuration</h3>
                
                <div className="space-y-4">
                  <label className="bento-label ml-1">Narrative Alignment</label>
                  <div className="flex gap-2">
                    {['top', 'middle', 'bottom'].map(pos => (
                      <button 
                        key={pos}
                        onClick={() => setStyle({...style, position: pos as any})}
                        className={`flex-1 py-4 border-2 border-earth-black text-xs font-black uppercase transition-all ${style.position === pos ? 'bg-earth-black text-white' : 'bg-white hover:bg-earth-white'}`}
                      >
                        {pos}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="bento-label ml-1">Typographic Heritage</label>
                  <div className="flex gap-2">
                    {[
                      { l: 'CORMORANT (SERIF)', f: 'font-serif' },
                      { l: 'INTER (SANS)', f: 'font-sans' }
                    ].map(f => (
                      <button 
                        key={f.f}
                        onClick={() => setStyle({...style, fontFamily: f.f})}
                        className={`flex-1 py-4 border-2 border-earth-black text-xs font-black uppercase transition-all ${style.fontFamily === f.f ? 'bg-earth-black text-white' : 'bg-white hover:bg-earth-white'}`}
                      >
                        {f.l}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button 
                onClick={handleCreate}
                className="w-full py-8 bg-clay-red text-white font-black text-2xl hover:bg-earth-black transition-all shadow-[12px_12px_0px_#000] flex items-center justify-center gap-4 group"
              >
                FINALIZE & PRESERVE <CheckCircle2 className="w-8 h-8 group-hover:scale-110 transition-transform" />
              </button>
              <button onClick={() => setStep(2)} className="w-full text-[10px] font-black text-olive uppercase tracking-[0.2em] hover:underline text-center">Back to Signature</button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

const GalleryPage = ({ cards, onBack }: { cards: StoryCard[], onBack: () => void }) => (
  <div className="p-6 md:p-12 max-w-7xl mx-auto min-h-screen">
    <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
      <div>
        <h2 className="text-6xl md:text-8xl font-black text-earth-black leading-none mb-6 italic font-serif uppercase">MASTER<br/>GALLERY</h2>
        <div className="h-2 w-32 bg-olive mb-4" />
        <p className="text-lg font-bold text-earth-black/40 uppercase tracking-tight">Viewing archived heritage digital artifacts</p>
      </div>
      <button 
        onClick={onBack} 
        className="px-10 py-6 bg-clay-red text-white font-black text-xl shadow-[8px_8px_0px_#000] hover:bg-earth-black transition-all flex items-center gap-4 group"
      >
        <Plus className="w-8 h-8 group-hover:rotate-90 transition-transform" /> NEW CARD
      </button>
    </div>

    {cards.length === 0 ? (
      <div className="text-center py-40 border-4 border-dashed border-earth-black/10 bg-accent-cream/30">
        <div className="w-24 h-24 border-2 border-earth-black/10 flex items-center justify-center mx-auto mb-8 bg-white">
          <History className="w-12 h-12 text-earth-black/10" />
        </div>
        <h3 className="text-2xl font-black text-earth-black/20 uppercase tracking-[0.2em]">The furnace is cold. Artifacts required.</h3>
      </div>
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {cards.map(card => (
          <motion.div 
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="group"
          >
            <div className="relative aspect-[4/5] border-2 border-earth-black bg-white overflow-hidden shadow-[8px_8px_0px_#bc6c25] group-hover:shadow-[12px_12px_0px_#ae2012] transition-all">
              <img src={card.imageUrl} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-earth-black via-earth-black/40 to-transparent p-10 flex flex-col justify-end gap-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-white font-serif italic text-lg leading-relaxed">{card.storyText}</p>
                {card.artisanDetails?.name && (
                  <div className="pt-6 border-t border-white/20">
                    <p className="text-white font-black text-xs uppercase tracking-[0.2em]">{card.artisanDetails.name}</p>
                    <p className="text-white/50 text-[8px] mt-1 font-bold uppercase tracking-[0.3em]">{card.artisanDetails.village}</p>
                  </div>
                )}
              </div>
              <div className="absolute top-6 left-6 bg-white border-2 border-earth-black text-earth-black px-3 py-1 text-[8px] font-black tracking-widest uppercase">
                ID: {card.id.slice(-6).toUpperCase()}
              </div>
            </div>
            <div className="mt-8 flex items-center justify-between px-2">
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-earth-black uppercase tracking-widest">
                  {new Date(card.createdAt?.toDate()).toLocaleDateString('en-IN', { month: 'short', year: 'numeric', day: 'numeric' })}
                </span>
                <span className="text-[8px] font-bold text-olive uppercase tracking-[0.2em] mt-1">Heritage Verified</span>
              </div>
              <div className="flex gap-2">
                <button className="w-10 h-10 border-2 border-earth-black flex items-center justify-center bg-white hover:bg-clay-red hover:text-white transition-all shadow-[4px_4px_0px_#000]">
                  <Download className="w-5 h-5" />
                </button>
                <button className="w-10 h-10 border-2 border-earth-black flex items-center justify-center bg-white hover:bg-earth-orange hover:text-white transition-all shadow-[4px_4px_0px_#000]">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    )}
  </div>
);

// --- Main App ---

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<'LANDING' | 'CATALOG' | 'EDITOR' | 'GALLERY'>('LANDING');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [galleryCards, setGalleryCards] = useState<StoryCard[]>([]);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setIsAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const fetchGallery = async (uid: string) => {
    try {
      const q = query(
        collection(db, 'storyCards'), 
        where('userId', '==', uid),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      const cards: StoryCard[] = [];
      querySnapshot.forEach((doc) => {
        cards.push({ id: doc.id, ...doc.data() } as StoryCard);
      });
      setGalleryCards(cards);
    } catch (e) {
      console.error("Fetch failed", e);
    }
  };

  useEffect(() => {
    if (user) fetchGallery(user.uid);
  }, [user]);

  const handleLogin = async () => {
    try {
      await signInWithGoogle();
    } catch (e) {
      console.error("Login failed", e);
    }
  };

  const handleSelectProduct = (p: Product) => {
    setSelectedProduct(p);
    setView('EDITOR');
  };

  const handleSaveCard = (card: StoryCard) => {
    setGalleryCards([card, ...galleryCards]);
    setView('GALLERY');
  };

  if (isAuthLoading) {
    return (
      <div className="min-h-screen bg-earth-white flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-olive/20 border-t-clay-red rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-earth-white selection:bg-clay-red/20 text-earth-black font-sans">
      {/* Navbar */}
      {view !== 'LANDING' && (
        <nav className="sticky top-0 z-40 bg-white border-b-2 border-earth-black px-6 md:px-12 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <h1 
              onClick={() => setView('CATALOG')} 
              className="text-2xl md:text-3xl font-black text-earth-black cursor-pointer flex items-center gap-4 tracking-tighter group"
            >
              <div className="w-8 h-8 bg-earth-black flex items-center justify-center group-hover:bg-clay-red transition-colors">
                <Plus className="w-5 h-5 text-white" />
              </div>
              <span className="italic font-serif uppercase">KUMBARA-KALA</span>
            </h1>
            
            <div className="flex items-center gap-6 md:gap-12">
              <button 
                onClick={() => setView('GALLERY')}
                className={`text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 transition-colors ${view === 'GALLERY' ? 'text-clay-red' : 'text-earth-black/40 hover:text-earth-black'}`}
              >
                <History className="w-5 h-5" /> <span className="hidden sm:inline">The Gallery</span>
              </button>
              
              {user ? (
                <div className="flex items-center gap-4">
                  <div className="hidden md:flex flex-col items-end">
                    <span className="text-[8px] font-black text-earth-black/40 uppercase tracking-widest leading-none">Master Craftsman</span>
                    <span className="text-xs font-black text-earth-black uppercase">{user.displayName?.split(' ')[0]}</span>
                  </div>
                  <div className="relative group/user">
                    <img src={user.photoURL || ''} className="w-10 h-10 border-2 border-earth-black grayscale hover:grayscale-0 transition-all cursor-pointer" />
                    <button 
                      onClick={logout} 
                      className="absolute -top-2 -right-2 w-6 h-6 bg-white border-2 border-earth-black flex items-center justify-center text-earth-black hover:bg-clay-red hover:text-white transition-all shadow-[2px_2px_0px_#000]"
                    >
                      <LogOut className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ) : (
                <button onClick={handleLogin} className="px-6 py-2 bg-earth-black text-white font-black text-[10px] uppercase tracking-widest shadow-[4px_4px_0px_#ae2012] hover:bg-clay-red transition-all">Sign In</button>
              )}
            </div>
          </div>
        </nav>
      )}

      {/* Main Content */}
      <main className="relative">
        <AnimatePresence mode="wait">
          {view === 'LANDING' && (
            <motion.div key="landing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Landing onEnter={() => setView('CATALOG')} />
            </motion.div>
          )}

          {view === 'CATALOG' && (
            <motion.div key="catalog" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ProductCatalog onSelect={handleSelectProduct} />
            </motion.div>
          )}

          {view === 'EDITOR' && selectedProduct && (
            <motion.div key="editor" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {user ? (
                <StoryEditor 
                  product={selectedProduct} 
                  user={user} 
                  onBack={() => setView('CATALOG')}
                  onSave={handleSaveCard}
                />
              ) : (
                <AuthBarrier onLogin={handleLogin} />
              )}
            </motion.div>
          )}

          {view === 'GALLERY' && (
            <motion.div key="gallery" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
               {user ? (
                <GalleryPage cards={galleryCards} onBack={() => setView('CATALOG')} />
              ) : (
                <AuthBarrier onLogin={handleLogin} />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Status Bar - Workshop Inspired */}
      {view !== 'LANDING' && (
        <footer className="h-14 bg-earth-black text-white flex items-center px-6 md:px-12 justify-between text-[9px] uppercase font-black tracking-[0.3em] mt-20">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2"><div className="w-2 h-2 bg-green-500 animate-pulse" /> SYSTEM: OPERATIONAL</span>
            <span className="hidden md:inline">REGION: ASIA-SOUTH-1</span>
          </div>
          <div className="flex items-center gap-8">
            <span className="hidden sm:inline">SHIFT: 08:00 — 16:00</span>
            <span className="text-clay-red">HERITAGE PRESERVED: {galleryCards.length.toString().padStart(3, '0')}</span>
          </div>
        </footer>
      )}
    </div>
  );
}
