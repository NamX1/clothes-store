// src/pages/Home.tsx
import { Link } from 'react-router-dom';
import { products } from '../data';
import { ArrowRight } from 'lucide-react'; // Nambah icon panah dikit biar manis

export default function Home() {
  const featured = products.filter(p => p.isFeatured);

  // Data baru untuk Kategori biar ada gambarnya
  const categories = [
    { name: 'T-Shirt', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=1000' },
    { name: 'Hoodie', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=1000' },
    { name: 'Pants', image: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?auto=format&fit=crop&q=80&w=1000' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section (Tetap sama, cuma nambah responsiveness sedikit di text) */}
      <section className="relative h-[75vh] md:h-[85vh] flex items-center justify-center text-center px-6">
        <div className="absolute inset-0 overflow-hidden">
           <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover opacity-90" />
           <div className="absolute inset-0 bg-white/30 backdrop-blur-[2px]" />
        </div>
        <div className="relative z-10 max-w-3xl animate-in fade-in slide-in-from-bottom-8 duration-700">
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 tracking-tight drop-shadow-sm">
            Soft Tones.<br/>Sharp Looks.
          </h1>
          <p className="text-lg md:text-xl text-slate-700 mb-8 font-medium max-w-xl mx-auto">
            Minimalist essentials crafted for your everyday grid. Simple, sleek, and timeless.
          </p>
          <Link to="/catalog" className="inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-full font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200/50 active:scale-95">
            Lihat Koleksi <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Featured Section (Responsif: 2 kolom di HP, 3 di laptop) */}
      <section className="py-16 md:py-24 max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-end mb-8 md:mb-12">
           <h2 className="text-2xl md:text-3xl font-bold text-slate-800">Featured Drops</h2>
           <Link to="/catalog" className="text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1">View All <ArrowRight className="w-4 h-4"/></Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {featured.map(product => (
            <Link key={product.id} to={`/product/${product.id}`} className="group block">
              <div className="relative overflow-hidden rounded-xl bg-slate-200 aspect-[3/4] mb-4">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-700 ease-in-out" />
                {/* Badge Featured */}
                 <div className="absolute top-3 left-3 bg-white/90 backdrop-blur text-slate-900 text-xs font-bold px-3 py-1 rounded-full">
                  Hot
                </div>
              </div>
              <h3 className="font-semibold text-slate-900 text-base md:text-lg leading-tight mb-1">{product.name}</h3>
              <p className="text-slate-500 font-medium">Rp {product.price.toLocaleString()}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* --- CATEGORIES SECTION BARU --- */}
      <section className="py-16 md:py-24 bg-white border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-8 md:mb-12 text-center">Browse by Category</h2>
          
          {/* Responsif Grid: 1 kolom di HP (grid-cols-1), 3 kolom di laptop (md:grid-cols-3) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {categories.map((cat) => (
              <Link 
                to={`/catalog?category=${cat.name}`} 
                key={cat.name} 
                // Tinggi card responsif (h-48 di HP, h-64 di laptop)
                className="group relative h-48 md:h-64 rounded-2xl overflow-hidden flex items-center justify-center shadow-md hover:shadow-xl transition-all duration-500"
              >
                {/* Background Image */}
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700 ease-in-out" 
                />
                
                {/* Dark Overlay biar teks kebaca (makin gelap pas di-hover) */}
                <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/50 transition-colors duration-500" />
                
                {/* Text Content */}
                <div className="relative z-10 flex flex-col items-center">
                  <span className="text-2xl md:text-3xl font-bold text-white tracking-tight group-hover:-translate-y-1 transition duration-500">
                    {cat.name}
                  </span>
                  {/* Garis/indikator kecil di bawah teks pas hover */}
                  <span className="w-0 h-1 bg-indigo-400 mt-2 group-hover:w-12 transition-all duration-500 rounded-full"></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      {/* ------------------------------- */}
    </div>
  );
}