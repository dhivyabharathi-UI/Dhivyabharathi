
import React from 'react';
import { Award, ShieldCheck, MapPin, History, Users, Palette, Heart } from 'lucide-react';

const AboutUs: React.FC<{ officialContacts: any }> = ({ officialContacts }) => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 font-calibri animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center mb-20">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-700 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6">
          <Heart className="w-3 h-3 fill-current" /> Kai-vinai-thiran (Artisanal Excellence)
        </div>
        <h1 className="text-5xl font-serif font-bold text-slate-900 mb-6">The Heart of {officialContacts.brandName}</h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
          Celebrating the sacred art of ceramic craftsmanship with devotion and quality.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
        <div className="space-y-8">
          <div className="flex gap-6">
            <div className="p-4 bg-amber-50 rounded-2xl h-fit">
              <History className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Our Mission</h3>
              <p className="text-slate-500 leading-relaxed">
                To bring traditional Indian ceramic art into modern lifestyle, supporting local artisans and maintaining the highest standards of 'Kai-vinai-thiran'.
              </p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="p-4 bg-blue-50 rounded-2xl h-fit">
              <ShieldCheck className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Krishna Assured</h3>
              <p className="text-slate-500 leading-relaxed">
                Every product is carefully inspected and verified for quality. We ensure lead-free glazes and durable clay structures in all our divine idols and utility items.
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Award className="w-32 h-32" />
          </div>
          <h3 className="text-2xl font-serif font-bold text-slate-900 mb-4">Meet the Maker</h3>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-amber-600/20">
              {officialContacts.owner.name[0]}
            </div>
            <div>
              <p className="font-bold text-slate-900">{officialContacts.owner.name}</p>
              <p className="text-xs text-amber-600 font-bold uppercase tracking-widest">{officialContacts.owner.title}</p>
            </div>
          </div>
          <p className="text-slate-500 italic leading-relaxed text-sm">
            "{officialContacts.owner.bio}"
          </p>
        </div>
      </div>

      <div className="bg-[#0f172a] text-white p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-600/10 to-transparent pointer-events-none"></div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
          <div className="lg:col-span-1">
            <h3 className="text-3xl font-serif font-bold mb-4">Business Info</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Legally compliant and transparent. We are committed to building trust through excellence and integrity.
            </p>
          </div>
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-[10px] font-bold text-amber-500 uppercase tracking-[0.2em] mb-2">Legal Entity</p>
              <p className="text-lg font-bold">{officialContacts.legalName}</p>
            </div>
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-[10px] font-bold text-amber-500 uppercase tracking-[0.2em] mb-2">Corporate Address</p>
              <p className="text-sm text-slate-300 flex items-start gap-2 leading-relaxed">
                <MapPin className="w-4 h-4 shrink-0 mt-1 text-amber-600" /> {officialContacts.address}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
