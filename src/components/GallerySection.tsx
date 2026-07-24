import React, { useState } from 'react';
import { Sparkles, Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/siteData';
import { GalleryItem } from '../types';

export const GallerySection: React.FC = () => {
  const [activeImage, setActiveImage] = useState<GalleryItem | null>(null);

  return (
    <section id="galeria" className="py-20 md:py-28 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3E9D7] border border-[#D8B86A]/40 text-xs font-medium text-[#7A5B1E] uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D8B86A]" />
            <span>Experiência Visual</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2C221E] leading-tight">
            Nossos Ambientes & Momentos
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5A4A40]">
            Acolhimento, sofisticação e precisão técnica refletidos em cada detalhe do atendimento biomédico.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveImage(item)}
              className="group relative rounded-2xl overflow-hidden cursor-pointer border border-[#E2C982]/30 bg-white shadow-sm hover:shadow-xl transition-all duration-300 h-72"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C221E]/80 via-[#2C221E]/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>

              {/* Expand Icon */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-[#2C221E] opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                <Maximize2 className="w-4 h-4" />
              </div>

              {/* Text Info */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] uppercase tracking-widest text-[#E2C982] font-semibold block mb-0.5">
                  {item.category}
                </span>
                <h3 className="font-serif text-lg font-bold text-white">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="text-xs text-white/80 mt-1 line-clamp-1">
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#FAF8F5] rounded-3xl overflow-hidden shadow-2xl border border-[#D8B86A]/40"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/80 text-[#2C221E] hover:bg-white transition-colors z-10"
              aria-label="Fechar"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="max-h-[75vh] bg-black flex items-center justify-center overflow-hidden">
              <img
                src={activeImage.imageUrl}
                alt={activeImage.title}
                className="max-h-[75vh] w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-6 bg-white border-t border-[#E2C982]/30">
              <span className="text-xs font-bold uppercase tracking-wider text-[#9E7A2E]">
                {activeImage.category}
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#2C221E] mt-1">
                {activeImage.title}
              </h3>
              {activeImage.description && (
                <p className="text-sm text-[#5A4A40] mt-2">
                  {activeImage.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
