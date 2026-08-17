import React from 'react';
import { 
  Heart, 
  ShoppingBag, 
  Eye, 
  Check, 
  ShieldCheck, 
  Star, 
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { Product } from '../types';
import { formatNaira, getProductWhatsAppLink } from '../utils/whatsapp';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  isInCart?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
  isInCart = false,
}) => {
  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  const whatsAppOrderUrl = getProductWhatsAppLink(product);

  return (
    <div className="group bg-slate-900/90 rounded-2xl border border-slate-800 hover:border-cyan-500/40 p-4 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-950/20 flex flex-col justify-between relative">
      
      {/* Top Badges & Wishlist */}
      <div>
        <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-950/70 border border-slate-800 mb-3.5">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-40" />

          {/* Condition Badge */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
            <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider backdrop-blur-md shadow-md ${
              product.condition === 'Brand New' 
                ? 'bg-emerald-500/90 text-slate-950' 
                : 'bg-indigo-600/90 text-white'
            }`}>
              {product.condition}
            </span>
            {discountPercent > 0 && (
              <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-rose-600 text-white backdrop-blur-md">
                -{discountPercent}% OFF
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product);
            }}
            className={`absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur-md transition-all shadow-md ${
              isWishlisted
                ? 'bg-rose-500 text-white'
                : 'bg-slate-900/80 text-slate-300 hover:text-rose-400 hover:bg-slate-900'
            }`}
            aria-label="Save to Wishlist"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>

          {/* Quick View Button overlay on hover */}
          <button
            onClick={() => onSelect(product)}
            className="absolute bottom-2.5 left-2.5 right-2.5 py-1.5 rounded-lg bg-slate-900/90 hover:bg-cyan-500 hover:text-slate-950 text-slate-200 text-xs font-bold border border-slate-700 hover:border-cyan-400 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-1.5 shadow-lg"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick Specs & View</span>
          </button>
        </div>

        {/* Brand & Stock Status */}
        <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
          <span className="font-semibold text-slate-300 uppercase tracking-wide">{product.brand}</span>
          <span className="text-emerald-400 flex items-center gap-1 font-medium">
            <CheckCircle2 className="w-3 h-3" />
            In Stock (Makama Rd)
          </span>
        </div>

        {/* Product Title */}
        <h3 
          onClick={() => onSelect(product)}
          className="text-sm font-bold text-white hover:text-cyan-300 cursor-pointer transition-colors line-clamp-2 leading-snug min-h-[2.5rem]"
          title={product.name}
        >
          {product.name}
        </h3>

        {/* Key Specs Pills */}
        <div className="flex flex-wrap gap-1.5 my-2.5">
          {product.specs.processor && (
            <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-medium border border-slate-700/60 truncate max-w-[150px]">
              {product.specs.processor.split('(')[0]}
            </span>
          )}
          {product.specs.ram && (
            <span className="px-2 py-0.5 rounded bg-slate-800 text-cyan-300 text-[10px] font-bold border border-slate-700/60">
              {product.specs.ram.split('(')[0]}
            </span>
          )}
          {product.specs.storage && (
            <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-medium border border-slate-700/60">
              {product.specs.storage}
            </span>
          )}
        </div>

        {/* Warranty Tag */}
        <div className="flex items-center gap-1 text-[11px] text-slate-400 mb-3">
          <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
          <span className="truncate">{product.specs.warranty}</span>
        </div>
      </div>

      {/* Pricing and Action Buttons */}
      <div className="pt-3 border-t border-slate-800/90 space-y-2.5">
        
        {/* Price Row */}
        <div className="flex items-baseline justify-between">
          <div>
            <div className="text-lg font-extrabold text-white">
              {formatNaira(product.price)}
            </div>
            {product.originalPrice && (
              <div className="text-xs text-slate-500 line-through">
                {formatNaira(product.originalPrice)}
              </div>
            )}
          </div>
          <div className="flex items-center gap-1 text-[11px] text-amber-400 font-semibold bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span>{product.rating}</span>
            <span className="text-slate-500">({product.reviewsCount})</span>
          </div>
        </div>

        {/* Primary CTA Buttons */}
        <div className="grid grid-cols-2 gap-2">
          {/* Add to Cart */}
          <button
            onClick={() => onAddToCart(product)}
            className={`py-2 px-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 shadow-md ${
              isInCart
                ? 'bg-emerald-500 text-slate-950'
                : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-cyan-500/20'
            }`}
          >
            {isInCart ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>In Cart</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </>
            )}
          </button>

          {/* WhatsApp Direct Buy */}
          <a
            href={whatsAppOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 px-2.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/40 font-bold text-xs transition-all flex items-center justify-center gap-1 text-center"
            title="Chat directly with Bichtech sales rep on WhatsApp"
          >
            <span>WhatsApp</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

    </div>
  );
};
