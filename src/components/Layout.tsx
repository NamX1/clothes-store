// src/components/Layout.tsx
import { Link, Outlet } from 'react-router-dom';
import { ShoppingBag, X, Menu, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Navbar = () => {
  const { cart, setIsCartOpen } = useCart();
  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      {/* Tambahin 'relative' di parent div ini biar child absolute-nya ngacu ke sini */}
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between relative">
        
        {/* LOGO (Kiri) */}
        <Link to="/" className="text-2xl font-bold text-slate-800 tracking-tighter z-10">
          MODERN<span className="text-indigo-500">WEAR</span>.
        </Link>

        {/* MENU TENGAH (Absolute Center) */}
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-8 text-sm font-medium text-slate-600">
  <Link to="/" className="hover:text-indigo-500 transition">Home</Link>
  <Link to="/catalog" className="hover:text-indigo-500 transition">Shop</Link>
  
  {/* Tambahan Menu AI Style Bot */}
  <Link 
    to="/outfit-generator" 
    className="flex items-center gap-1 text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full hover:bg-indigo-100 transition"
  >
    <Sparkles className="w-4 h-4" /> {/* Pastikan import Sparkles dari lucide-react di atas */}
    <span>AI Style Bot</span>
  </Link>
</div>

        {/* CART (Kanan) */}
        <button 
          onClick={() => setIsCartOpen(true)} 
          className="relative p-2 hover:bg-slate-100 rounded-full transition z-10"
        >
          <ShoppingBag className="w-5 h-5 text-slate-700" />
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 w-4 h-4 bg-indigo-500 text-white text-[10px] flex items-center justify-center rounded-full">
              {cartCount}
            </span>
          )}
        </button>

      </div>
    </nav>
  );
};

export const Footer = () => (
  <footer className="bg-slate-900 text-slate-400 py-12 mt-auto">
    <div className="max-w-6xl mx-auto px-6 text-center">
      <p className="mb-4">© 2026 ModernWear. All rights reserved.</p>
      <div className="flex justify-center gap-4 text-sm">
        <span>Instagram</span>
        <span>Twitter</span>
      </div>
    </div>
  </footer>
);

export const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen, cart, removeFromCart, total } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
      
      {/* Drawer */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="text-lg font-bold text-slate-800">Your Cart ({cart.length})</h2>
          <button onClick={() => setIsCartOpen(false)}><X className="w-5 h-5 text-slate-500" /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <p className="text-center text-slate-400 mt-10">Cart is empty.</p>
          ) : (
            cart.map((item, idx) => (
              <div key={`${item.id}-${item.size}`} className="flex gap-4">
                <img src={item.image} alt={item.name} className="w-20 h-24 object-cover rounded-md bg-slate-100" />
                <div className="flex-1">
                  <h3 className="font-medium text-slate-800">{item.name}</h3>
                  <p className="text-sm text-slate-500">Size: {item.size}</p>
                  <p className="text-sm font-semibold text-indigo-600 mt-1">Rp {item.price.toLocaleString()}</p>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <button onClick={() => removeFromCart(item.id, item.size)} className="text-red-400 hover:text-red-600">
                    <X className="w-4 h-4" />
                  </button>
                  <span className="text-sm text-slate-500">x{item.qty}</span>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 border-t border-slate-100 bg-slate-50">
          <div className="flex justify-between mb-4 text-lg font-bold text-slate-800">
            <span>Total</span>
            <span>Rp {total.toLocaleString()}</span>
          </div>
          <button className="w-full bg-slate-900 text-white py-3 rounded-lg font-medium hover:bg-slate-800 transition shadow-lg shadow-slate-200">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};