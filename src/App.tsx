import { Routes, Route } from 'react-router-dom';
import { Navbar, Footer, CartDrawer } from './components/Layout';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import OutfitGenerator from './pages/OutfitGenerator'; 

function App() {
  return (
    <div className="flex flex-col min-h-screen font-sans text-slate-900 antialiased selection:bg-indigo-100 selection:text-indigo-700">
      <Navbar />
      <CartDrawer />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          {/* 👇 2. Pastikan baris ini juga ADA */}
          <Route path="/outfit-generator" element={<OutfitGenerator />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;