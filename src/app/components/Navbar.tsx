import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-emerald-950/95 backdrop-blur-sm text-white z-50 shadow-lg border-b border-emerald-900">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold text-amber-400">NUTRIXFUEL</h1>
            <span className="hidden xs:inline text-xs text-emerald-300 border-l border-emerald-800 pl-2">Est. 2021</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4 lg:gap-8">
            <a href="#" className="text-sm lg:text-base hover:text-amber-400 transition-colors">Home</a>
            <a href="#products" className="text-sm lg:text-base hover:text-amber-400 transition-colors">Products</a>
            <a href="#benefits" className="text-sm lg:text-base hover:text-amber-400 transition-colors">Benefits</a>
            <a href="#feedback" className="text-sm lg:text-base hover:text-amber-400 transition-colors">Feedback</a>
            <a href="#about" className="text-sm lg:text-base hover:text-amber-400 transition-colors">About</a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-emerald-50 hover:text-amber-400 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${mobileMenuOpen ? 'max-h-64 pb-6' : 'max-h-0'}`}>
          <div className="flex flex-col gap-4 border-t border-emerald-900 pt-4">
            <a href="#" className="hover:text-amber-400 transition-colors" onClick={() => setMobileMenuOpen(false)}>Home</a>
            <a href="#products" className="hover:text-amber-400 transition-colors" onClick={() => setMobileMenuOpen(false)}>Products</a>
            <a href="#benefits" className="hover:text-amber-400 transition-colors" onClick={() => setMobileMenuOpen(false)}>Benefits</a>
            <a href="#feedback" className="hover:text-amber-400 transition-colors" onClick={() => setMobileMenuOpen(false)}>Feedback</a>
            <a href="#about" className="hover:text-amber-400 transition-colors" onClick={() => setMobileMenuOpen(false)}>About</a>
          </div>
        </div>
      </nav>
    </header>
  );
}
