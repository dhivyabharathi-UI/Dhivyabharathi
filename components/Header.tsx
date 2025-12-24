
import React, { useState } from 'react';
import { ShoppingCart, Heart, Search, User as UserIcon, LogOut, ChevronDown, Package } from 'lucide-react';
import { Role } from '../types';

interface HeaderProps {
  role: Role;
  setRole: (role: Role) => void;
  cartCount: number;
  isLoggedIn: boolean;
  userName?: string;
  onLoginClick: () => void;
  onNavigate: (view: string) => void;
  // Added brandName to fix Prop mismatch error
  brandName: string;
}

const Header: React.FC<HeaderProps> = ({ role, setRole, cartCount, isLoggedIn, userName, onLoginClick, onNavigate }) => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0f172a] text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-6">
          {/* Brand Identity */}
          <div 
            className="flex items-center gap-2 cursor-pointer group shrink-0"
            onClick={() => onNavigate('home')}
          >
            <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-lg shadow-amber-600/20">
              <span className="text-2xl font-serif font-bold">M</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight leading-none">MRK</span>
              <span className="text-[10px] text-amber-500 font-bold tracking-widest uppercase">Ceramic Products</span>
            </div>
          </div>

          {/* Advanced Search */}
          <div className="flex-1 max-w-xl hidden md:block">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search for divine idols, plates and more..."
                className="block w-full bg-white border-0 rounded-xl py-2 pl-10 pr-4 text-black placeholder-gray-400 focus:ring-4 focus:ring-amber-500/20 transition-all text-sm shadow-inner outline-none"
              />
            </div>
          </div>

          {/* Action Hub */}
          <div className="flex items-center space-x-2 sm:space-x-6">
            <div className="flex items-center space-x-3">
              <button className="p-2 hover:bg-white/10 rounded-full transition-colors relative">
                <Heart className="w-5 h-5" />
              </button>
              <button 
                className="flex items-center gap-2 p-2 hover:bg-white/10 rounded-lg transition-colors group"
                onClick={() => onNavigate('cart')}
              >
                <div className="relative">
                  <ShoppingCart className="w-5 h-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center border-2 border-[#0f172a]">
                      {cartCount}
                    </span>
                  )}
                </div>
              </button>
              
              {isLoggedIn ? (
                <div className="relative">
                  <button 
                    onClick={() => setShowMenu(!showMenu)}
                    className="flex items-center gap-2 bg-amber-600/10 text-amber-500 border border-amber-600/20 px-4 py-1.5 rounded-lg font-bold text-sm hover:bg-amber-600/20 transition-all"
                  >
                    <UserIcon className="w-4 h-4" />
                    <span className="max-w-[80px] truncate">{userName}</span>
                    <ChevronDown className="w-3 h-3" />
                  </button>
                  
                  {showMenu && (
                    <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-slate-100 py-2 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                      <button 
                        onClick={() => { onNavigate('profile'); setShowMenu(false); }}
                        className="w-full px-4 py-3 text-left text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-3"
                      >
                        <UserIcon className="w-4 h-4 text-amber-600" /> My Profile
                      </button>
                      <button 
                        onClick={() => { onNavigate('profile'); setShowMenu(false); }}
                        className="w-full px-4 py-3 text-left text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-3"
                      >
                        <Package className="w-4 h-4 text-blue-600" /> My Orders
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button 
                  onClick={onLoginClick}
                  className="hidden sm:flex items-center gap-2 bg-white text-slate-900 px-4 py-1.5 rounded-lg font-bold text-sm hover:bg-gray-100 transition-colors"
                >
                  <UserIcon className="w-4 h-4" />
                  Login
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
