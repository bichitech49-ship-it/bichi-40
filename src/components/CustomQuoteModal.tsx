import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Laptop, 
  Send, 
  CheckCircle2, 
  ExternalLink,
  MessageCircle
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyInfo';
import { getCustomQuoteWhatsAppLink } from '../utils/whatsapp';

interface CustomQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CustomQuoteModal: React.FC<CustomQuoteModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [itemType, setItemType] = useState('Laptop (HP / Dell / Lenovo)');
  const [budget, setBudget] = useState('₦250,000 - ₦450,000');
  const [usagePurpose, setUsagePurpose] = useState('Programming & Coding');
  const [desiredSpecs, setDesiredSpecs] = useState('Core i7, 16GB RAM, 512GB SSD');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const quoteWhatsAppUrl = getCustomQuoteWhatsAppLink(
    itemType,
    budget,
    usagePurpose,
    desiredSpecs,
    customerName || 'Customer'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div 
        className="relative w-full max-w-lg bg-slate-900 border border-slate-700/80 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden my-6 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white font-['Space_Grotesk']">
                Request Custom Tech Quote
              </h2>
              <p className="text-xs text-slate-400">
                Get best laptop recommendation matching your budget
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 text-xs">
            
            <div>
              <label className="text-slate-300 font-bold block mb-1">Your Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Usman Bello"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:border-cyan-400 outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-slate-300 font-bold block mb-1">Gadget Type</label>
                <select
                  value={itemType}
                  onChange={(e) => setItemType(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white outline-none cursor-pointer"
                >
                  <option value="Laptop (HP / Dell / Lenovo)">Laptop (HP / Dell / Lenovo)</option>
                  <option value="Apple MacBook">Apple MacBook</option>
                  <option value="Gaming Laptop / Desktop Rig">Gaming Laptop / Desktop Rig</option>
                  <option value="Smartphone (iPhone / Samsung)">Smartphone (iPhone / Samsung)</option>
                  <option value="Office All-in-One PC">Office All-in-One PC</option>
                  <option value="Storage / Power / Accessories">Storage / Power / Accessories</option>
                </select>
              </div>

              <div>
                <label className="text-slate-300 font-bold block mb-1">Budget Range</label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white outline-none cursor-pointer"
                >
                  <option value="Under ₦200,000">Under ₦200,000</option>
                  <option value="₦200,000 - ₦350,000">₦200,000 - ₦350,000</option>
                  <option value="₦350,000 - ₦600,000">₦350,000 - ₦600,000</option>
                  <option value="₦600,000 - ₦1,000,000">₦600,000 - ₦1,000,000</option>
                  <option value="Above ₦1,000,000 (High-End)">Above ₦1,000,000 (High-End)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-slate-300 font-bold block mb-1">Primary Usage Purpose</label>
              <select
                value={usagePurpose}
                onChange={(e) => setUsagePurpose(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white outline-none cursor-pointer"
              >
                <option value="Software Development & Coding">Software Development & Coding</option>
                <option value="Graphic Design, Video Editing & 3D">Graphic Design, Video Editing & 3D</option>
                <option value="Heavy Gaming & Streaming">Heavy Gaming & Streaming</option>
                <option value="Student / Academic Research & Projects">Student / Academic Research & Projects</option>
                <option value="Corporate Office & Accounting">Corporate Office & Accounting</option>
                <option value="Daily Browsing & Media">Daily Browsing & Media</option>
              </select>
            </div>

            <div>
              <label className="text-slate-300 font-bold block mb-1">Specific Specs or Preferences</label>
              <textarea
                rows={2}
                placeholder="e.g. Must have backlit keyboard, at least 16GB RAM, good battery for Kaduna light..."
                value={desiredSpecs}
                onChange={(e) => setDesiredSpecs(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-white placeholder-slate-500 focus:border-cyan-400 outline-none resize-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs transition-all shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2"
              >
                <span>Generate Quote & Chat with Technician</span>
                <Send className="w-4 h-4" />
              </button>
            </div>

          </form>
        ) : (
          <div className="p-6 sm:p-8 space-y-5 text-center text-xs">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-base font-extrabold text-white">
                Quote Parameters Prepared!
              </h3>
              <p className="text-slate-400 mt-1">
                Click below to send your exact requirements directly to Bichtech's lead technician at Er 9 Makama Road Kaduna on WhatsApp for live price options and photos.
              </p>
            </div>

            <a
              href={quoteWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm transition-all shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Launch Quote on WhatsApp (08039197650)</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <button
              onClick={() => setSubmitted(false)}
              className="text-slate-400 hover:text-white underline text-xs pt-1"
            >
              ← Edit requirements
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
