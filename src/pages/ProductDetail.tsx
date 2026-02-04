// src/pages/ProductDetail.tsx
import { useParams, useNavigate } from 'react-router-dom'; // <-- Tambah useNavigate
import { useState } from 'react';
import { ArrowLeft } from 'lucide-react'; // <-- Tambah icon ArrowLeft
import { products } from '../data';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate(); // <-- Hook untuk navigasi
  const product = products.find(p => p.id === Number(id));
  const { addToCart } = useCart();
  const [size, setSize] = useState<string | null>(null);

  if (!product) return <div className="p-20 text-center">Product not found</div>;

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 md:py-20 min-h-[80vh]">
      {/* --- TOMBOL BACK BARU --- */}
      <button 
        onClick={() => navigate(-1)} 
        className="mb-8 flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition font-medium"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Browse
      </button>
      {/* ------------------------ */}

      {/* Layout Responsif: 1 kolom di HP, 2 kolom di Laptop (md:grid-cols-2) */}
      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        {/* Image Container */}
        <div className="bg-slate-100 rounded-2xl overflow-hidden aspect-[3/4] shadow-sm">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>

        {/* Info Container */}
        <div className="flex flex-col justify-center py-4 md:py-0">
          <span className="text-indigo-500 font-medium mb-2 text-sm md:text-base">{product.category}</span>
          {/* Ukuran font responsif (text-3xl di HP, text-4xl di laptop) */}
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 leading-tight">{product.name}</h1>
          <p className="text-2xl text-slate-700 mb-8 font-semibold">Rp {product.price.toLocaleString()}</p>
          
          <div className="mb-8">
            <p className="text-sm font-semibold text-slate-900 mb-3">Select Size</p>
            <div className="flex gap-3">
              {['S', 'M', 'L', 'XL'].map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  // Ukuran tombol responsif (h-10 w-10 di HP, h-12 w-12 di laptop)
                  className={`w-10 h-10 md:w-12 md:h-12 rounded-lg border flex items-center justify-center font-medium transition text-sm md:text-base
                    ${size === s 
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm shadow-indigo-100' 
                      : 'border-slate-200 text-slate-600 hover:border-slate-400 bg-white'}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => size ? addToCart(product, size) : alert("Please select a size")}
            className={`w-full py-4 rounded-xl font-bold text-lg transition shadow-xl active:scale-[0.98]
              ${size 
                ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-slate-200' 
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
          >
            Add to Cart
          </button>
          
          <p className="mt-6 text-slate-500 text-sm leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
            Premium material cotton combed 24s. Designed for comfort and longevity.
            Machine wash cold. Do not bleach.
          </p>
        </div>
      </div>
    </div>
  );
}