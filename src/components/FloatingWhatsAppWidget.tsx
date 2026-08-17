import React, { useState } from 'react';
import { 
  MessageCircle, 
  X, 
  Send, 
  Sparkles, 
  MapPin, 
  Phone, 
  CheckCircle2 
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyInfo';
import { createWhatsAppUrl } from '../utils/whatsapp';

export const FloatingWhatsAppWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const quickPrompts = [
    'What laptops do you have in stock under ₦350,000?',
    'I want to visit your Makama Road Kaduna shop today.',
    'Do you have MacBooks or HP EliteBook in stock?',
    'How does Kaduna same-day doorstep delivery work?',
  ];

  const handleSendPrompt = (promptText: string) => {
    const url = createWhatsAppUrl(`Hello Bichtech! 👋 ${promptText}`);
    window.open(url, '_blank');
  };

  const handleSendCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customMsg.trim()) return;
    const url = createWhatsAppUrl(`Hello Bichtech Kaduna! 👋 ${customMsg}`);
    window.open(url, '_blank');
    setCustomMsg('');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Pop-up Mini Chat Card */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-88 bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden animate-slide-up text-white">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-700 to-teal-800 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-white">
                  BT
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-emerald-800 rounded-full"></span>
              </div>
              <div>
                <h4 className="font-bold text-sm leading-tight">Bichtech Sales & Support</h4>
                <p className="text-[11px] text-emerald-100 flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse"></span>
                  Active at Makama Rd Kaduna
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full hover:bg-white/10 text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 space-y-3 bg-slate-950/60 max-h-72 overflow-y-auto text-xs">
            
            {/* Store Greeting Bubble */}
            <div className="bg-slate-800 p-3 rounded-2xl rounded-tl-sm border border-slate-700 space-y-1.5 text-slate-200">
              <p className="font-medium">
                Welcome to <strong>Bichtech Computers</strong>! 💻
              </p>
              <p className="text-[11px] text-slate-400">
                Visit us at <em>{COMPANY_INFO.shortAddress}</em> or chat with our sales team directly for instant pricing & photos.
              </p>
            </div>

            {/* Quick Prompt Buttons */}
            <div className="space-y-1.5 pt-1">
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                Frequent Questions:
              </div>
              {quickPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendPrompt(prompt)}
                  className="w-full text-left p-2 rounded-xl bg-slate-900 hover:bg-emerald-950/40 hover:text-emerald-300 border border-slate-800 hover:border-emerald-500/30 transition-all text-[11px] text-slate-300 font-medium"
                >
                  💬 {prompt}
                </button>
              ))}
            </div>

          </div>

          {/* Footer Input */}
          <form onSubmit={handleSendCustom} className="p-3 bg-slate-900 border-t border-slate-800 flex gap-2">
            <input
              type="text"
              placeholder="Type a message to WhatsApp..."
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              className="flex-1 bg-slate-800 text-white px-3 py-2 rounded-xl border border-slate-700 text-xs placeholder-slate-500 focus:border-emerald-400 outline-none"
            />
            <button
              type="submit"
              className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
              title="Send to WhatsApp"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

      {/* Main Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-2xl shadow-emerald-600/40 transition-all transform hover:scale-105 active:scale-95"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-300 border-2 border-emerald-700"></span>
        </span>
        <MessageCircle className="w-5 h-5 flex-shrink-0" />
        <span className="hidden sm:inline font-extrabold tracking-wide">WhatsApp Us ({COMPANY_INFO.whatsappFormatted})</span>
        <span className="sm:hidden font-extrabold">WhatsApp</span>
      </button>
    </div>
  );
};
