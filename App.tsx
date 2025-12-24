
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import BuyerHome from './views/BuyerHome';
import ProductDetail from './views/ProductDetail';
import SellerDashboard from './views/SellerDashboard';
import AdminPanel from './views/AdminPanel';
import Profile from './views/Profile';
import AboutUs from './views/AboutUs';
import AuthModal from './components/AuthModal';
import ChatWidget from './components/ChatWidget';
import { Role, Product, CartItem, PaymentStatus, Address, PaymentMode, OnlineGateway, User, Order } from './types';
import { MOCK_PRODUCTS as INITIAL_PRODUCTS, DEFAULT_OFFICIAL_CONTACTS } from './constants.tsx';
import { 
  CheckCircle2, 
  ShoppingCart, 
  PackageOpen, 
  Trash2, 
  ShieldCheck, 
  CreditCard, 
  Smartphone, 
  Truck, 
  MapPin, 
  ChevronRight,
  Loader2,
  Lock,
  Wallet,
  ShieldEllipsis,
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  Headset,
  ExternalLink,
  ShieldAlert
} from 'lucide-react';

const Footer: React.FC<{ onNavigate: (v: string) => void, contacts: any }> = ({ onNavigate, contacts }) => (
  <footer className="bg-[#0f172a] text-white pt-20 pb-10 font-calibri border-t border-white/5">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center shadow-lg shadow-amber-600/20">
              <span className="text-2xl font-serif font-bold">{contacts.brandName[0]}</span>
            </div>
            <span className="text-2xl font-bold tracking-tight">{contacts.brandName}</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Elevating everyday living with divine artisanal ceramics. Handcrafted excellence delivered globally with love and devotion.
          </p>
          <div className="flex gap-4">
             <a href={contacts.social.facebook} target="_blank" className="p-2.5 bg-white/5 rounded-xl hover:bg-amber-600 transition-all hover:-translate-y-1"><Facebook className="w-4 h-4" /></a>
             <a href={contacts.social.instagram} target="_blank" className="p-2.5 bg-white/5 rounded-xl hover:bg-amber-600 transition-all hover:-translate-y-1"><Instagram className="w-4 h-4" /></a>
             <a href={contacts.social.twitter} target="_blank" className="p-2.5 bg-white/5 rounded-xl hover:bg-amber-600 transition-all hover:-translate-y-1"><Twitter className="w-4 h-4" /></a>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold text-amber-500 uppercase text-[10px] tracking-widest mb-8">Quick Links</h4>
          <ul className="space-y-4 text-sm text-slate-400">
            <li onClick={() => onNavigate('home')} className="hover:text-amber-500 cursor-pointer transition-colors flex items-center gap-2">Artisan Collections</li>
            <li onClick={() => onNavigate('about')} className="hover:text-amber-500 cursor-pointer transition-colors flex items-center gap-2">Our Story</li>
            <li onClick={() => onNavigate('about')} className="hover:text-amber-500 cursor-pointer transition-colors flex items-center gap-2">Corporate Information</li>
            <li className="hover:text-amber-500 cursor-pointer transition-colors flex items-center gap-2">Quality Assurance</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-amber-500 uppercase text-[10px] tracking-widest mb-8">Support & Contact</h4>
          <ul className="space-y-5 text-sm text-slate-400">
            <li className="flex flex-col gap-1">
              <a href={`tel:${contacts.tollFree}`} className="flex items-center gap-3 hover:text-amber-500 transition-colors">
                <Headset className="w-4 h-4 text-amber-600" /> 
                <span className="text-white font-bold">{contacts.tollFree}</span>
              </a>
              <span className="text-[9px] text-slate-500 ml-7 uppercase tracking-tighter">Toll Free Support</span>
            </li>
            <li className="flex flex-col gap-1">
              <a href={`tel:${contacts.phone}`} className="flex items-center gap-3 hover:text-amber-500 transition-colors">
                <Phone className="w-4 h-4 text-amber-600" /> 
                <span>{contacts.phone}</span>
              </a>
              <span className="text-[9px] text-slate-500 ml-7 uppercase tracking-tighter">Direct Hotline</span>
            </li>
            <li className="flex items-center gap-3">
              <a href={`mailto:${contacts.email}`} className="flex items-center gap-3 hover:text-amber-500 transition-colors">
                <Mail className="w-4 h-4 text-amber-600" /> 
                {contacts.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-amber-600 mt-1" /> 
              <span className="leading-tight">{contacts.address}</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-amber-500 uppercase text-[10px] tracking-widest mb-8">Secure Payments</h4>
          <div className="grid grid-cols-2 gap-3">
             <div className="px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-[9px] font-bold flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer">RAZORPAY</div>
             <div className="px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-[9px] font-bold flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer">STRIPE</div>
             <div className="px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-[9px] font-bold flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer">PAYTM</div>
             <div className="px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-[9px] font-bold flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer">PCI-DSS</div>
          </div>
          <div className="mt-6 flex items-center gap-2 text-[9px] font-bold text-slate-500 italic">
            <ShieldCheck className="w-3 h-3 text-green-500" /> Secure 256-bit Encrypted
          </div>
        </div>
      </div>
      <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
        <p>© 2024 {contacts.legalName}. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-8">
          <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
          <span className="hover:text-white cursor-pointer transition-colors">Terms</span>
          <span className="hover:text-white cursor-pointer transition-colors">Legal</span>
        </div>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  const [role, setRole] = useState<Role>('BUYER');
  const [currentView, setCurrentView] = useState('home');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [officialContacts, setOfficialContacts] = useState(() => {
    const saved = localStorage.getItem('krishna_products_identity');
    return saved ? JSON.parse(saved) : DEFAULT_OFFICIAL_CONTACTS;
  });
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [notification, setNotification] = useState<string | null>(null);
  
  // Auth State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  // Checkout State
  const [checkoutStep, setCheckoutStep] = useState<'CART' | 'ADDRESS' | 'PAYMENT'>('CART');
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>('IDLE');
  const [paymentMode, setPaymentMode] = useState<PaymentMode>('ONLINE');
  const [onlineGateway, setOnlineGateway] = useState<OnlineGateway>('RAZORPAY');
  const [address, setAddress] = useState<Address>({
    id: '', fullName: '', phone: '', pincode: '', city: '', state: '', addressLine: '', type: 'HOME'
  });

  useEffect(() => {
    localStorage.setItem('krishna_products_identity', JSON.stringify(officialContacts));
  }, [officialContacts]);

  const handleNavigate = (view: string) => {
    setCurrentView(view);
    setSelectedProduct(null);
    setCheckoutStep('CART');
    setPaymentStatus('IDLE');
    window.scrollTo(0, 0);
  };

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleLogin = (name: string, email: string) => {
    setIsLoggedIn(true);
    setUser({
      id: `USR-${Date.now()}`,
      name,
      email,
      phone: officialContacts.phone.replace('+91 ', ''),
      role: 'BUYER',
      wishlist: [],
      orders: [
        { id: 'ORD-8291', date: '12 May 2024', total: 4500, items: 2, status: 'DELIVERED' }
      ],
      addresses: [
        {
          id: 'ADDR-1',
          fullName: name,
          phone: officialContacts.phone,
          pincode: '631501',
          city: 'Kanchipuram',
          state: 'Tamil Nadu',
          addressLine: 'Main Street Residency',
          type: 'HOME',
          isDefault: true
        }
      ]
    });
    showNotification(`Welcome back, ${name}!`);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setCurrentView('home');
    setRole('BUYER');
    showNotification("Logged out successfully.");
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('detail');
    window.scrollTo(0, 0);
  };

  const updateProductPrice = (productId: string, newPrice: number) => {
    setProducts(prev => prev.map(p => p.id === productId ? { ...p, price: newPrice } : p));
    showNotification("Listing price updated.");
  };

  const toggleProductVisibility = (id: string) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, isPublic: !p.isPublic } : p));
    showNotification("Visibility updated.");
  };

  const addNewProduct = (newP: any) => {
    const product: Product = {
      ...newP,
      id: `KP-${Date.now()}`,
      rating: 5.0,
      reviews: 1,
      sellerId: 'owner-studio',
      isVerified: true,
      isPublic: true,
      specs: newP.specs || { material: 'Ceramic' }
    };
    setProducts(prev => [...prev, product]);
    showNotification(`${newP.name} is now live in the shop.`);
  };

  const handleOnlinePayment = () => {
    setPaymentStatus('PROCESSING');
    setTimeout(() => {
      setPaymentStatus('SUCCESS');
      const newOrder: Order = {
        id: `ORD-${Math.floor(Math.random() * 9000) + 1000}`,
        date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
        total: totalCartValue,
        items: cart.length,
        status: 'PENDING'
      };
      if (user) {
        setUser(prev => prev ? { ...prev, orders: [newOrder, ...prev.orders] } : null);
      }
      setCart([]);
      setCheckoutStep('CART');
    }, 4500);
  };

  const switchToBuyerMode = () => {
    setRole('BUYER');
    setCurrentView('home');
    window.scrollTo(0, 0);
  };

  const totalCartValue = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-[#f8fafc] font-calibri flex flex-col relative overflow-x-hidden">
      {paymentStatus === 'PROCESSING' && (
        <div className="fixed inset-0 z-[200] bg-slate-900/90 backdrop-blur-xl flex items-center justify-center p-6 animate-in fade-in duration-500">
           <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-500">
              <div className="bg-slate-50 p-6 flex items-center justify-between border-b border-slate-100">
                 <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-amber-600 rounded-lg flex items-center justify-center">
                       <span className="text-white font-bold text-sm">{officialContacts.brandName[0]}</span>
                    </div>
                    <span className="font-bold text-slate-900 text-xs tracking-tight">{officialContacts.brandName} Secure Gateway</span>
                 </div>
                 <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                    <Lock className="w-3 h-3" /> Encrypted
                 </div>
              </div>
              <div className="p-10 text-center">
                 <div className="relative inline-block mb-8">
                    <div className="w-20 h-20 border-4 border-slate-100 border-t-amber-600 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                       <ShieldCheck className="w-8 h-8 text-slate-200" />
                    </div>
                 </div>
                 <h2 className="text-2xl font-bold text-slate-900 mb-2">Linking to {onlineGateway}...</h2>
                 <p className="text-sm text-slate-500 mb-8 leading-relaxed">Please do not refresh or close this window. We are verifying your payment with the bank securely.</p>
                 
                 <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-3 mb-6">
                    <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                       <span>Merchant</span>
                       <span className="text-slate-900">{officialContacts.brandName}</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                       <span>Amount</span>
                       <span className="text-slate-900">₹{totalCartValue.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                       <span>Gateway</span>
                       <span className="text-amber-600">{onlineGateway}</span>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}

      <Header 
        role={role} 
        setRole={setRole} 
        cartCount={cart.length} 
        isLoggedIn={isLoggedIn}
        userName={user?.name}
        onLoginClick={() => setShowAuthModal(true)}
        onNavigate={handleNavigate}
        brandName={officialContacts.brandName}
      />

      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} onLogin={handleLogin} brandName={officialContacts.brandName} />}

      <div className="bg-white border-b border-slate-100 py-3 sticky top-16 z-40 shadow-sm font-calibri">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
             <ShieldCheck className="w-4 h-4 text-amber-600" />
             <span className="text-[10px] font-bold uppercase tracking-widest text-black">SSL Secured Marketplace</span>
          </div>
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
            {['BUYER', 'SELLER', 'ADMIN'].map((r) => (
              <button 
                key={r}
                onClick={() => { setRole(r as Role); handleNavigate(r === 'ADMIN' ? 'admin' : r === 'SELLER' ? 'seller' : 'home'); }}
                className={`px-4 py-1.5 rounded-lg text-[10px] font-bold transition-all uppercase tracking-wider ${role === r ? 'bg-[#0f172a] text-white shadow-lg' : 'text-slate-500 hover:text-slate-700'}`}
              >
                {r.toLowerCase()} mode
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto pb-20 flex-grow w-full">
        {notification && (
          <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[70] bg-[#0f172a] text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center border border-white/10 animate-in slide-in-from-top-4 duration-500">
            <CheckCircle2 className="w-4 h-4 mr-3 text-amber-500" />
            <span className="text-sm font-bold">{notification}</span>
          </div>
        )}

        {role === 'ADMIN' ? (
          <AdminPanel products={products} officialContacts={officialContacts} onUpdateContacts={setOfficialContacts} />
        ) : role === 'SELLER' ? (
          <div className="p-8">
            <SellerDashboard 
              products={products} 
              onUpdatePrice={updateProductPrice} 
              onToggleVisibility={toggleProductVisibility}
              onAddProduct={addNewProduct}
              onDeleteProduct={(id) => setProducts(prev => prev.filter(p => p.id !== id))}
              onSwitchToBuyer={switchToBuyerMode}
              brandName={officialContacts.brandName}
            />
          </div>
        ) : (
          <>
            {currentView === 'home' && (
              <BuyerHome 
                products={products.filter(p => p.isPublic)} 
                onProductClick={handleProductClick} 
                onAddToCart={(p) => setCart(prev => [...prev, {...p, quantity: 1}])} 
              />
            )}
            
            {currentView === 'detail' && selectedProduct && (
              <div className="p-8">
                <ProductDetail 
                  product={products.find(p => p.id === selectedProduct.id) || selectedProduct} 
                  onBack={() => setCurrentView('home')} 
                  onAddToCart={(p) => setCart(prev => [...prev, {...p, quantity: 1}])}
                  brandName={officialContacts.brandName}
                />
              </div>
            )}

            {currentView === 'profile' && user && (
              <Profile user={user} onLogout={handleLogout} officialContacts={officialContacts} />
            )}

            {currentView === 'about' && (
              <AboutUs officialContacts={officialContacts} />
            )}

            {currentView === 'cart' && (
              <div className="max-w-5xl mx-auto p-8 font-calibri">
                {paymentStatus === 'SUCCESS' ? (
                  <div className="flex flex-col items-center justify-center py-32 bg-white rounded-[3rem] border border-slate-100 text-center px-6 shadow-xl">
                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-8">
                      <CheckCircle2 className="w-10 h-10 text-green-600" />
                    </div>
                    <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4">Divine Order Placed!</h2>
                    <p className="text-slate-400 max-w-md mb-8">Your handmade pieces are being packaged for shipment. Thank you for shopping with {officialContacts.brandName}.</p>
                    <button onClick={() => setCurrentView('home')} className="px-10 py-4 bg-[#0f172a] text-white font-bold rounded-2xl text-xs uppercase tracking-widest">Back to Shop</button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-7 space-y-6">
                      <div className="flex items-center gap-4 mb-10">
                        {['CART', 'ADDRESS', 'PAYMENT'].map((step, idx) => (
                          <React.Fragment key={step}>
                            <div className={`flex items-center gap-2 ${checkoutStep === step ? 'text-amber-600' : 'text-slate-300'}`}>
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 font-bold text-xs ${checkoutStep === step ? 'border-amber-600 bg-amber-50' : 'border-slate-200'}`}>{idx + 1}</div>
                              <span className="text-[10px] font-bold uppercase tracking-widest">{step}</span>
                            </div>
                            {idx < 2 && <div className="h-px w-8 bg-slate-200" />}
                          </React.Fragment>
                        ))}
                      </div>

                      {checkoutStep === 'CART' && (
                        <div className="space-y-4">
                          <h2 className="text-2xl font-bold mb-6 text-slate-900">Shopping Bag ({cart.length})</h2>
                          {cart.length === 0 ? (
                            <div className="py-20 text-center bg-white rounded-[2rem] border border-slate-100">
                              <PackageOpen className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                              <p className="font-bold text-slate-400">Bag is empty</p>
                            </div>
                          ) : (
                            cart.map((item, idx) => (
                              <div key={idx} className="bg-white p-6 rounded-[2rem] border border-slate-100 flex items-center gap-6">
                                <img src={item.image} className="w-20 h-20 object-contain" />
                                <div className="flex-1">
                                  <h4 className="font-bold text-slate-900">{item.name}</h4>
                                  <p className="text-amber-600 font-bold">₹{item.price.toLocaleString()}</p>
                                </div>
                                <button onClick={() => setCart(prev => prev.filter((_, i) => i !== idx))}><Trash2 className="text-slate-300 w-5 h-5 hover:text-red-500" /></button>
                              </div>
                            ))
                          )}
                        </div>
                      )}

                      {checkoutStep === 'ADDRESS' && (
                        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 space-y-6 shadow-sm">
                          <h2 className="text-xl font-bold flex items-center gap-2 text-slate-900"><MapPin className="w-5 h-5 text-amber-600" /> Delivery Details</h2>
                          <div className="grid grid-cols-2 gap-4">
                             <input placeholder="Full Name" value={address.fullName} onChange={e => setAddress({...address, fullName: e.target.value})} className="p-4 bg-slate-50 rounded-xl outline-none text-black text-sm border border-slate-100 focus:ring-1 focus:ring-amber-600" />
                             <input placeholder="Phone Number" value={address.phone} onChange={e => setAddress({...address, phone: e.target.value})} className="p-4 bg-slate-50 rounded-xl outline-none text-black text-sm border border-slate-100 focus:ring-1 focus:ring-amber-600" />
                             <input placeholder="Pincode" value={address.pincode} onChange={e => setAddress({...address, pincode: e.target.value})} className="p-4 bg-slate-50 rounded-xl outline-none text-black text-sm border border-slate-100 focus:ring-1 focus:ring-amber-600" />
                             <input placeholder="City" value={address.city} onChange={e => setAddress({...address, city: e.target.value})} className="p-4 bg-slate-50 rounded-xl outline-none text-black text-sm border border-slate-100 focus:ring-1 focus:ring-amber-600" />
                             <textarea placeholder="Full Address" value={address.addressLine} onChange={e => setAddress({...address, addressLine: e.target.value})} className="p-4 bg-slate-50 rounded-xl outline-none text-black text-sm border border-slate-100 col-span-2 h-32 focus:ring-1 focus:ring-amber-600" />
                          </div>
                        </div>
                      )}

                      {checkoutStep === 'PAYMENT' && (
                        <div className="space-y-6">
                          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-900"><Wallet className="w-5 h-5 text-amber-600" /> Payment Options</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              <button onClick={() => setPaymentMode('ONLINE')} className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${paymentMode === 'ONLINE' ? 'border-amber-600 bg-amber-50' : 'border-slate-50'}`}>
                                <CreditCard className="w-6 h-6 text-amber-600" />
                                <span className="text-xs font-bold uppercase tracking-widest text-slate-900">Online</span>
                              </button>
                              <button onClick={() => setPaymentMode('COD')} className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${paymentMode === 'COD' ? 'border-amber-600 bg-amber-50' : 'border-slate-50'}`}>
                                <Truck className="w-6 h-6 text-slate-400" />
                                <span className="text-xs font-bold uppercase tracking-widest text-slate-900">COD</span>
                              </button>
                              <button onClick={() => setPaymentMode('EMI')} className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${paymentMode === 'EMI' ? 'border-amber-600 bg-amber-50' : 'border-slate-50'}`}>
                                <Smartphone className="w-6 h-6 text-slate-400" />
                                <span className="text-xs font-bold uppercase tracking-widest text-slate-900">EMI</span>
                              </button>
                            </div>

                            {paymentMode === 'ONLINE' && (
                              <div className="mt-8 pt-8 border-t border-slate-50 space-y-4 animate-in slide-in-from-bottom-2 duration-300">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                  <ShieldCheck className="w-3 h-3 text-green-500" /> Select Verified Gateway
                                </p>
                                <div className="flex flex-wrap gap-4">
                                  {['RAZORPAY', 'STRIPE', 'PAYTM'].map(gw => (
                                    <button 
                                      key={gw}
                                      onClick={() => setOnlineGateway(gw as OnlineGateway)}
                                      className={`px-8 py-4 rounded-2xl border-2 text-xs font-bold transition-all flex items-center gap-3 ${onlineGateway === gw ? 'bg-[#0f172a] text-white border-[#0f172a] shadow-lg shadow-slate-900/20' : 'bg-white text-slate-400 border-slate-100 hover:border-slate-200'}`}
                                    >
                                      {gw}
                                      {onlineGateway === gw && <CheckCircle2 className="w-3 h-3 text-amber-500" />}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                          
                          <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100 flex items-center gap-4">
                             <ShieldEllipsis className="w-6 h-6 text-blue-600" />
                             <p className="text-xs text-blue-800 font-medium leading-relaxed">Your transaction is protected by 256-bit SSL encryption.</p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-5">
                      <div className="bg-[#0f172a] text-white p-10 rounded-[3rem] shadow-2xl sticky top-24">
                        <h3 className="font-bold text-amber-500 uppercase text-[10px] tracking-[0.3em] mb-10 border-b border-white/10 pb-6">Checkout Summary</h3>
                        
                        <div className="space-y-6 mb-10 text-sm">
                           <div className="flex justify-between text-slate-400">
                             <span>Bag Total</span>
                             <span className="font-bold text-white">₹{totalCartValue.toLocaleString()}</span>
                           </div>
                           <div className="flex justify-between text-slate-400">
                             <span>Shipping</span>
                             <span className="text-green-400 font-bold uppercase text-[10px]">Free</span>
                           </div>
                           <div className="flex justify-between font-bold text-3xl pt-8 border-t border-white/10">
                             <span>Payable</span>
                             <span className="text-amber-500">₹{totalCartValue.toLocaleString()}</span>
                           </div>
                        </div>

                        <button 
                          onClick={() => {
                            if (!isLoggedIn) { setShowAuthModal(true); return; }
                            if (checkoutStep === 'CART') setCheckoutStep('ADDRESS');
                            else if (checkoutStep === 'ADDRESS') setCheckoutStep('PAYMENT');
                            else handleOnlinePayment();
                          }}
                          className="w-full bg-amber-600 hover:bg-amber-500 py-5 rounded-2xl flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-widest transition-all shadow-xl shadow-amber-600/30 group"
                        >
                          {!isLoggedIn ? 'Login to Checkout' : checkoutStep === 'PAYMENT' ? 'Complete Secure Order' : 'Proceed Further'} 
                          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </main>
      <Footer onNavigate={handleNavigate} contacts={officialContacts} />
      <ChatWidget brandName={officialContacts.brandName} />
    </div>
  );
};

export default App;
