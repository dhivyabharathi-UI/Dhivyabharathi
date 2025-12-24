
import React, { useState } from 'react';
import { X, Mail, Phone, Lock, ArrowRight, Loader2, Sparkles } from 'lucide-react';

interface AuthModalProps {
  onClose: () => void;
  onLogin: (name: string, email: string) => void;
  // Added brandName to fix Prop mismatch error
  brandName: string;
}

const AuthModal: React.FC<AuthModalProps> = ({ onClose, onLogin, brandName }) => {
  const [step, setStep] = useState<'ID' | 'OTP'>('ID');
  const [loading, setLoading] = useState(false);
  const [id, setId] = useState('');
  const [otp, setOtp] = useState('');

  const handleIdSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('OTP');
    }, 1500);
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin(id.split('@')[0] || "Artisan Guest", id);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#0f172a]/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 font-calibri">
        <div className="bg-amber-600 p-8 text-white text-center relative">
          <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
          <Sparkles className="w-10 h-10 mx-auto mb-4 opacity-50" />
          <h2 className="text-3xl font-serif font-bold">Divine Access</h2>
          <p className="text-amber-100 text-sm mt-2">Join the {brandName} Artisanal Network</p>
        </div>

        <div className="p-10">
          {step === 'ID' ? (
            <form onSubmit={handleIdSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email or Mobile</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="w-4 h-4 text-slate-300" />
                  </div>
                  <input 
                    required
                    type="text"
                    placeholder="name@example.com"
                    value={id}
                    onChange={(e) => setId(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-black focus:ring-2 focus:ring-amber-500 outline-none transition-all"
                  />
                </div>
              </div>
              
              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-[#0f172a] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20 group"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                  <>Continue <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>
                )}
              </button>
              
              <p className="text-[10px] text-center text-slate-400">By continuing, you agree to our <span className="underline">Terms of Service</span> and <span className="underline">Privacy Policy</span>.</p>
            </form>
          ) : (
            <form onSubmit={handleOtpSubmit} className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div className="text-center mb-6">
                <p className="text-sm text-slate-500">We've sent a code to <span className="font-bold text-slate-900">{id}</span></p>
              </div>
              
              <div className="flex justify-center gap-3">
                {[1,2,3,4].map(i => (
                  <input 
                    key={i}
                    type="text"
                    maxLength={1}
                    className="w-14 h-16 text-center text-2xl font-bold bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-amber-500 outline-none text-black"
                    onChange={e => {
                      if(e.target.value) setOtp(prev => prev + e.target.value);
                    }}
                  />
                ))}
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-amber-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-amber-700 transition-all shadow-xl shadow-amber-600/20"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Verify Identity"}
              </button>
              
              <button type="button" onClick={() => setStep('ID')} className="w-full text-xs font-bold text-slate-400 hover:text-slate-600">
                Wrong email? Change details
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
