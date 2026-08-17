import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  ShieldCheck, 
  MapPin, 
  Truck, 
  ExternalLink,
  MessageCircle
} from 'lucide-react';
import { CartItem } from '../types';
import { COMPANY_INFO } from '../data/companyInfo';
import { formatNaira, getCartCheckoutWhatsAppLink } from '../utils/whatsapp';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, qty: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onProceedToCheckout: (deliveryMethod: 'pickup' | 'kaduna_delivery' | 'interstate') => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout,
}) => {
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'kaduna_delivery' | 'interstate'>('pickup');

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryFee = deliveryMethod === 'pickup' ? 0 : deliveryMethod === 'kaduna_delivery' ? 2500 : 5000;
  const total = subtotal + deliveryFee;

  // Direct WhatsApp fast invoice for the cart
  const directCartWhatsAppUrl = getCartCheckoutWhatsAppLink(
    items,
    {
      fullName: 'Customer on Bichtech Web',
      phone: '080...',
      whatsapp: '080...',
      email: '',
      deliveryMethod,
      address: deliveryMethod === 'pickup' ? COMPANY_INFO.shortAddress : 'Kaduna, Nigeria',
      paymentMethod: deliveryMethod === 'pickup' ? 'pay_on_pickup' : 'bank_transfer',
    },
    subtotal,
    deliveryFee,
    total,
    'CART-' + Math.floor(100000 + Math.random() * 900000)
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col justify-between text-white">
          
          {/* Cart Header */}
          <div className="p-5 sm:p-6 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white font-['Space_Grotesk']">
                  Your Shopping Cart
                </h2>
                <p className="text-xs text-slate-400">
                  {items.reduce((sum, item) => sum + item.quantity, 0)} items selected
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {items.length > 0 && (
                <button
                  onClick={onClearCart}
                  className="text-xs text-rose-400 hover:text-rose-300 font-medium px-2 py-1"
                >
                  Clear all
                </button>
              )}
              <button
                onClick={onClose}
                className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4 divide-y divide-slate-800/80">
            {items.length > 0 ? (
              items.map((item) => (
                <div key={item.product.id} className="pt-4 first:pt-0 flex gap-3.5 items-start">
                  
                  {/* Thumbnail */}
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-18 h-18 sm:w-20 sm:h-20 object-cover rounded-xl bg-slate-950 border border-slate-800 flex-shrink-0"
                  />

                  {/* Item Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-1">
                      <h4 className="text-xs sm:text-sm font-bold text-white leading-tight line-clamp-2">
                        {item.product.name}
                      </h4>
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-slate-500 hover:text-rose-400 p-1 transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300 font-semibold">
                        {item.product.condition}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {item.product.specs.warranty}
                      </span>
                    </div>

                    {/* Price and Quantity controls */}
                    <div className="flex items-center justify-between mt-2.5">
                      <div className="text-sm font-extrabold text-cyan-400">
                        {formatNaira(item.product.price * item.quantity)}
                      </div>

                      <div className="flex items-center border border-slate-700 bg-slate-800/80 rounded-lg overflow-hidden">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="px-2 py-1 text-slate-400 hover:text-white transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-bold text-white min-w-[1.5rem] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="px-2 py-1 text-slate-400 hover:text-white transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                  </div>

                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-slate-800/80 flex items-center justify-center text-slate-500">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Your cart is empty</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">
                    Discover laptops, MacBooks, phones & gadgets ready for store pickup in Kaduna.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20"
                >
                  Start Shopping Now
                </button>
              </div>
            )}
          </div>

          {/* Cart Footer & Order Dispatch */}
          {items.length > 0 && (
            <div className="p-5 sm:p-6 bg-slate-950 border-t border-slate-800 space-y-4">
              
              {/* Delivery Selection */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Fulfillment Method
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    onClick={() => setDeliveryMethod('pickup')}
                    className={`p-2 rounded-xl text-left border transition-all ${
                      deliveryMethod === 'pickup'
                        ? 'bg-cyan-950/60 border-cyan-500 text-cyan-300 font-bold'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-semibold">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Store Pickup</span>
                    </div>
                    <div className="text-[10px] text-emerald-400 font-bold mt-0.5">
                      FREE (Makama Rd)
                    </div>
                  </button>

                  <button
                    onClick={() => setDeliveryMethod('kaduna_delivery')}
                    className={`p-2 rounded-xl text-left border transition-all ${
                      deliveryMethod === 'kaduna_delivery'
                        ? 'bg-cyan-950/60 border-cyan-500 text-cyan-300 font-bold'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-semibold">
                      <Truck className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Kaduna Delivery</span>
                    </div>
                    <div className="text-[10px] text-slate-300 font-medium mt-0.5">
                      +₦2,500 (Same-day)
                    </div>
                  </button>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-slate-400 border-t border-slate-800/80 pt-3">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="text-white font-semibold">{formatNaira(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery:</span>
                  <span className="text-emerald-400 font-semibold">
                    {deliveryFee === 0 ? 'FREE (Pickup at Makama Rd)' : formatNaira(deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-white pt-2 border-t border-slate-800">
                  <span>Total Amount:</span>
                  <span className="text-cyan-400">{formatNaira(total)}</span>
                </div>
              </div>

              {/* Checkout CTAs */}
              <div className="space-y-2 pt-1">
                {/* 1. Complete Online / Pickup Checkout Form */}
                <button
                  onClick={() => onProceedToCheckout(deliveryMethod)}
                  className="w-full py-3 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-sm transition-all shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 group"
                >
                  <span>Proceed to Order Details</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                {/* 2. Direct WhatsApp Order Button */}
                <a
                  href={directCartWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 text-center"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Instant Order on WhatsApp (08039197650)</span>
                </a>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
