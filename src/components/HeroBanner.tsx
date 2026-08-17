import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Truck, 
  MapPin, 
  ArrowRight, 
  Sparkles, 
  Zap, 
  CheckCircle2, 
  PhoneCall,
  Laptop,
  Apple,
  Gamepad2,
  Smartphone
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyInfo';
import { Product, Category } from '../types';
import { formatNaira, createWhatsAppUrl } from '../utils/whatsapp';

interface HeroBannerProps {
  featuredProducts: Product[];
  onSelectProduct: (product: Product) => void;
  onSelectCategory: (category: Category) => void;
  onOpenStoreInfo: () => void;
  onOpenQuoteModal: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  featuredProducts,
  onSelectProduct,
  onSelectCategory,
  onOpenStoreInfo,
  onOpenQuoteModal,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);

  // Auto rotate slides every 6 seconds
  useEffect(() => {
    if (featuredProducts.length === 0) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % featuredProducts.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [featuredProducts.length]);

  const currentProduct = featuredProducts[activeSlide] || featuredProducts[0];

  const quickWhatsAppDeal = currentProduct 
    ? createWhatsAppUrl(`Hello Bichtech Kaduna! 👋 I want to order the featured *${currentProduct.name}* (${formatNaira(currentProduct.price)}) currently on your site. Is it available for pickup/delivery today?`)
    : createWhatsAppUrl(`Hello Bichtech! I would like to inquire about your laptop stock.`);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white border-b border-slate-800">
      {/* Subtle Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Value Proposition & Hero Headline */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold tracking-wide">
                <Sparkles className="w-3.5 h-3.5" />
                KADUNA'S #1 TECH HUB
              </span>
              <button 
                onClick={onOpenStoreInfo}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/90 border border-slate-700 text-slate-300 hover:text-white text-xs font-medium transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>Er 9 Makama Rd, Unguwar Kanawa</span>
              </button>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight font-['Space_Grotesk']">
              Premium Laptops, MacBooks & Gadgets in <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">Kaduna</span>.
            </h1>

            {/* Subtitle */}
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Shop 100% genuine brand new and certified UK used computers, smartphones, gaming rigs & accessories. Direct store pickup at Makama Road or fast doorstep delivery across Kaduna.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                onClick={() => onSelectCategory('laptops')}
                className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-sm transition-all shadow-lg shadow-cyan-500/25 flex items-center gap-2 group"
              >
                <span>Browse All Laptops</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href={quickWhatsAppDeal}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-all shadow-lg shadow-emerald-600/25 flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
                <span>Chat to Buy on WhatsApp</span>
              </a>

              <button
                onClick={onOpenQuoteModal}
                className="px-5 py-3 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 font-semibold text-sm transition-colors"
              >
                Custom PC/Laptop Quote
              </button>
            </div>

            {/* Trust Highlights Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-800/80 text-left">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex-shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">6-12 Mo. Warranty</div>
                  <div className="text-[11px] text-slate-400">Tested & Certified</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex-shrink-0">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Fast Kaduna Delivery</div>
                  <div className="text-[11px] text-slate-400">Same-day within 2-4 hrs</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 col-span-2 sm:col-span-1">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Physical Store</div>
                  <div className="text-[11px] text-slate-400">Er 9 Makama Rd Kaduna</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Featured Product Spotlight */}
          {currentProduct && (
            <div className="lg:col-span-5">
              <div className="relative bg-gradient-to-b from-slate-800/90 to-slate-900/90 rounded-2xl border border-slate-700/80 p-5 sm:p-6 shadow-2xl backdrop-blur-sm overflow-hidden group">
                
                {/* Top Badge Strip */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[11px] font-extrabold flex items-center gap-1">
                      <Zap className="w-3 h-3 text-amber-400" />
                      FEATURED DEAL
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-cyan-500/15 text-cyan-300 text-[11px] font-semibold">
                      {currentProduct.condition}
                    </span>
                  </div>

                  <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    In Stock at Makama Rd
                  </span>
                </div>

                {/* Product Image Stage */}
                <div 
                  onClick={() => onSelectProduct(currentProduct)}
                  className="cursor-pointer relative h-56 sm:h-64 rounded-xl overflow-hidden bg-slate-950/60 border border-slate-800 flex items-center justify-center group-hover:border-cyan-500/40 transition-colors"
                >
                  <img
                    src={currentProduct.image}
                    alt={currentProduct.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
                  
                  {/* Floating Tag */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700/80">
                    <span className="text-slate-300 truncate font-medium">{currentProduct.brand}</span>
                    <span className="text-cyan-400 font-bold">{currentProduct.specs.warranty}</span>
                  </div>
                </div>

                {/* Info & Price */}
                <div className="mt-4 space-y-2">
                  <h3 
                    onClick={() => onSelectProduct(currentProduct)}
                    className="text-lg font-bold text-white hover:text-cyan-300 cursor-pointer transition-colors line-clamp-1"
                  >
                    {currentProduct.name}
                  </h3>

                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {currentProduct.shortDesc}
                  </p>

                  {/* Specs Quick Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {currentProduct.specs.processor && (
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-medium border border-slate-700">
                        {currentProduct.specs.processor.split('(')[0]}
                      </span>
                    )}
                    {currentProduct.specs.ram && (
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-cyan-300 text-[10px] font-bold border border-slate-700">
                        {currentProduct.specs.ram.split('(')[0]}
                      </span>
                    )}
                    {currentProduct.specs.storage && (
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-medium border border-slate-700">
                        {currentProduct.specs.storage}
                      </span>
                    )}
                  </div>

                  {/* Price & Action Row */}
                  <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                    <div>
                      <div className="text-xs text-slate-400">Cash / Transfer Price</div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-extrabold text-cyan-400">
                          {formatNaira(currentProduct.price)}
                        </span>
                        {currentProduct.originalPrice && (
                          <span className="text-xs text-slate-500 line-through">
                            {formatNaira(currentProduct.originalPrice)}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => onSelectProduct(currentProduct)}
                      className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors shadow-md shadow-cyan-500/20"
                    >
                      Quick View & Specs →
                    </button>
                  </div>
                </div>

                {/* Slider Navigation Dots */}
                <div className="flex items-center justify-center gap-1.5 mt-4 pt-2">
                  {featuredProducts.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        activeSlide === idx ? 'w-6 bg-cyan-400' : 'w-2 bg-slate-700 hover:bg-slate-600'
                      }`}
                    />
                  ))}
                </div>

              </div>
            </div>
          )}

        </div>
      </div>

      {/* Quick Category Jump Bar */}
      <div className="bg-slate-950/70 border-t border-slate-800/60 py-3 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-slate-400 font-semibold uppercase tracking-wider">Quick Jump:</span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => onSelectCategory('laptops')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-slate-300 hover:text-cyan-300 hover:bg-slate-800 border border-slate-800"
            >
              <Laptop className="w-3.5 h-3.5 text-cyan-400" />
              <span>HP & Dell Laptops</span>
            </button>
            <button
              onClick={() => onSelectCategory('macbooks')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-slate-300 hover:text-cyan-300 hover:bg-slate-800 border border-slate-800"
            >
              <Apple className="w-3.5 h-3.5 text-cyan-400" />
              <span>Apple MacBooks</span>
            </button>
            <button
              onClick={() => onSelectCategory('gaming')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-slate-300 hover:text-cyan-300 hover:bg-slate-800 border border-slate-800"
            >
              <Gamepad2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>Gaming & Rigs</span>
            </button>
            <button
              onClick={() => onSelectCategory('smartphones')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-slate-300 hover:text-cyan-300 hover:bg-slate-800 border border-slate-800"
            >
              <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
              <span>iPhones & Samsung</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
