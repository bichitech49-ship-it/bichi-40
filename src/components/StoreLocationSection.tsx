import React from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  Navigation, 
  ExternalLink,
  MessageCircle,
  Laptop
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyInfo';
import { createWhatsAppUrl, getStoreVisitWhatsAppLink } from '../utils/whatsapp';

interface StoreLocationSectionProps {
  onOpenQuoteModal: () => void;
}

export const StoreLocationSection: React.FC<StoreLocationSectionProps> = ({
  onOpenQuoteModal,
}) => {
  const storeWhatsAppUrl = getStoreVisitWhatsAppLink();
  const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Er 9 Makama Road Unguwar Kanawa Kaduna Nigeria'
  )}`;

  return (
    <section id="store-location" className="py-12 sm:py-16 px-4 sm:px-6 bg-slate-950 border-t border-slate-800 text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5" />
            Physical Shop in Kaduna
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight font-['Space_Grotesk']">
            Visit Our Store at <span className="text-cyan-400">Er 9 Makama Road</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            We operate a physical showroom in Unguwar Kanawa, Kaduna. You can visit in person to power on, test hardware specifications, and pick up your gadgets with instant invoice and warranty receipts.
          </p>
        </div>

        {/* Grid: Details & Map Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            
            {/* Address Card */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Store Address</h4>
                  <div className="text-sm font-bold text-white leading-snug">
                    {COMPANY_INFO.address}
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-400 pl-11">
                Located along Makama Road, Unguwar Kanawa, Kaduna North. Easily accessible from Kawo, Malali, and Central Market.
              </p>
            </div>

            {/* Hours & Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Phone / WhatsApp */}
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold">
                  <Phone className="w-4 h-4" />
                  <span>Call / WhatsApp</span>
                </div>
                <div className="text-sm font-extrabold text-white">
                  {COMPANY_INFO.phone}
                </div>
                <div className="text-[11px] text-slate-400">
                  Direct line for quick inquiries & stock checks.
                </div>
              </div>

              {/* Email */}
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold">
                  <Mail className="w-4 h-4" />
                  <span>Email Inquiries</span>
                </div>
                <div className="text-xs font-bold text-white truncate" title={COMPANY_INFO.email}>
                  {COMPANY_INFO.email}
                </div>
                <div className="text-[11px] text-slate-400">
                  Corporate quotes & invoices.
                </div>
              </div>

            </div>

            {/* Working Hours */}
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-cyan-400 font-bold">
                <Clock className="w-4 h-4" />
                <span>Store Opening Hours</span>
              </div>
              <div className="space-y-1 text-slate-300">
                <div className="flex justify-between">
                  <span>Monday – Saturday:</span>
                  <span className="font-semibold text-white">8:30 AM – 7:30 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday:</span>
                  <span className="font-semibold text-white">1:00 PM – 6:00 PM</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={storeWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat Directions on WhatsApp</span>
              </a>

              <a
                href={googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 font-bold text-xs transition-colors flex items-center justify-center gap-2"
              >
                <Navigation className="w-4 h-4 text-cyan-400" />
                <span>Open in Google Maps</span>
              </a>
            </div>

          </div>

          {/* Right Column: Visual Map Simulation & Store Highlights */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
            
            {/* Interactive Map Visual Mockup */}
            <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl flex items-center justify-center p-6">
              
              {/* Schematic Map Grid Graphic */}
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#00B0FF_1px,transparent_1px)] [background-size:16px_16px]" />
              
              {/* Kaduna Location Card Overlay */}
              <div className="relative z-10 max-w-sm w-full bg-slate-950/90 backdrop-blur-md p-5 rounded-2xl border border-cyan-500/40 shadow-2xl text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-cyan-500/20 border border-cyan-400 text-cyan-400 flex items-center justify-center mx-auto animate-bounce">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-cyan-400">BICHTECH COMPUTERS & GADGETS</div>
                  <h3 className="text-base font-extrabold text-white mt-1">Er 9 Makama Road</h3>
                  <div className="text-xs text-slate-400">Unguwar Kanawa, Kaduna, Nigeria</div>
                </div>
                <div className="pt-2 border-t border-slate-800 flex justify-center gap-2 text-[11px]">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    ● Open Today
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                    Free Customer Parking
                  </span>
                </div>
              </div>

            </div>

            {/* Why Visit Bichtech Shop Reassurance */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs space-y-1">
                <div className="font-bold text-white flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Hands-on Testing</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Inspect battery health, screens, and specs with our technicians.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs space-y-1">
                <div className="font-bold text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Official Warranty</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Receive signed physical receipt and 6-12 months warranty doc.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs space-y-1">
                <div className="font-bold text-white flex items-center gap-1.5">
                  <Laptop className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Free Setup & Apps</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Free Windows/macOS setup, MS Office, and developer tools.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
