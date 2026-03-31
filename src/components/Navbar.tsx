import React, { useState } from 'react';
import { Button } from './Button';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white border-b border-gray-200 sticky top-[36px] z-40">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <div className="w-8 h-8 bg-vandala-red rounded-full flex items-center justify-center text-white font-bold text-sm">
            V
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-sm tracking-wide text-vandala-black">
              VANDALA
            </span>
            <span className="font-medium text-xs tracking-wide text-vandala-gray">
              STUDIO
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <a
            href="#rise"
            className="text-sm font-medium text-vandala-black hover:text-vandala-red transition-colors"
          >
            Vandala Rise
          </a>
          <a
            href="#vandala-100"
            className="text-sm font-medium text-vandala-black hover:text-vandala-red transition-colors"
          >
            Vandala 100
          </a>
          <a
            href="#criterio"
            className="text-sm font-medium text-vandala-black hover:text-vandala-red transition-colors"
          >
            Criterio
          </a>
          <a
            href="#servicios"
            className="text-sm font-medium text-vandala-black hover:text-vandala-red transition-colors"
          >
            Servicios
          </a>
          <a
            href="#newsletter"
            className="text-sm font-medium text-vandala-black hover:text-vandala-red transition-colors"
          >
            Newsletter
          </a>
          <Button variant="primary" href="#postular">
            Postular negocio
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-vandala-black"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="flex flex-col px-6 py-4 gap-4">
            <a
              href="#rise"
              className="text-sm font-medium text-vandala-black hover:text-vandala-red transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Vandala Rise
            </a>
            <a
              href="#vandala-100"
              className="text-sm font-medium text-vandala-black hover:text-vandala-red transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Vandala 100
            </a>
            <a
              href="#criterio"
              className="text-sm font-medium text-vandala-black hover:text-vandala-red transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Criterio
            </a>
            <a
              href="#servicios"
              className="text-sm font-medium text-vandala-black hover:text-vandala-red transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Servicios
            </a>
            <a
              href="#newsletter"
              className="text-sm font-medium text-vandala-black hover:text-vandala-red transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Newsletter
            </a>
            <Button variant="primary" href="#postular">
              Postular negocio
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};
