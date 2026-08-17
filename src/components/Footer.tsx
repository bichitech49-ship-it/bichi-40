import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  Truck, 
  CheckCircle2, 
  Send, 
  ExternalLink,
  Heart
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyInfo';
import { Category } from '../types';
import { createWhatsAppUrl } from '../utils/whatsapp';

interface FooterProps {
  onSelectCategory: (cat: Category) => void;
  onOpenStoreInfo: () => void;
  onOpenQuoteModal: () => void;
  onShowToast: (msg: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onOpenStoreInfo,
  onOpenQuoteModal,
  onShowToast,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    onShowToast(`Thank you! ${newsletterEmail} subscribed for Kaduna gadget deals.`);
    setNewsletterEmail('');
  };

  const whatsappDirect = createWhatsAppUrl(
    `Hello Bichtech! 👋 I visited your website and would like to inquire about your computer products.`
  );

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-xs">
      
      {/* Top Value Banner */}
      <div className="border-b border-slate-800/80 py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex-shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Physical Store Kaduna</h4>
              <p className="text-slate-400 text-xs mt-0.5">{COMPANY_INFO.address}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex-shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Kaduna Fast Delivery</h4>
              <p className="text-slate-400 text-xs mt-0.5">Same-day delivery across Kaduna metropolis</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Hardware Warranty</h4>
              <p className="text-slate-400 text-xs mt-0.5">6 to 12 months tested warranty coverage</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex-shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Direct WhatsApp & Call</h4>
              <p className="text-slate-400 text-xs mt-0.5">{COMPANY_INFO.phone} (Always active)</p>
            </div>
          </div>

        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold text-white font-['Space_Grotesk']">
                BICH<span className="text-cyan-400">TECH</span>
              </span>
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                Kaduna Hub
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Your most trusted plug for brand new and certified UK used computers, MacBooks, laptops, gaming systems, smartphones, and genuine tech accessories in Kaduna, Nigeria.
            </p>
            <div className="space-y-2 pt-1 text-slate-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>{COMPANY_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-cyan-400 font-bold">
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-cyan-400">
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Popular Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider font-mono">
              Gadget Categories
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onSelectCategory('laptops')} className="hover:text-cyan-400 transition-colors">
                  • HP & Dell Business Laptops
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('macbooks')} className="hover:text-cyan-400 transition-colors">
                  • Apple MacBooks (M1, M2, M3 & Intel)
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('gaming')} className="hover:text-cyan-400 transition-colors">
                  • Gaming Rigs & RTX Laptops
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('smartphones')} className="hover:text-cyan-400 transition-colors">
                  • iPhones & Samsung Galaxy Flagships
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('storage_power')} className="hover:text-cyan-400 transition-colors">
                  • High-Capacity PowerBanks & SSDs
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('accessories')} className="hover:text-cyan-400 transition-colors">
                  • Docks, Chargers & Keyboards
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Services & Support */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider font-mono">
              Services & Trust
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={onOpenStoreInfo} className="hover:text-cyan-400 transition-colors">
                  • Makama Rd Store Hours
                </button>
              </li>
              <li>
                <button onClick={onOpenQuoteModal} className="hover:text-cyan-400 transition-colors">
                  • Custom PC / Laptop Quote
                </button>
              </li>
              <li>
                <a href={whatsappDirect} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
                  • WhatsApp Tech Support
                </a>
              </li>
              <li>
                <span className="text-slate-400">
                  • Hardware Warranty Policy
                </span>
              </li>
              <li>
                <span className="text-slate-400">
                  • Kaduna Store Pickup Points
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Kaduna Deals Newsletter */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider font-mono">
              Kaduna Tech Updates
            </h4>
            <p className="text-slate-400 text-xs leading-relaxed">
              Get notified when new containers of UK pristine laptops and fresh tech gadgets land at our Makama Road store.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <input
                type="email"
                required
                placeholder="Enter your email..."
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 outline-none"
              />
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors flex items-center justify-center gap-2"
              >
                <span>Subscribe for Kaduna Price Drops</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Sub-bar */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} <strong>{COMPANY_INFO.name}</strong> ({COMPANY_INFO.legalName}). All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>📍 Er 9 Makama Road, Unguwar Kanawa, Kaduna</span>
            <span>•</span>
            <span>📞 08039197650</span>
          </div>
        </div>

      </div>

    </footer>
  );
};
