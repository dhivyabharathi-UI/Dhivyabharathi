
import React, { useState } from 'react';
import { 
  User, 
  Package, 
  MapPin, 
  Heart, 
  LogOut, 
  ChevronRight, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  Truck, 
  CreditCard, 
  Phone, 
  Mail, 
  MessageCircle,
  ShieldAlert,
  Wallet,
  Plus,
  Headset,
  MoreVertical,
  Trash2,
  Edit3,
  ExternalLink,
  Building2,
  Lock,
  Award
} from 'lucide-react';
import { User as UserType, Address } from '../types';

interface ProfileProps {
  user: UserType;
  onLogout: () => void;
  // Added officialContacts to fix Prop mismatch error and missing import
  officialContacts: any;
}

const Profile: React.FC<ProfileProps> = ({ user, onLogout, officialContacts }) => {
  const [activeSubTab, setActiveSubTab] = useState<'orders' | 'payments' | 'support' | 'addresses'>('orders');

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-10 font-calibri animate-in fade-in duration-700 pb-32">
      <div className="flex flex-col md:flex-row items-center gap-8 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
        <div className="w-32 h-32 bg-amber-100 rounded-full flex items-center justify-center border-4 border-amber-50 relative">
          <span className="text-5xl font-serif font-bold text-amber-600">{user.name[0].toUpperCase()}</span>
          <div className="absolute -bottom-2 -right-2 bg-green-500 text-white p-2 rounded-full border-4 border-white">
            <ShieldCheck className="w-4 h-4" />
          </div>
        </div>
        <div className="flex-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
            <h1 className="text-4xl font-serif font-bold text-slate-900">{user.name}</h1>
            <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-tighter">Member</span>
          </div>
          <p className="text-slate-400 font-medium">{user.email}</p>
          <div className="flex flex-wrap gap-4 mt-6 justify-center md:justify-start">
            <button onClick={() => setActiveSubTab('orders')} className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 border transition-all ${activeSubTab === 'orders' ? 'bg-amber-600 text-white border-amber-600' : 'bg-slate-50 text-slate-600 border-slate-100'}`}><Package className="w-3 h-3" /> Orders</button>
            <button onClick={() => setActiveSubTab('addresses')} className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 border transition-all ${activeSubTab === 'addresses' ? 'bg-amber-600 text-white border-amber-600' : 'bg-slate-50 text-slate-600 border-slate-100'}`}><MapPin className="w-3 h-3" /> Addresses</button>
            <button onClick={() => setActiveSubTab('payments')} className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 border transition-all ${activeSubTab === 'payments' ? 'bg-amber-600 text-white border-amber-600' : 'bg-slate-50 text-slate-600 border-slate-100'}`}><Wallet className="w-3 h-3" /> Payments</button>
            <button onClick={() => setActiveSubTab('support')} className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 border transition-all ${activeSubTab === 'support' ? 'bg-amber-600 text-white border-amber-600' : 'bg-slate-50 text-slate-600 border-slate-100'}`}><Phone className="w-3 h-3" /> Support</button>
          </div>
        </div>
        <button onClick={onLogout} className="px-6 py-4 bg-red-50 text-red-600 rounded-2xl font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-red-100 transition-all"><LogOut className="w-4 h-4" /> Logout</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm p-6 space-y-4">
             <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2"><Award className="w-4 h-4 text-amber-600" /> Member Status</h3>
             <p className="text-xs text-slate-500 leading-relaxed italic">"Supporter of traditional ceramic artistry. Thank you for choosing {officialContacts.brandName}."</p>
          </div>

          <div className="bg-[#0f172a] text-white p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform"><ShieldCheck className="w-20 h-20" /></div>
             <h3 className="text-xl font-bold mb-4">Secure Network</h3>
             <p className="text-slate-400 text-sm leading-relaxed mb-6">Your data and payments are secured under {officialContacts.brandName} legal business framework.</p>
          </div>
        </div>

        <div className="lg:col-span-2">
          {activeSubTab === 'orders' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-slate-900">Order History</h2>
              {user.orders.length === 0 ? (
                <div className="py-20 text-center bg-white rounded-[3rem] border border-slate-100"><Package className="w-12 h-12 text-slate-200 mx-auto mb-4" /><p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">No orders yet</p></div>
              ) : (
                user.orders.map(order => (
                  <div key={order.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6 shadow-sm">
                    <div className="flex items-center gap-6">
                      <div className={`p-5 rounded-2xl ${order.status === 'DELIVERED' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
                        {order.status === 'DELIVERED' ? <CheckCircle2 className="w-6 h-6" /> : <Truck className="w-6 h-6" />}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Order #{order.id}</span>
                        <h4 className="text-xl font-bold text-slate-900">₹{order.total.toLocaleString()}</h4>
                      </div>
                    </div>
                    <button className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-slate-800">Track Parcel</button>
                  </div>
                ))
              )}
            </div>
          )}

          {activeSubTab === 'payments' && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-serif font-bold text-slate-900 mb-6">Store Bank Details</h2>
                <div className="bg-white p-8 rounded-[2.5rem] border-2 border-slate-100 shadow-sm relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-8 opacity-5"><Building2 className="w-24 h-24" /></div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 relative z-10">
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Account Holder</p>
                        <p className="font-bold text-slate-900">{officialContacts.bankDetails.accountName}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Bank Name</p>
                        <p className="font-bold text-slate-900">{officialContacts.bankDetails.bankName}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Account Number</p>
                        <p className="text-lg font-bold text-slate-900 tracking-wider font-mono">{officialContacts.bankDetails.accountNumber}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">IFSC Code</p>
                        <p className="text-lg font-bold text-amber-600 font-mono">{officialContacts.bankDetails.ifsc}</p>
                      </div>
                   </div>
                   <div className="mt-8 pt-8 border-t border-slate-50 flex items-center gap-3 text-xs text-slate-500 font-medium">
                      <Lock className="w-4 h-4 text-green-500" /> Use this for manual transfers. Verify via WhatsApp once done.
                   </div>
                </div>
              </div>
            </div>
          )}

          {activeSubTab === 'support' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-serif font-bold text-slate-900">Official Contact Hub</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <a href={`https://wa.me/${officialContacts.whatsapp}`} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col items-center text-center transition-all hover:border-green-100">
                   <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-green-600 mb-6"><MessageCircle className="w-8 h-8" /></div>
                   <h4 className="font-bold text-slate-900 mb-2">WhatsApp Help</h4>
                   <div className="py-2 px-6 bg-green-600 text-white rounded-full text-[10px] font-bold uppercase tracking-widest">Connect</div>
                </a>
                <a href={`mailto:${officialContacts.email}`} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col items-center text-center transition-all hover:border-blue-100">
                   <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-6"><Mail className="w-8 h-8" /></div>
                   <h4 className="font-bold text-slate-900 mb-2">Email Support</h4>
                   <div className="py-2 px-6 bg-blue-600 text-white rounded-full text-[10px] font-bold uppercase tracking-widest">Send Mail</div>
                </a>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
                 <div className="flex items-center gap-6">
                    <div className="p-4 bg-amber-50 rounded-2xl text-amber-600"><Headset className="w-8 h-8" /></div>
                    <div>
                       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Toll-Free Helpline</p>
                       <a href={`tel:${officialContacts.tollFree}`} className="text-2xl font-bold text-slate-900 hover:text-amber-600 transition-colors">{officialContacts.tollFree}</a>
                    </div>
                 </div>
                 <div className="pt-8 border-t border-slate-50">
                    <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2 underline decoration-amber-500/30">Official Address</h4>
                    <p className="text-sm text-slate-500 leading-relaxed font-medium">{officialContacts.address}</p>
                 </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
