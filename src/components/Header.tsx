import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Sparkles, 
  Menu, 
  X, 
  ExternalLink,
  Laptop,
  Apple,
  Smartphone,
  Gamepad2,
  Headphones,
  BatteryCharging,
  Cable,
  Monitor,
  LayoutGrid
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyInfo';
import { CATEGORIES_CONFIG, PRODUCTS } from '../data/products';
import { Category, Product } from '../types';
import { formatNaira, createWhatsAppUrl } from '../utils/whatsapp';

interface HeaderProps {
  activeCategory: Category;
  onSelectCategory: (cat: Category) => void;
  cartCount: number;
  cartTotal: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenStoreInfo: () => void;
  onOpenQuoteModal: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectProduct: (p: Product) => void;
}

const getCategoryIcon = (iconName: string) => {
  switch (iconName) {
    case 'Laptop': return <Laptop className="w-4 h-4" />;
    case 'Apple': return <Apple className="w-4 h-4" />;
    case 'Smartphone': return <Smartphone className="w-4 h-4" />;
    case 'Gamepad2': return <Gamepad2 className="w-4 h-4" />;
    case 'Headphones': return <Headphones className="w-4 h-4" />;
    case 'BatteryCharging': return <BatteryCharging className="w-4 h-4" />;
    case 'Cable': return <Cable className="w-4 h-4" />;
    case 'Monitor': return <Monitor className="w-4 h-4" />;
    default: return <LayoutGrid className="w-4 h-4" />;
  }
};

export const Header: React.FC<HeaderProps> = ({
  activeCategory,
  onSelectCategory,
  cartCount,
  cartTotal,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenStoreInfo,
  onOpenQuoteModal,
  searchQuery,
  onSearchChange,
  onSelectProduct,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close search dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = searchQuery.trim() === '' 
    ? [] 
    : PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.specs.processor && p.specs.processor.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (p.specs.ram && p.specs.ram.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 5);

  const directWhatsAppHelp = createWhatsAppUrl(
    `Hello Bichtech Kaduna! 👋 I have a question about laptop stock and prices at your Makama Road shop.`
  );

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 transition-all shadow-xl">
      {/* Top Notification & Contact Bar */}
      <div className="bg-slate-950 text-slate-300 text-xs py-2 px-4 sm:px-6 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          {/* Location & Hours */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <button 
              onClick={onOpenStoreInfo}
              className="flex items-center gap-1.5 text-slate-300 hover:text-cyan-400 transition-colors text-left group"
              title="Click to view shop location"
            >
              <MapPin className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform flex-shrink-0" />
              <span className="font-medium">{COMPANY_INFO.address}</span>
            </button>
            <div className="hidden lg:flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-slate-500" />
              <span>{COMPANY_INFO.workingHours.weekdays}</span>
            </div>
          </div>

          {/* Quick Contact & WhatsApp */}
          <div className="flex items-center gap-4 text-xs">
            <a 
              href={`tel:${COMPANY_INFO.phone}`} 
              className="flex items-center gap-1.5 text-slate-300 hover:text-cyan-400 transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-cyan-400" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <a 
              href={`mailto:${COMPANY_INFO.email}`} 
              className="hidden sm:flex items-center gap-1.5 text-slate-300 hover:text-cyan-400 transition-colors font-medium"
            >
              <Mail className="w-3.5 h-3.5 text-cyan-400" />
              <span>{COMPANY_INFO.email}</span>
            </a>
            <a 
              href={directWhatsAppHelp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 transition-all font-semibold"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              WhatsApp Live
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5">
        <div className="flex items-center justify-between gap-4">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => onSelectCategory('all')} 
              className="flex flex-col text-left group focus:outline-none"
            >
              <div className="flex items-center gap-1.5">
                <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-['Space_Grotesk']">
                  BICH<span className="text-cyan-400 group-hover:text-cyan-300 transition-colors">TECH</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  Kaduna
                </span>
              </div>
              <span className="text-[11px] text-slate-400 font-medium tracking-wide -mt-0.5">
                Computers & Gadgets Hub
              </span>
            </button>
          </div>

          {/* Smart Live Search Bar */}
          <div ref={searchRef} className="hidden md:flex flex-1 max-w-xl relative mx-2">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setSearchFocused(true);
                }}
                onFocus={() => setSearchFocused(true)}
                placeholder="Search MacBook, HP EliteBook, Core i7, RAM, iPhone, Gaming..."
                className="w-full bg-slate-800/90 text-white pl-10 pr-10 py-2.5 rounded-xl border border-slate-700 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 text-sm placeholder-slate-400 outline-none transition-all"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              {searchQuery && (
                <button 
                  onClick={() => onSearchChange('')}
                  className="absolute right-3.5 top-3 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Instant Search Results Dropdown */}
            {searchFocused && searchQuery.trim() !== '' && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden z-50 divide-y divide-slate-800">
                {searchResults.length > 0 ? (
                  <>
                    <div className="px-4 py-2 text-xs font-semibold text-cyan-400 bg-slate-950/60 uppercase tracking-wider flex justify-between">
                      <span>Matching Gadgets ({searchResults.length})</span>
                      <span>Press to View</span>
                    </div>
                    {searchResults.map((product) => (
                      <button
                        key={product.id}
                        onClick={() => {
                          onSelectProduct(product);
                          setSearchFocused(false);
                        }}
                        className="w-full px-4 py-3 text-left hover:bg-slate-800/80 flex items-center gap-3 transition-colors group"
                      >
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-12 h-12 object-cover rounded-lg bg-slate-800 border border-slate-700 flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-white group-hover:text-cyan-300 truncate">
                            {product.name}
                          </div>
                          <div className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                            <span className="text-cyan-400 font-bold">{formatNaira(product.price)}</span>
                            <span>•</span>
                            <span className="bg-slate-800 px-1.5 py-0.5 rounded text-[10px] text-slate-300">{product.condition}</span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </>
                ) : (
                  <div className="p-6 text-center text-slate-400 text-sm">
                    <p>No exact gadget matches for "{searchQuery}"</p>
                    <button
                      onClick={onOpenQuoteModal}
                      className="mt-2 text-xs text-cyan-400 hover:underline font-semibold"
                    >
                      Request a custom quote for this model →
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Action Buttons: Request Quote, Wishlist, Cart */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Custom Quote Request Button */}
            <button
              onClick={onOpenQuoteModal}
              className="hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-cyan-300 bg-cyan-950/40 border border-cyan-500/30 hover:bg-cyan-900/40 transition-all hover:border-cyan-400"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Get Custom Laptop Quote</span>
            </button>

            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/80 transition-colors"
              title="Saved Wishlist"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-lg animate-scale-in">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition-all shadow-lg shadow-cyan-500/20 group"
              aria-label="Shopping Cart"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5 group-hover:scale-105 transition-transform" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2.5 bg-slate-950 text-cyan-400 text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center border border-cyan-400">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline text-xs font-extrabold tracking-wide">
                {cartTotal > 0 ? formatNaira(cartTotal) : 'Cart'}
              </span>
            </button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white border border-slate-700"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="mt-3 md:hidden">
          <div className="relative w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search MacBook, HP, Laptops, Phones..."
              className="w-full bg-slate-800 text-white pl-9 pr-8 py-2 rounded-xl border border-slate-700 text-sm placeholder-slate-400 outline-none"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            {searchQuery && (
              <button 
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-2.5 text-slate-400"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Horizontal Category Navigation Bar */}
      <div className="bg-slate-900 border-t border-slate-800/80 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto overflow-x-auto scrollbar-none py-2 flex items-center gap-2">
          {CATEGORIES_CONFIG.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id as Category)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex-shrink-0 ${
                  isSelected
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/90 border border-transparent hover:border-slate-700'
                }`}
              >
                {getCategoryIcon(cat.icon)}
                <span>{cat.label}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isSelected ? 'bg-slate-950/20 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-950 border-b border-slate-800 px-4 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                onOpenStoreInfo();
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-slate-800/90 text-slate-200 text-xs font-medium border border-slate-700 text-center"
            >
              <MapPin className="w-4 h-4 text-cyan-400" />
              <span>Shop Address</span>
            </button>
            <button
              onClick={() => {
                onOpenQuoteModal();
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-cyan-950/50 text-cyan-300 text-xs font-medium border border-cyan-800/50 text-center"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Custom Quote</span>
            </button>
          </div>

          <div className="pt-2 border-t border-slate-800 text-xs text-slate-400 space-y-2">
            <div className="flex items-center justify-between">
              <span>📍 Physical Store:</span>
              <span className="text-white font-medium">Er 9 Makama Rd, Kaduna</span>
            </div>
            <div className="flex items-center justify-between">
              <span>📞 Phone/WhatsApp:</span>
              <span className="text-white font-medium">08039197650</span>
            </div>
            <div className="flex items-center justify-between">
              <span>✉️ Email:</span>
              <span className="text-white font-medium">bichitech49@gmail.com</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
