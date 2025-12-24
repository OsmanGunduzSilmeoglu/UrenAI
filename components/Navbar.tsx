
import React, { useState, useEffect } from 'react';
import { Menu, X, Leaf } from 'lucide-react';

interface NavbarProps {
  onLogin: () => void;
  onSignUp: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onLogin, onSignUp }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Threshold adjusted from 20 to 100 for a more delayed opacity change
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      window.scrollTo({
        top: element.offsetTop - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[90] transition-all duration-500 ${scrolled ? 'glass py-4' : 'bg-transparent py-7'}`}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="bg-emerald-600 p-2.5 rounded-xl text-white shadow-lg transition-transform group-hover:scale-110">
              <Leaf size={24} />
            </div>
            <span className={`text-2xl font-black tracking-tighter uppercase transition-colors ${scrolled ? 'text-slate-900' : 'text-white'}`}>UREN <span className="text-emerald-600">AI</span></span>
          </div>

          <div className="hidden md:flex items-center bg-white/5 px-7 py-2.5 rounded-full backdrop-blur-lg border border-white/20">
            <div className="flex items-center gap-12">
              <button onClick={() => scrollToSection('features')} className={`text-base font-bold transition-colors ${scrolled ? 'text-slate-600 hover:text-slate-900' : 'text-emerald-50 hover:text-white'}`}>Özellikler</button>
              <button onClick={() => scrollToSection('stats')} className={`text-base font-bold transition-colors ${scrolled ? 'text-slate-600 hover:text-slate-900' : 'text-emerald-50 hover:text-white'}`}>Başarı</button>
              <button onClick={() => scrollToSection('pricing')} className={`text-base font-bold transition-colors ${scrolled ? 'text-slate-600 hover:text-slate-900' : 'text-emerald-50 hover:text-white'}`}>Fiyatlar</button>
              <button onClick={() => scrollToSection('blog')} className={`text-base font-bold transition-colors ${scrolled ? 'text-slate-600 hover:text-slate-900' : 'text-emerald-50 hover:text-white'}`}>Blog</button>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-7">
            <button onClick={onLogin} className={`text-base font-bold transition-colors ${scrolled ? 'text-slate-600 hover:text-slate-900' : 'text-white/80 hover:text-white'}`}>Giriş</button>
            <button
              onClick={onSignUp}
              className={`px-7 py-3 rounded-full text-base font-bold transition-all shadow-lg apple-button ${scrolled ? 'bg-slate-900 text-white hover:bg-slate-800' : 'bg-white text-slate-900 hover:bg-emerald-50'}`}
            >
              Kaydol
            </button>
          </div>

          <button className={`${scrolled ? 'text-slate-900' : 'text-white'} md:hidden`} onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={34} /> : <Menu size={34} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden glass absolute top-full left-0 right-0 p-8 border-t border-slate-100 shadow-2xl animate-in slide-in-from-top-2">
          <div className="flex flex-col gap-6">
            <button onClick={() => scrollToSection('features')} className="text-2xl font-bold text-slate-900">Özellikler</button>
            <button onClick={() => scrollToSection('stats')} className="text-2xl font-bold text-slate-900">Başarı</button>
            <button onClick={() => scrollToSection('pricing')} className="text-2xl font-bold text-slate-900">Fiyatlar</button>
            <button onClick={() => scrollToSection('blog')} className="text-2xl font-bold text-slate-900">Blog</button>
            <div className="h-px bg-slate-100 my-2"></div>
            <button onClick={onLogin} className="text-xl font-bold text-slate-500">Giriş Yap</button>
            <button onClick={onSignUp} className="bg-emerald-600 text-white w-full py-4 rounded-2xl font-bold shadow-xl">Hemen Başla</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
