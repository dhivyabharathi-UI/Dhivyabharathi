
import React, { useState } from 'react';
import { Product } from '../types';
import { Star, ShieldCheck, Heart, BarChart2 } from 'lucide-react';

interface BuyerHomeProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const BuyerHome: React.FC<BuyerHomeProps> = ({ products, onProductClick, onAddToCart }) => {
  const [selectedCat, setSelectedCat] = useState('All');

  const categories = [
    { name: 'All', icon: '✨' },
    { name: 'Lord Dolls', icon: '☸️' },
    { name: 'Ceramic Plates', icon: '🥣' },
    { name: 'Ceramic Tumblers', icon: '🥤' },
    { name: 'Ceramic Dolls', icon: '🎎' }
  ];

  const filteredProducts = products.filter(p => selectedCat === 'All' || p.category === selectedCat);

  return (
    <div className="px-4 py-8 space-y-8 max-w-7xl mx-auto animate-in fade-in duration-700 font-calibri">
      <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-hide">
        {categories.map((cat) => (
          <button 
            key={cat.name}
            onClick={() => setSelectedCat(cat.name)}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl whitespace-nowrap text-sm font-bold transition-all border ${
              cat.name === selectedCat 
              ? 'bg-amber-600 text-white border-amber-600 shadow-lg shadow-amber-600/30' 
              : 'bg-white text-slate-600 hover:border-amber-600 border-gray-100'
            }`}
          >
            {cat.icon} {cat.name}
          </button>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-4">
          <h3 className="text-2xl font-serif font-bold text-slate-900">
            {selectedCat === 'All' ? 'Divine Selection' : `${selectedCat}`}
          </h3>
          <p className="text-sm text-slate-400 font-medium font-calibri text-black">{filteredProducts.length} items available</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div 
              key={product.id} 
              className="group flex flex-col h-full bg-white p-4 rounded-3xl hover:shadow-2xl transition-all duration-300 border border-slate-50"
            >
              <div 
                className="relative h-48 sm:h-60 mb-4 bg-slate-50 rounded-2xl flex items-center justify-center overflow-hidden cursor-pointer"
                onClick={() => onProductClick(product)}
              >
                <img src={product.image} className="h-full w-full object-contain p-4 group-hover:scale-105 transition-transform" />
                {product.isVerified && (
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg border border-amber-500/20 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-amber-600" />
                    <span className="text-[9px] font-bold text-slate-900 uppercase">Assured</span>
                  </div>
                )}
              </div>

              <div className="flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                   <h4 className="font-bold text-slate-900 text-sm leading-tight cursor-pointer hover:text-amber-600" onClick={() => onProductClick(product)}>
                    {product.name}
                  </h4>
                  <div className="flex items-center gap-1 text-slate-700 text-xs font-bold">
                    {product.rating} <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                  </div>
                </div>
                <div className="mt-auto">
                  <span className="text-xl font-bold text-slate-900">₹{product.price.toLocaleString()}</span>
                  <button 
                    onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
                    className="w-full mt-4 bg-[#0f172a] text-white py-3 rounded-xl font-bold text-[11px] uppercase tracking-widest hover:bg-slate-800 transition-all font-calibri"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BuyerHome;
