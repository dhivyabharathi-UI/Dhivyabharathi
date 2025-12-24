
import React, { useState } from 'react';
import { Product } from '../types';
import { ShoppingCart, Heart, Share2, ShieldCheck, Zap, ChevronLeft, Star, MessageCircle, Info } from 'lucide-react';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product) => void;
  // Added brandName to fix Prop mismatch error
  brandName: string;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack, onAddToCart, brandName }) => {
  const [activeTab, setActiveTab] = useState<'info' | 'specs' | 'qa'>('info');

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-in fade-in duration-500">
      <button 
        onClick={onBack}
        className="flex items-center text-slate-500 font-bold text-sm mb-8 hover:text-slate-900 transition-colors"
      >
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to Collections
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Gallery Section */}
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
          <div className="aspect-[1/1] bg-white rounded-3xl border border-gray-100 overflow-hidden relative flex items-center justify-center p-6 group">
            <img src={product.image} className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500" alt={product.name} />
            <div className="absolute top-6 right-6 flex flex-col gap-3">
              <button className="p-3 bg-white/90 backdrop-blur rounded-full shadow-lg hover:text-red-500 transition-colors"><Heart className="w-5 h-5" /></button>
              <button className="p-3 bg-white/90 backdrop-blur rounded-full shadow-lg hover:text-amber-600 transition-colors"><Share2 className="w-5 h-5" /></button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => onAddToCart(product)}
              className="flex-1 bg-amber-600 text-white py-4 rounded-2xl font-bold hover:bg-amber-700 transition-all shadow-lg shadow-amber-600/20 flex items-center justify-center gap-2 text-sm"
            >
              <ShoppingCart className="w-5 h-5" /> Add to Cart
            </button>
            <button className="flex-1 bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 flex items-center justify-center gap-2 uppercase text-xs tracking-widest">
              <Zap className="w-5 h-5 fill-current" /> Buy Now
            </button>
          </div>
        </div>

        {/* Content Section */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">{product.category}</span>
              {product.isVerified && (
                <span className="flex items-center gap-1 text-slate-900 text-[10px] font-bold italic">
                  <ShieldCheck className="w-3 h-3 text-amber-600" /> {brandName} Assured
                </span>
              )}
            </div>
            <h1 className="text-3xl font-serif font-bold text-slate-900 mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="bg-slate-900 text-white px-3 py-1 rounded-lg flex items-center font-bold text-sm">
                  {product.rating} <Star className="w-3.5 h-3.5 ml-1 fill-current text-amber-500" />
                </div>
                <span className="text-sm font-bold text-slate-400 underline decoration-slate-200">{product.reviews.toLocaleString()} Reviews</span>
              </div>
              <div className="flex items-center gap-1 text-slate-600 font-bold text-sm">
                <MessageCircle className="w-4 h-4" /> 12 Questions
              </div>
            </div>
          </div>

          <div className="py-6 border-y border-gray-100">
            <span className="text-4xl font-bold text-slate-900">₹{product.price.toLocaleString()}</span>
            <p className="mt-2 text-xs font-bold text-slate-400 uppercase tracking-widest">Owner's Fixed Price</p>
          </div>

          {/* Interactive Tabs */}
          <div className="space-y-6">
            <div className="flex border-b border-gray-100">
              {['info', 'specs', 'qa'].map((tab) => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`px-8 py-4 text-sm font-bold transition-all border-b-2 capitalize ${
                    activeTab === tab ? 'border-amber-600 text-amber-600' : 'border-transparent text-slate-400 hover:text-slate-900'
                  }`}
                >
                  {tab === 'qa' ? 'Q&A' : tab}
                </button>
              ))}
            </div>

            <div className="min-h-[200px]">
              {activeTab === 'info' && (
                <div className="prose prose-slate text-slate-600 leading-loose">
                  <p>{product.description}</p>
                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="flex items-center gap-2 text-slate-900 font-bold bg-gray-50 p-4 rounded-xl border border-gray-100">
                      <div className="w-2 h-2 bg-amber-600 rounded-full" /> Artisan Glaze
                    </div>
                    <div className="flex items-center gap-2 text-slate-900 font-bold bg-gray-50 p-4 rounded-xl border border-gray-100">
                      <div className="w-2 h-2 bg-amber-600 rounded-full" /> Pure Clay
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'specs' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                      <span className="text-slate-400 capitalize font-medium text-sm">{key.replace(/([A-Z])/g, ' $1')}</span>
                      <span className="text-slate-900 font-bold text-sm">{typeof value === 'boolean' ? (value ? 'Yes' : 'No') : value}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'qa' && (
                <div className="space-y-4">
                  <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100 flex items-start gap-4">
                    <Info className="w-5 h-5 text-amber-600 mt-1" />
                    <div>
                      <h4 className="font-bold text-amber-900 mb-1">Store Policy:</h4>
                      <p className="text-amber-800/70 text-sm">As the creator, I set these rates to reflect the artisanal value and materials used. Each purchase directly supports my studio.</p>
                    </div>
                  </div>
                  <button className="w-full py-4 border-2 border-dashed border-gray-200 rounded-2xl text-slate-400 font-bold text-sm hover:border-slate-900 hover:text-slate-900 transition-all">
                    Inquire for Bulk
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
