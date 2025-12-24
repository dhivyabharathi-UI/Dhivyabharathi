
import React, { useState } from 'react';
import { 
  BarChart3, 
  Users, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  TrendingUp, 
  ArrowUpRight,
  Package,
  FileText,
  Inbox,
  Settings,
  Building2,
  Phone,
  Mail,
  MapPin,
  CreditCard,
  User as UserIcon,
  Save
} from 'lucide-react';
import { Product } from '../types';

interface AdminPanelProps {
  products: Product[];
  officialContacts: any;
  onUpdateContacts: (newContacts: any) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ products, officialContacts, onUpdateContacts }) => {
  const [activeTab, setActiveTab] = useState<'stats' | 'moderation' | 'settings'>('stats');
  const [formData, setFormData] = useState(officialContacts);

  const stats = [
    { label: 'Total Sales', value: '₹0', trend: '0%', icon: BarChart3 },
    { label: 'Active Sellers', value: '1', trend: 'Owner', icon: Users },
    { label: 'Pending Approvals', value: '0', trend: 'Neutral', icon: AlertTriangle },
    { label: 'Global Orders', value: '0', trend: '0', icon: Package },
  ];

  const handleSave = () => {
    onUpdateContacts(formData);
    alert("Business Identity Updated Successfully! All changes are now live across the app.");
  };

  return (
    <div className="p-8 space-y-10 font-calibri animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl font-serif font-bold text-slate-900">Ecosystem Control</h1>
          <p className="text-slate-500 font-medium mt-1">Manage global settings for {officialContacts.brandName}</p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200">
          <button 
            onClick={() => setActiveTab('stats')}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'stats' ? 'bg-[#0f172a] text-white shadow-lg' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('moderation')}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'moderation' ? 'bg-[#0f172a] text-white shadow-lg' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Moderation
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'settings' ? 'bg-[#0f172a] text-white shadow-lg' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Settings className="w-3 h-3 inline mr-2" /> Business Identity
          </button>
        </div>
      </div>

      {activeTab === 'stats' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col justify-between h-40">
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-amber-50 rounded-2xl">
                    <stat.icon className="w-6 h-6 text-amber-600" />
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${stat.trend.includes('+') ? 'bg-green-50 text-green-600' : 'bg-slate-50 text-slate-400'}`}>
                    {stat.trend}
                  </span>
                </div>
                <div>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
                  <h4 className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</h4>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden min-h-[400px] flex flex-col items-center justify-center p-12 text-center">
               <TrendingUp className="w-16 h-16 text-slate-100 mb-6" />
               <h3 className="text-xl font-bold text-slate-900 mb-2">Sales Analytics Waiting</h3>
               <p className="text-slate-400 max-w-sm">Detailed sales charts will appear here as soon as orders start flowing through the secure gateway.</p>
            </div>
            <div className="bg-[#0f172a] text-white rounded-[2.5rem] p-8 shadow-2xl">
               <h3 className="text-xl font-bold mb-6">System Health</h3>
               <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 text-sm">Gemini AI Engine</span>
                    <span className="text-green-400 text-xs font-bold uppercase">Online</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 text-sm">Payment Gateway</span>
                    <span className="text-amber-400 text-xs font-bold uppercase">Sandbox</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 text-sm">Shiprocket API</span>
                    <span className="text-slate-500 text-xs font-bold uppercase">Disconnected</span>
                  </div>
               </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'moderation' && (
        <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden">
          <div className="p-8 border-b border-slate-50 flex justify-between items-center">
            <h3 className="text-xl font-bold text-slate-900">Listings for Moderation</h3>
          </div>
          <div className="overflow-x-auto min-h-[300px] flex flex-col items-center justify-center p-12 text-center">
            <Inbox className="w-12 h-12 text-slate-100 mb-4" />
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">No pending requests</p>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="bg-white rounded-[3rem] border border-slate-100 overflow-hidden shadow-xl animate-in slide-in-from-bottom-4">
          <div className="bg-slate-50 p-10 border-b border-slate-100 flex justify-between items-center">
            <div>
              <h3 className="text-2xl font-serif font-bold text-slate-900">Business Identity Editor</h3>
              <p className="text-sm text-slate-500 mt-1">Updates here reflect instantly on the Live Site, Support Tab, and Checkout.</p>
            </div>
            <button 
              onClick={handleSave}
              className="px-8 py-4 bg-amber-600 text-white rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-amber-700 transition-all shadow-lg shadow-amber-600/30 flex items-center gap-2"
            >
              <Save className="w-4 h-4" /> Save All Details
            </button>
          </div>

          <div className="p-10 grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <section className="space-y-4">
                <h4 className="text-xs font-bold text-amber-600 uppercase tracking-[0.2em] flex items-center gap-2">
                  <Building2 className="w-4 h-4" /> Official Identity
                </h4>
                <div className="grid grid-cols-1 gap-4">
                  <input 
                    placeholder="Brand Name (e.g. Krishna Products)"
                    value={formData.brandName}
                    onChange={e => setFormData({...formData, brandName: e.target.value})}
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none text-sm font-bold focus:ring-1 focus:ring-amber-500"
                  />
                  <input 
                    placeholder="Legal Entity Name"
                    value={formData.legalName}
                    onChange={e => setFormData({...formData, legalName: e.target.value})}
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none text-sm focus:ring-1 focus:ring-amber-500"
                  />
                  <input 
                    placeholder="Office Hours"
                    value={formData.officeHours}
                    onChange={e => setFormData({...formData, officeHours: e.target.value})}
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none text-sm focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </section>

              <section className="space-y-4">
                <h4 className="text-xs font-bold text-amber-600 uppercase tracking-[0.2em] flex items-center gap-2">
                  <Phone className="w-4 h-4" /> Contact & Support
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <input placeholder="Phone Number" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none text-sm focus:ring-1 focus:ring-amber-500" />
                  <input placeholder="Toll-Free" value={formData.tollFree} onChange={e => setFormData({...formData, tollFree: e.target.value})} className="p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none text-sm focus:ring-1 focus:ring-amber-500" />
                  <input placeholder="WhatsApp (91...)" value={formData.whatsapp} onChange={e => setFormData({...formData, whatsapp: e.target.value})} className="p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none text-sm focus:ring-1 focus:ring-amber-500" />
                  <input placeholder="Support Email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none text-sm focus:ring-1 focus:ring-amber-500 col-span-2" />
                  <textarea placeholder="Physical Address" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none text-sm focus:ring-1 focus:ring-amber-500 col-span-2 h-24" />
                </div>
              </section>
            </div>

            <div className="space-y-8">
              <section className="space-y-4">
                <h4 className="text-xs font-bold text-amber-600 uppercase tracking-[0.2em] flex items-center gap-2">
                  <CreditCard className="w-4 h-4" /> Bank Account Details
                </h4>
                <div className="grid grid-cols-1 gap-4">
                  <input placeholder="Account Name" value={formData.bankDetails.accountName} onChange={e => setFormData({...formData, bankDetails: {...formData.bankDetails, accountName: e.target.value}})} className="p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none text-sm focus:ring-1 focus:ring-amber-500" />
                  <input placeholder="Bank Name" value={formData.bankDetails.bankName} onChange={e => setFormData({...formData, bankDetails: {...formData.bankDetails, bankName: e.target.value}})} className="p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none text-sm focus:ring-1 focus:ring-amber-500" />
                  <div className="grid grid-cols-2 gap-4">
                    <input placeholder="Account Number" value={formData.bankDetails.accountNumber} onChange={e => setFormData({...formData, bankDetails: {...formData.bankDetails, accountNumber: e.target.value}})} className="p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none text-sm focus:ring-1 focus:ring-amber-500" />
                    <input placeholder="IFSC Code" value={formData.bankDetails.ifsc} onChange={e => setFormData({...formData, bankDetails: {...formData.bankDetails, ifsc: e.target.value}})} className="p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none text-sm focus:ring-1 focus:ring-amber-500" />
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <h4 className="text-xs font-bold text-amber-600 uppercase tracking-[0.2em] flex items-center gap-2">
                  <UserIcon className="w-4 h-4" /> Owner Profile (Meet the Maker)
                </h4>
                <div className="grid grid-cols-1 gap-4">
                  <input placeholder="Owner Name" value={formData.owner.name} onChange={e => setFormData({...formData, owner: {...formData.owner, name: e.target.value}})} className="p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none text-sm focus:ring-1 focus:ring-amber-500" />
                  <input placeholder="Title (e.g. Master Artisan)" value={formData.owner.title} onChange={e => setFormData({...formData, owner: {...formData.owner, title: e.target.value}})} className="p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none text-sm focus:ring-1 focus:ring-amber-500" />
                  <textarea placeholder="Your Story / Bio" value={formData.owner.bio} onChange={e => setFormData({...formData, owner: {...formData.owner, bio: e.target.value}})} className="p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none text-sm focus:ring-1 focus:ring-amber-500 h-32" />
                </div>
              </section>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
