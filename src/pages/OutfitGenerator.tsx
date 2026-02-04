// src/pages/OutfitGenerator.tsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, RefreshCw, ArrowRight } from 'lucide-react'; 
import { products, type Product } from '../data';

// Interface buat nampung hasil outfit
interface Outfit {
  top: Product | null;
  bottom: Product | null;
}

export default function OutfitGenerator() {
  const [loading, setLoading] = useState(false);
  const [outfit, setOutfit] = useState<Outfit>({ top: null, bottom: null });
  const [hasGenerated, setHasGenerated] = useState(false);

  // --- Logic "AI" (Smart Randomizer) ---
  const generateOutfit = () => {
    setLoading(true);
    
    // 1. Pisahin data berdasarkan kategori
    const tops = products.filter(p => p.category === 'T-Shirt' || p.category === 'Hoodie');
    const bottoms = products.filter(p => p.category === 'Pants');

    // 2. Simulate "AI Thinking" dengan timeout
    setTimeout(() => {
      if (tops.length > 0 && bottoms.length > 0) {
        // 3. Pilih 1 acak dari masing-masing kategori
        const randomTop = tops[Math.floor(Math.random() * tops.length)];
        const randomBottom = bottoms[Math.floor(Math.random() * bottoms.length)];

        setOutfit({ top: randomTop, bottom: randomBottom });
        setHasGenerated(true);
      } else {
        alert("Not enough products data to generate an outfit.");
      }
      setLoading(false);
    }, 1500); // Delay 1.5 detik biar dramatis
  };
  // ------------------------------------

  const totalPrice = (outfit.top?.price || 0) + (outfit.bottom?.price || 0);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-4xl mx-auto text-center">
        
        {/* Header */}
        <div className="mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-full mb-4">
            <Sparkles className="w-6 h-6 text-indigo-600" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-3">AI Style Bot</h1>
          <p className="text-slate-600 text-lg max-w-xl mx-auto">
            Stuck on what to wear? Let our smart algorithm curate a look from our collection just for you.
          </p>
        </div>

        {/* Main Action Button */}
        {!hasGenerated && !loading && (
          <button
            onClick={generateOutfit}
            className="bg-slate-900 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-800 transition shadow-xl shadow-slate-200 active:scale-95 animate-in zoom-in duration-500 delay-300"
          >
            Generate My Outfit
          </button>
        )}

        {/* Loading State (Fake AI Thinking) */}
        {loading && (
          <div className="py-20 flex flex-col items-center justify-center space-y-4">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
              <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-indigo-600 animate-pulse" />
            </div>
            <p className="text-slate-500 font-medium animate-pulse">Analyzing style patterns...</p>
          </div>
        )}

        {/* Results Section */}
        {!loading && hasGenerated && outfit.top && outfit.bottom && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="grid md:grid-cols-2 gap-8 mb-10 max-w-2xl mx-auto">
              {/* Top Card */}
              <ProductResultCard product={outfit.top} label="The Top" />
              {/* Bottom Card */}
              <ProductResultCard product={outfit.bottom} label="The Bottom" />
            </div>

            {/* Total & Actions */}
            <div className="bg-white p-6 rounded-2xl shadow-md max-w-md mx-auto border border-slate-100">
              <p className="text-slate-500 mb-1 font-medium">Total Look Price</p>
              <p className="text-3xl font-bold text-slate-900 mb-6">Rp {totalPrice.toLocaleString()}</p>
              
              <div className="flex flex-col gap-3">
                <button
                  onClick={generateOutfit}
                  className="w-full flex items-center justify-center gap-2 bg-slate-100 text-slate-700 px-6 py-3 rounded-xl font-bold hover:bg-slate-200 transition"
                >
                 <RefreshCw className="w-5 h-5" /> Shuffle Again
                </button>
                <p className="text-xs text-slate-400 mt-2">Click on items above to select size and purchase.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Component kecil buat Card Hasil biar rapi
function ProductResultCard({ product, label }: { product: Product, label: string }) {
  return (
    <Link to={`/product/${product.id}`} className="group block bg-white p-4 rounded-2xl shadow-sm hover:shadow-md transition border border-slate-100 text-left">
      <p className="text-indigo-500 text-sm font-bold mb-2 uppercase tracking-wider">{label}</p>
      <div className="relative overflow-hidden rounded-xl bg-slate-100 aspect-[3/4] mb-4">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500 ease-out" 
        />
      </div>
      <h3 className="font-bold text-slate-900 text-lg leading-tight mb-1">
        {product.name}
      </h3>
      <p className="text-slate-500 font-medium">Rp {product.price.toLocaleString()}</p>
       <div className="mt-4 flex items-center text-indigo-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition">
          View Details <ArrowRight className="w-4 h-4 ml-1" />
       </div>
    </Link>
  );
}