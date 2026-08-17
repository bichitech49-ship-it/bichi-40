import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  MapPin, 
  Phone, 
  Mail, 
  CreditCard, 
  Building2, 
  MessageCircle, 
  Printer, 
  Copy, 
  Check, 
  Truck, 
  ShieldCheck,
  ArrowLeft,
  ExternalLink
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CartItem, CustomerDetails, Order } from '../types';
import { COMPANY_INFO } from '../data/companyInfo';
import { formatNaira, getCartCheckoutWhatsAppLink } from '../utils/whatsapp';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  initialDeliveryMethod: 'pickup' | 'kaduna_delivery' | 'interstate';
  onOrderCompleted: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  initialDeliveryMethod,
  onOrderCompleted,
}) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);
  const [copiedAccount, setCopiedAccount] = useState<boolean>(false);

  const [customer, setCustomer] = useState<CustomerDetails>({
    fullName: '',
    phone: '',
    whatsapp: '',
    email: '',
    deliveryMethod: initialDeliveryMethod,
    address: initialDeliveryMethod === 'pickup' ? COMPANY_INFO.shortAddress : '',
    areaInKaduna: COMPANY_INFO.kadunaAreas[0],
    paymentMethod: initialDeliveryMethod === 'pickup' ? 'pay_on_pickup' : 'bank_transfer',
    notes: '',
  });

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryFee = customer.deliveryMethod === 'pickup' ? 0 : customer.deliveryMethod === 'kaduna_delivery' ? 2500 : 5000;
  const total = subtotal + deliveryFee;

  const handleDeliveryChange = (method: 'pickup' | 'kaduna_delivery' | 'interstate') => {
    setCustomer(prev => ({
      ...prev,
      deliveryMethod: method,
      address: method === 'pickup' ? COMPANY_INFO.shortAddress : prev.address === COMPANY_INFO.shortAddress ? '' : prev.address,
      paymentMethod: method === 'pickup' ? 'pay_on_pickup' : 'bank_transfer',
    }));
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer.fullName || !customer.phone) {
      alert('Please fill in your Full Name and Contact Phone Number.');
      return;
    }

    const orderId = 'BT-KD-' + Math.floor(10000 + Math.random() * 90000);
    const newOrder: Order = {
      orderId,
      items: [...items],
      customer: { ...customer },
      subtotal,
      deliveryFee,
      total,
      createdAt: new Date().toISOString(),
      status: 'pending_confirmation',
    };

    setCreatedOrder(newOrder);
    setStep('success');
    onOrderCompleted(newOrder);

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00B0FF', '#10B981', '#38BDF8', '#F59E0B'],
      });
    } catch {
      // ignore if unavailable
    }
  };

  const copyAccountNumber = () => {
    navigator.clipboard.writeText(COMPANY_INFO.bankDetails.accountNumber);
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 2000);
  };

  const orderWhatsAppLink = createdOrder 
    ? getCartCheckoutWhatsAppLink(
        createdOrder.items,
        createdOrder.customer,
        createdOrder.subtotal,
        createdOrder.deliveryFee,
        createdOrder.total,
        createdOrder.orderId
      )
    : '';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div 
        className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden my-6 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div>
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider font-mono">
              BICHTECH KADUNA CHECKOUT
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-white font-['Space_Grotesk']">
              {step === 'form' ? 'Finalize Your Order' : 'Order Received Successfully! 🎉'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'form' ? (
          <form onSubmit={handleSubmitOrder} className="p-5 sm:p-6 space-y-6 max-h-[80vh] overflow-y-auto">
            
            {/* 1. Fulfillment Method */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                1. Select Pickup or Delivery Option
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleDeliveryChange('pickup')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    customer.deliveryMethod === 'pickup'
                      ? 'bg-cyan-950/70 border-cyan-500 text-cyan-300 ring-1 ring-cyan-500'
                      : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold text-xs">
                    <MapPin className="w-4 h-4 text-cyan-400" />
                    <span>In-Store Pickup</span>
                  </div>
                  <div className="text-[11px] text-emerald-400 font-extrabold mt-1">FREE</div>
                  <div className="text-[10px] text-slate-400 truncate">Er 9 Makama Rd Kaduna</div>
                </button>

                <button
                  type="button"
                  onClick={() => handleDeliveryChange('kaduna_delivery')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    customer.deliveryMethod === 'kaduna_delivery'
                      ? 'bg-cyan-950/70 border-cyan-500 text-cyan-300 ring-1 ring-cyan-500'
                      : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold text-xs">
                    <Truck className="w-4 h-4 text-cyan-400" />
                    <span>Kaduna Doorstep</span>
                  </div>
                  <div className="text-[11px] text-white font-extrabold mt-1">₦2,500</div>
                  <div className="text-[10px] text-slate-400">2-4 Hours Same Day</div>
                </button>

                <button
                  type="button"
                  onClick={() => handleDeliveryChange('interstate')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    customer.deliveryMethod === 'interstate'
                      ? 'bg-cyan-950/70 border-cyan-500 text-cyan-300 ring-1 ring-cyan-500'
                      : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold text-xs">
                    <Truck className="w-4 h-4 text-cyan-400" />
                    <span>Interstate Courier</span>
                  </div>
                  <div className="text-[11px] text-white font-extrabold mt-1">₦5,000</div>
                  <div className="text-[10px] text-slate-400">Waybill outside Kaduna</div>
                </button>
              </div>
            </div>

            {/* 2. Customer Contact Details */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                2. Your Contact Information
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] text-slate-300 font-medium block mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ibrahim Abubakar"
                    value={customer.fullName}
                    onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-slate-300 font-medium block mb-1">
                    Phone Number (Calls & SMS) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 08039197650"
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-slate-300 font-medium block mb-1">
                    WhatsApp Number (Optional)
                  </label>
                  <input
                    type="tel"
                    placeholder="e.g. 08039197650"
                    value={customer.whatsapp}
                    onChange={(e) => setCustomer({ ...customer, whatsapp: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-slate-300 font-medium block mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. bichitech49@gmail.com"
                    value={customer.email}
                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 outline-none"
                  />
                </div>
              </div>

              {/* Delivery Address fields if not pickup */}
              {customer.deliveryMethod !== 'pickup' && (
                <div className="space-y-3 pt-2">
                  {customer.deliveryMethod === 'kaduna_delivery' && (
                    <div>
                      <label className="text-[11px] text-slate-300 font-medium block mb-1">
                        Kaduna Area / District
                      </label>
                      <select
                        value={customer.areaInKaduna}
                        onChange={(e) => setCustomer({ ...customer, areaInKaduna: e.target.value })}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none cursor-pointer"
                      >
                        {COMPANY_INFO.kadunaAreas.map((area, idx) => (
                          <option key={idx} value={area} className="bg-slate-900 text-white">
                            {area}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="text-[11px] text-slate-300 font-medium block mb-1">
                      Detailed Street Address & Landmark *
                    </label>
                    <textarea
                      required
                      rows={2}
                      placeholder="e.g. Flat 3, Opposite Police Station, Malali Low Cost, Kaduna"
                      value={customer.address}
                      onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:border-cyan-400 outline-none resize-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* 3. Payment Preference */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                3. Payment Method
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {customer.deliveryMethod === 'pickup' && (
                  <button
                    type="button"
                    onClick={() => setCustomer({ ...customer, paymentMethod: 'pay_on_pickup' })}
                    className={`p-3 rounded-xl border text-left text-xs ${
                      customer.paymentMethod === 'pay_on_pickup'
                        ? 'bg-cyan-950/70 border-cyan-500 text-cyan-300 font-bold'
                        : 'bg-slate-800/60 border-slate-700 text-slate-300'
                    }`}
                  >
                    💵 Pay on Pickup (Makama Rd)
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setCustomer({ ...customer, paymentMethod: 'bank_transfer' })}
                  className={`p-3 rounded-xl border text-left text-xs ${
                    customer.paymentMethod === 'bank_transfer'
                      ? 'bg-cyan-950/70 border-cyan-500 text-cyan-300 font-bold'
                      : 'bg-slate-800/60 border-slate-700 text-slate-300'
                  }`}
                >
                  💳 Bank Transfer (Fast Confirmation)
                </button>

                <button
                  type="button"
                  onClick={() => setCustomer({ ...customer, paymentMethod: 'whatsapp_confirm' })}
                  className={`p-3 rounded-xl border text-left text-xs ${
                    customer.paymentMethod === 'whatsapp_confirm'
                      ? 'bg-cyan-950/70 border-cyan-500 text-cyan-300 font-bold'
                      : 'bg-slate-800/60 border-slate-700 text-slate-300'
                  }`}
                >
                  💬 Confirm via WhatsApp Chat
                </button>
              </div>
            </div>

            {/* Bank details card preview if bank transfer */}
            {customer.paymentMethod === 'bank_transfer' && (
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-2">
                <div className="text-slate-400 font-medium">Bichtech Official Bank Account:</div>
                <div className="flex items-center justify-between bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                  <div>
                    <div className="font-bold text-white text-sm tracking-wider font-mono">
                      {COMPANY_INFO.bankDetails.accountNumber}
                    </div>
                    <div className="text-[11px] text-cyan-400">
                      {COMPANY_INFO.bankDetails.bankName} • {COMPANY_INFO.bankDetails.accountName}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={copyAccountNumber}
                    className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white flex items-center gap-1 text-[11px]"
                  >
                    {copiedAccount ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedAccount ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div className="text-[10px] text-slate-500">
                  *After transfer, click the WhatsApp button to share the payment receipt with 08039197650 for instant dispatch.
                </div>
              </div>
            )}

            {/* Order Total Review */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items):</span>
                <span className="text-white font-semibold">{formatNaira(subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Fulfillment Fee:</span>
                <span className="text-emerald-400 font-semibold">
                  {deliveryFee === 0 ? 'FREE (Store Pickup)' : formatNaira(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-white pt-2 border-t border-slate-800">
                <span>Total Payable:</span>
                <span className="text-cyan-400">{formatNaira(total)}</span>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-sm transition-all shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>Confirm & Generate Order Invoice</span>
              </button>
            </div>

          </form>
        ) : (
          /* Order Confirmation Screen */
          <div className="p-6 sm:p-8 space-y-6 text-center">
            
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="px-3 py-1 rounded-full bg-slate-800 text-cyan-400 font-mono text-xs font-bold">
                Order Reference: #{createdOrder?.orderId}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-2">
                Thank You, {createdOrder?.customer.fullName}!
              </h3>
              <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                Your order is registered in our Kaduna store queue. Tap the button below to forward your order invoice to Bichtech WhatsApp sales team for immediate dispatch or reserve!
              </p>
            </div>

            {/* Invoice Summary Box */}
            {createdOrder && (
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-left text-xs space-y-3">
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400">Date:</span>
                  <span className="text-white font-mono">{new Date(createdOrder.createdAt).toLocaleString('en-GB')}</span>
                </div>
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400">Fulfillment:</span>
                  <span className="text-cyan-300 font-semibold">
                    {createdOrder.customer.deliveryMethod === 'pickup'
                      ? 'In-Store Pickup (Er 9 Makama Rd, Unguwar Kanawa)'
                      : `Doorstep Delivery (${createdOrder.customer.address})`}
                  </span>
                </div>
                <div className="space-y-1 py-1">
                  <div className="text-slate-400 font-bold uppercase text-[10px]">Items ({createdOrder.items.length}):</div>
                  {createdOrder.items.map((item, i) => (
                    <div key={i} className="flex justify-between text-slate-300">
                      <span>• {item.product.name} (x{item.quantity})</span>
                      <span className="text-white font-mono">{formatNaira(item.product.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-800 text-sm font-extrabold text-white">
                  <span>Grand Total:</span>
                  <span className="text-cyan-400 font-mono">{formatNaira(createdOrder.total)}</span>
                </div>
              </div>
            )}

            {/* WhatsApp Dispatch Button */}
            <div className="space-y-3 pt-2">
              <a
                href={orderWhatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm transition-all shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-2.5 text-center"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Send Order to Bichtech WhatsApp (08039197650)</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold border border-slate-700 flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Call {COMPANY_INFO.phone}</span>
                </a>
                <button
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold border border-slate-700"
                >
                  Return to Store
                </button>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
