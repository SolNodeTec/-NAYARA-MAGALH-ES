import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle, Sparkles } from 'lucide-react';
import { DOCTOR_INFO, getWhatsAppUrl } from '../data/siteData';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Especialidades', href: '#especialidades' },
    { name: 'Tratamentos', href: '#tratamentos' },
    { name: 'Atendimento', href: '#atendimento' },
    { name: 'Mentoria', href: '#mentoria' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <header
      id="header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF8F5]/95 backdrop-blur-md shadow-sm py-3 border-b border-[#E2C982]/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand */}
          <a href="#inicio" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-[#F3E9D7] border border-[#D8B86A]/50 flex items-center justify-center text-[#9E7A2E] font-serif font-bold text-xl group-hover:bg-[#E2C982] group-hover:text-white transition-all duration-300 shadow-sm">
              N
            </div>
            <div>
              <span className="block font-serif text-lg sm:text-xl font-bold tracking-wide text-[#2C221E] leading-tight group-hover:text-[#9E7A2E] transition-colors">
                DRA. NAYARA MAGALHÃES
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[11px] sm:text-xs tracking-wider uppercase text-[#7A6248] font-medium">
                  BIOMÉDICA ESTETA
                </span>
                <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-[#D8B86A]"></span>
                <span className="hidden sm:inline-block text-[10px] bg-[#F3E9D7] text-[#5C4933] px-1.5 py-0.5 rounded font-mono border border-[#E2C982]/30">
                  {DOCTOR_INFO.crbm}
                </span>
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase tracking-widest text-[#4A3B32] hover:text-[#9E7A2E] font-medium transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#D8B86A] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D8B86A] to-[#CFAE58] text-[#2C221E] font-medium text-xs uppercase tracking-wider hover:from-[#CFAE58] hover:to-[#B89542] hover:text-white transition-all duration-300 shadow-md shadow-[#D8B86A]/20 hover:shadow-lg hover:shadow-[#D8B86A]/30 transform hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4 text-[#2C221E] group-hover:text-white" />
              <span>Fale Comigo</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-[#F3E9D7] text-[#4A3B32] hover:text-[#2C221E] focus:outline-none border border-[#E2C982]/30"
            aria-label="Abrir Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF8F5] border-b border-[#E2C982]/30 px-4 pt-3 pb-6 shadow-xl animate-fadeIn">
          <div className="flex flex-col space-y-3 pt-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium uppercase tracking-wider text-[#3A2E2B] hover:text-[#9E7A2E] py-2 border-b border-[#F0E6D6]"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#D8B86A] text-[#2C221E] font-semibold text-xs uppercase tracking-wider shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Fale com a Dra. Nayara</span>
              </a>
            </div>
            <div className="text-center pt-2">
              <span className="text-xs text-[#7A6248] font-mono">
                {DOCTOR_INFO.crbm} • {DOCTOR_INFO.location}
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
