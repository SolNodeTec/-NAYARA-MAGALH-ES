import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/siteData';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      {/* Label Badge */}
      <span className="hidden md:inline-block bg-[#FAF8F5] text-[#2C221E] px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-lg border border-[#D8B86A]/40 animate-pulse">
        Agendar Consulta
      </span>

      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 relative group border-2 border-white"
        aria-label="Fale conosco no WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
        
        {/* Glowing ring */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366]/40 blur-sm pointer-events-none group-hover:bg-[#25D366]/60 transition-colors"></span>
      </a>
    </div>
  );
};
