
import React, { useState, useRef } from 'react';
import { 
  Package, 
  Plus, 
  Edit2, 
  Check, 
  X, 
  UploadCloud, 
  Trash2,
  ChevronRight,
  AlertCircle,
  Upload,
  Eye,
  EyeOff,
  ShoppingBag
} from 'lucide-react';
import { Product } from '../types';

interface SellerDashboardProps {
  products: Product[];
  onUpdatePrice: (id: string, newPrice: number) => void;
  onToggleVisibility: (id: string) => void;
  onAddProduct: (product: any) => void;
  onDeleteProduct?: (id: string) => void;
  onSwitchToBuyer: () => void; // New callback to jump to shop
  // Added brandName to fix Prop mismatch error
  brandName: string;
}

const SellerDashboard: React.FC<SellerDashboardProps> = ({ 
  products, 
  onUpdatePrice, 
  onToggleVisibility, 
  onAddProduct, 
  onDeleteProduct,
  onSwitchToBuyer,
  brandName
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempPrice, setTempPrice] = useState<string>('');
  const [showAddForm, setShowAddForm] = useState(false);

  const singleFileInputRef = useRef<HTMLInputElement>(null);

  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newCat, setNewCat] = useState<any>('Lord Dolls');
  const [newImage, setNewImage] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const handleFileSelection = (file: File, callback: (base64: string) => void) => {
    const reader = new FileReader();
    reader.onloadend = () => callback(reader.result as string);
    reader.readAsDataURL(file);
  };

  const startEditing = (p: Product) => {
    setEditingId(p.id);
    setTempPrice(p.price.toString());
  };

  const savePrice = (id: string) => {
    const val = parseInt(tempPrice);
    if (!isNaN(val) && val >= 0) {
      onUpdatePrice(id, val);
      setEditingId(null);
    }
  };

  const handleSingleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPrice || !newImage) {
      alert("Please provide product name, price, and image.");
      return;
    }
    onAddProduct({
      name: newName,
      price: parseInt(newPrice),
      category: newCat,
      image: newImage,
      description: newDesc,
      stock: 50,
      finish: 'Matte',
      isPublic: true, // Default to visible
      specs: { material: 'Ceramic' }
    });
    setNewName(''); setNewPrice(''); setNewImage(''); setNewDesc('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20 font-calibri">
      <div className="bg-white border border-slate-100 rounded-[2rem] p-8 md:p-10 flex flex-col md:flex-row justify-between items-center gap-6 shadow-sm">
        <div className="text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-600"></span>
            </span>
            Artisan Studio Verified
          </div>
          <h1 className="text-4xl font-serif font-bold text-slate-900 mb-2">Owner's Dashboard</h1>
          <p className="text-slate-500 font-medium font-calibri text-black">Manage your artisanal listings and public permissions.</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={onSwitchToBuyer}
            className="px-6 py-4 rounded-2xl font-bold bg-slate-900 text-white flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg"
          >
            <ShoppingBag className="w-5 h-5" />
            View Live Shop
          </button>
          <button 
            onClick={() => setShowAddForm(!showAddForm)}
            className={`px-6 py-4 rounded-2xl font-bold flex items-center transition-all shadow-xl ${
              showAddForm 
                ? 'bg-slate-100 text-slate-600' 
                : 'bg-amber-600 text-white hover:bg-amber-700 hover:-translate-y-1'
            }`}
          >
            {showAddForm ? <X className="w-5 h-5 mr-2" /> : <Plus className="w-5 h-5 mr-2" />}
            {showAddForm ? 'Cancel' : 'Add Masterpiece'}
          </button>
        </div>
      </div>

      {showAddForm && (
        <div className="bg-white rounded-[2.5rem] shadow-2xl border-4 border-amber-50 animate-in zoom-in-95 duration-500 overflow-hidden font-calibri">
          <div className="p-8 border-b border-slate-50 bg-slate-50/30">
            <h3 className="text-2xl font-serif font-bold text-slate-900">New Collection Entry</h3>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1 text-black font-calibri">Grant public permission by clicking Publish</p>
          </div>

          <div className="p-8 md:p-10">
            <form onSubmit={handleSingleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5 space-y-6">
                <input 
                  type="file"
                  ref={singleFileInputRef}
                  className="hidden"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileSelection(file, setNewImage);
                  }}
                />
                <div 
                  onClick={() => singleFileInputRef.current?.click()}
                  className={`aspect-square rounded-[2rem] border-4 border-dashed transition-all flex flex-col items-center justify-center p-8 text-center bg-slate-50 relative overflow-hidden cursor-pointer ${
                  newImage ? 'border-amber-600 bg-white' : 'border-slate-200 hover:border-amber-300'
                }`}>
                  {newImage ? (
                    <img src={newImage} className="absolute inset-0 w-full h-full object-contain p-4" alt="Preview" />
                  ) : (
                    <div className="space-y-4">
                      <Upload className="w-8 h-8 text-amber-600 mx-auto" />
                      <p className="text-slate-900 font-bold text-black font-calibri">Upload Picture</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest text-black font-calibri">Product Title</label>
                    <input 
                      required
                      value={newName}
                      onChange={e => setNewName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl p-4 text-black focus:ring-2 focus:ring-amber-500 outline-none font-calibri"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest text-black font-calibri">Category</label>
                    <select 
                      value={newCat}
                      onChange={e => setNewCat(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl p-4 text-black focus:ring-2 focus:ring-amber-500 outline-none appearance-none font-calibri"
                    >
                      <option value="Lord Dolls">Lord Dolls</option>
                      <option value="Ceramic Plates">Ceramic Plates</option>
                      <option value="Ceramic Tumblers">Ceramic Tumblers</option>
                      <option value="Ceramic Dolls">Ceramic Dolls</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest text-black font-calibri">Artisanal Price (₹)</label>
                  <input 
                    required
                    type="number"
                    value={newPrice}
                    onChange={e => setNewPrice(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl p-4 text-3xl font-bold text-black focus:ring-2 focus:ring-amber-500 outline-none font-calibri"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full bg-[#0f172a] text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-xl text-black font-calibri"
                >
                  Publish & Make Visible to Public
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden font-calibri">
        <div className="p-10 border-b border-slate-50 flex justify-between items-center bg-slate-50/20">
          <h3 className="text-2xl font-serif font-bold text-slate-900">Your Gallery Inventory</h3>
          <div className="px-6 py-2 bg-white rounded-full border border-slate-100 text-xs font-bold text-slate-600 shadow-sm flex items-center gap-2">
            <Package className="w-3 h-3 text-amber-600" />
            {products.length} Items
          </div>
        </div>
        
        {products.length === 0 ? (
          <div className="py-32 flex flex-col items-center justify-center text-center px-6">
            <Package className="w-10 h-10 text-slate-200 mb-6" />
            <h4 className="text-xl font-serif font-bold text-slate-900 mb-2 font-calibri">No items listed.</h4>
            <p className="text-slate-400 text-sm font-calibri text-black">Upload a product to start selling.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 text-slate-400 text-[10px] uppercase tracking-widest font-bold font-calibri text-black">
                  <th className="px-10 py-6">Masterpiece</th>
                  <th className="px-10 py-6">Price Control</th>
                  <th className="px-10 py-6">Public Visibility</th>
                  <th className="px-10 py-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-10 py-8">
                      <div className="flex items-center">
                        <div className="w-16 h-16 rounded-xl bg-white border border-slate-100 overflow-hidden flex items-center justify-center p-2">
                          <img src={p.image} className="max-h-full max-w-full object-contain" alt={p.name} />
                        </div>
                        <div className="ml-6">
                          <span className="font-bold text-slate-900 block text-lg font-serif">{p.name}</span>
                          <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest">{p.category}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-8">
                      {editingId === p.id ? (
                        <div className="flex items-center gap-2">
                          <input 
                            type="number"
                            value={tempPrice}
                            onChange={(e) => setTempPrice(e.target.value)}
                            className="w-24 border border-amber-300 rounded-lg p-2 font-bold text-black font-calibri"
                            autoFocus
                          />
                          <button onClick={() => savePrice(p.id)} className="p-2 bg-green-500 text-white rounded-lg"><Check className="w-4 h-4" /></button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-4">
                          <span className="font-bold text-slate-900 text-xl font-serif">₹{p.price.toLocaleString()}</span>
                          <button onClick={() => startEditing(p)} className="p-2 text-slate-300 hover:text-amber-600"><Edit2 className="w-4 h-4" /></button>
                        </div>
                      )}
                    </td>
                    <td className="px-10 py-8">
                      <button 
                        onClick={() => onToggleVisibility(p.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                          p.isPublic ? 'bg-green-50 text-green-600 border border-green-200' : 'bg-slate-50 text-slate-400 border border-slate-200'
                        }`}
                      >
                        {p.isPublic ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        {p.isPublic ? 'Visible to Public' : 'Hidden'}
                      </button>
                    </td>
                    <td className="px-10 py-8 text-right">
                      <button 
                        onClick={() => onDeleteProduct?.(p.id)}
                        className="p-3 text-slate-200 hover:text-red-500 transition-all"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerDashboard;
