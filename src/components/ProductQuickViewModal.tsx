import React, { useState } from 'react';
import { 
  X, 
  ShoppingBag, 
  Heart, 
  ShieldCheck, 
  Truck, 
  MapPin, 
  Star, 
  Check, 
  CheckCircle2, 
  ExternalLink,
  Phone,
  Cpu,
  HardDrive,
  Monitor,
  Battery,
  Layers,
  Sparkles
} from 'lucide-react';
import { Product } from '../types';
import { COMPANY_INFO } from '../data/companyInfo';
import { formatNaira, getProductWhatsAppLink } from '../utils/whatsapp';

interface ProductQuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity?: number) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  isInCart: boolean;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
  isInCart,
}) => {
  if (!product) return null;

  const [selectedImage, setSelectedImage] = useState<string>(product.image);
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'highlights' | 'reviews'>('specs');

  const whatsAppOrderUrl = getProductWhatsAppLink(product);
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div 
        className="relative w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden my-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-slate-800/90 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors shadow-lg"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-5 sm:p-8 max-h-[85vh] overflow-y-auto">
          
          {/* Left Column: Image Gallery */}
          <div className="md:col-span-6 space-y-4">
            
            {/* Main Stage Photo */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center">
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              
              {/* Badges on Image */}
              <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                <span className={`px-2.5 py-1 rounded-lg text-xs font-extrabold uppercase tracking-wider backdrop-blur-md shadow-lg ${
                  product.condition === 'Brand New'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-indigo-600 text-white'
                }`}>
                  {product.condition}
                </span>
                {discountPercent > 0 && (
                  <span className="px-2.5 py-1 rounded-lg text-xs font-extrabold bg-rose-600 text-white backdrop-blur-md">
                    -{discountPercent}% OFF
                  </span>
                )}
              </div>

              {/* Wishlist Button */}
              <button
                onClick={() => onToggleWishlist(product)}
                className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md transition-all shadow-md ${
                  isWishlisted
                    ? 'bg-rose-500 text-white'
                    : 'bg-slate-900/80 text-slate-300 hover:text-rose-400'
                }`}
                aria-label="Save to wishlist"
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Gallery Thumbnails */}
            {product.gallery && product.gallery.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {product.gallery.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(imgUrl)}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                      selectedImage === imgUrl ? 'border-cyan-400 ring-2 ring-cyan-500/20' : 'border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Kaduna Physical Store Reassurance */}
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/90 text-xs space-y-2">
              <div className="flex items-center justify-between text-slate-300 font-semibold">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  Physical Stock Available
                </span>
                <span className="text-slate-400 font-mono">Stock: {product.stockCount} units</span>
              </div>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                📍 Location: <strong className="text-white">{COMPANY_INFO.shortAddress}</strong>. You are welcome to visit our shop to inspect, power on, and test this machine thoroughly before purchasing.
              </p>
            </div>

          </div>

          {/* Right Column: Details, Specs & Action Controls */}
          <div className="md:col-span-6 space-y-4">
            
            {/* Header info */}
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider mb-1">
                <span>{product.brand}</span>
                <span>•</span>
                <span>{product.category.toUpperCase()}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug font-['Space_Grotesk']">
                {product.name}
              </h2>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex items-center gap-1 text-xs text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{product.rating}</span>
                  <span className="text-slate-400 font-normal">({product.reviewsCount} customer reviews)</span>
                </div>
                <div className="text-xs text-slate-400 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{product.specs.warranty}</span>
                </div>
              </div>
            </div>

            {/* Price Box */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-baseline justify-between">
              <div>
                <div className="text-xs text-slate-400">Store Price (Kaduna)</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400">
                  {formatNaira(product.price)}
                </div>
              </div>
              {product.originalPrice && (
                <div className="text-right">
                  <div className="text-xs text-slate-500 line-through">
                    {formatNaira(product.originalPrice)}
                  </div>
                  <div className="text-xs text-emerald-400 font-bold">
                    Save {formatNaira(product.originalPrice - product.price)}
                  </div>
                </div>
              )}
            </div>

            {/* Detail Tabs (Specs, Highlights, Warranty) */}
            <div className="border-b border-slate-800 flex gap-4 text-xs font-bold">
              <button
                onClick={() => setActiveTab('specs')}
                className={`pb-2 transition-colors border-b-2 ${
                  activeTab === 'specs'
                    ? 'border-cyan-400 text-cyan-400'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                Technical Specifications
              </button>
              <button
                onClick={() => setActiveTab('highlights')}
                className={`pb-2 transition-colors border-b-2 ${
                  activeTab === 'highlights'
                    ? 'border-cyan-400 text-cyan-400'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                Key Highlights
              </button>
            </div>

            {/* Tab Contents */}
            {activeTab === 'specs' && (
              <div className="bg-slate-950/60 rounded-xl p-3 border border-slate-800/80 space-y-2 text-xs">
                {product.specs.processor && (
                  <div className="flex justify-between py-1 border-b border-slate-800/50">
                    <span className="text-slate-400 font-medium">Processor (CPU):</span>
                    <span className="text-white font-semibold text-right max-w-[240px]">{product.specs.processor}</span>
                  </div>
                )}
                {product.specs.ram && (
                  <div className="flex justify-between py-1 border-b border-slate-800/50">
                    <span className="text-slate-400 font-medium">Installed Memory (RAM):</span>
                    <span className="text-cyan-300 font-bold">{product.specs.ram}</span>
                  </div>
                )}
                {product.specs.storage && (
                  <div className="flex justify-between py-1 border-b border-slate-800/50">
                    <span className="text-slate-400 font-medium">Storage Capacity:</span>
                    <span className="text-white font-semibold">{product.specs.storage}</span>
                  </div>
                )}
                {product.specs.display && (
                  <div className="flex justify-between py-1 border-b border-slate-800/50">
                    <span className="text-slate-400 font-medium">Screen & Resolution:</span>
                    <span className="text-white font-semibold text-right max-w-[240px]">{product.specs.display}</span>
                  </div>
                )}
                {product.specs.graphics && (
                  <div className="flex justify-between py-1 border-b border-slate-800/50">
                    <span className="text-slate-400 font-medium">Graphics (GPU):</span>
                    <span className="text-white font-semibold text-right max-w-[240px]">{product.specs.graphics}</span>
                  </div>
                )}
                {product.specs.battery && (
                  <div className="flex justify-between py-1 border-b border-slate-800/50">
                    <span className="text-slate-400 font-medium">Battery Backup:</span>
                    <span className="text-emerald-400 font-semibold">{product.specs.battery}</span>
                  </div>
                )}
                {product.specs.os && (
                  <div className="flex justify-between py-1 border-b border-slate-800/50">
                    <span className="text-slate-400 font-medium">Operating System:</span>
                    <span className="text-white font-semibold">{product.specs.os}</span>
                  </div>
                )}
                <div className="flex justify-between py-1">
                  <span className="text-slate-400 font-medium">Warranty Guarantee:</span>
                  <span className="text-cyan-400 font-bold">{product.specs.warranty}</span>
                </div>
              </div>
            )}

            {activeTab === 'highlights' && (
              <div className="bg-slate-950/60 rounded-xl p-3 border border-slate-800/80 space-y-2 text-xs">
                <p className="text-slate-300 leading-relaxed mb-2">{product.shortDesc}</p>
                <div className="space-y-1.5">
                  {product.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-slate-200">
                      <Check className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector & Add to Cart */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-slate-700 bg-slate-800 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors font-bold text-sm"
                  >
                    -
                  </button>
                  <span className="px-3 text-white font-bold text-sm min-w-[2rem] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors font-bold text-sm"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={() => {
                    onAddToCart(product, quantity);
                  }}
                  className={`flex-1 py-3 px-4 rounded-xl font-extrabold text-sm transition-all flex items-center justify-center gap-2 shadow-lg ${
                    isInCart
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-cyan-500/20'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{isInCart ? 'Update In Cart' : `Add ${quantity > 1 ? `(${quantity})` : ''} to Cart`}</span>
                </button>
              </div>

              {/* Direct WhatsApp Order CTA Button */}
              <a
                href={whatsAppOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm transition-all shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 text-center"
              >
                <span>Order Immediately via WhatsApp (08039197650)</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              {/* Direct Phone Call option */}
              <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                <span>Want to speak right now?</span>
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="text-cyan-400 hover:underline font-bold flex items-center gap-1"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call {COMPANY_INFO.phone}</span>
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
