import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronDown, SlidersHorizontal, Check } from 'lucide-react';
import { products } from '../data';

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category') || 'All';
  
  // State buat custom dropdown sort
  const [sort, setSort] = useState('newest');
  const [isSortOpen, setIsSortOpen] = useState(false);

  const categories = ['All', 'T-Shirt', 'Hoodie', 'Pants'];

  const sortOptions = [
    { value: 'newest', label: 'Newest Arrivals' },
    { value: 'price_asc', label: 'Price: Low to High' },
    { value: 'price_desc', label: 'Price: High to Low' },
  ];

  const filteredProducts = useMemo(() => {
    let result = products;
    
    // Filter
    if (categoryFilter !== 'All') {
      result = result.filter(p => p.category === categoryFilter);
    }

    // Sort
    if (sort === 'price_asc') return [...result].sort((a, b) => a.price - b.price);
    if (sort === 'price_desc') return [...result].sort((a, b) => b.price - a.price);
    
    return result; // Default id order as "newest"
  }, [categoryFilter, sort]);

  // Label untuk tombol sort yang sedang aktif
  const currentSortLabel = sortOptions.find(s => s.value === sort)?.label;

  return (
    <div className="pt-8 pb-20 max-w-6xl mx-auto px-6 min-h-screen">
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Collection</h1>
        <p className="text-slate-500">Curated essentials for your daily rotation.</p>
      </div>

      {/* --- FILTER & SORT BAR (Modern UI) --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
        
        {/* 1. Category Pills (Horizontal Scroll) */}
        <div className="w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          <div className="flex gap-3">
            {categories.map((cat) => {
              const isActive = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSearchParams({ category: cat })}
                  className={`
                    whitespace-nowrap px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-300 border
                    ${isActive 
                      ? 'bg-slate-900 text-white border-slate-900 shadow-md shadow-slate-200 scale-105' 
                      : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-600 hover:shadow-sm'}
                  `}
                >
                  {cat === 'All' ? 'All Items' : cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Custom Sort Dropdown */}
        <div className="relative w-full md:w-auto z-20">
          <button 
            onClick={() => setIsSortOpen(!isSortOpen)}
            className="w-full md:w-64 flex items-center justify-between px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:border-indigo-300 hover:shadow-sm transition-all"
          >
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-slate-400" />
              <span>{currentSortLabel}</span>
            </div>
            <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${isSortOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Dropdown Menu Overlay */}
          {isSortOpen && (
            <>
              {/* Klik luar untuk tutup */}
              <div className="fixed inset-0 z-10" onClick={() => setIsSortOpen(false)} />
              
              {/* Menu Content */}
              <div className="absolute right-0 top-full mt-2 w-full md:w-64 bg-white rounded-xl shadow-xl shadow-slate-200 border border-slate-100 p-2 z-20 animate-in fade-in slide-in-from-top-2 duration-200">
                {sortOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      setSort(option.value);
                      setIsSortOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between transition-colors
                      ${sort === option.value 
                        ? 'bg-indigo-50 text-indigo-700' 
                        : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    {option.label}
                    {sort === option.value && <Check className="w-4 h-4" />}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
      {/* ------------------------------------- */}

      {/* Grid Produk */}
      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-slate-400 text-lg">No products found in this category.</p>
          <button onClick={() => setSearchParams({ category: 'All' })} className="mt-4 text-indigo-600 font-medium hover:underline">
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
          {filteredProducts.map(product => (
            <Link key={product.id} to={`/product/${product.id}`} className="group block">
              <div className="relative overflow-hidden rounded-2xl bg-slate-100 aspect-[3/4] mb-4">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500 ease-out" 
                />
                {!product.isFeatured && (
                   <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-end">
                      <div className="bg-white/90 backdrop-blur p-2 rounded-full shadow-lg">
                        <span className="text-xs font-bold px-2 text-slate-900">View</span>
                      </div>
                   </div>
                )}
              </div>
              <h3 className="font-semibold text-slate-900 text-base leading-tight mb-1 group-hover:text-indigo-600 transition-colors">
                {product.name}
              </h3>
              <p className="text-slate-500 text-sm font-medium">Rp {product.price.toLocaleString()}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}