import React from 'react';
import { Instagram, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-vandala-black text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Logo */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-vandala-red rounded-full flex items-center justify-center text-white font-bold text-sm">
                V
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-sm tracking-wide">VANDALA</span>
                <span className="font-medium text-xs tracking-wide opacity-60">
                  STUDIO
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Sellos */}
          <div>
            <h4 className="font-semibold text-sm mb-4 opacity-60 uppercase tracking-wider">
              Sellos
            </h4>
            <nav className="flex flex-col gap-3">
              <a
                href="#rise"
                className="text-sm hover:text-vandala-red transition-colors"
              >
                Vandala Rise
              </a>
              <a
                href="#vandala-100"
                className="text-sm hover:text-vandala-red transition-colors"
              >
                Vandala 100
              </a>
              <a
                href="#postular"
                className="text-sm hover:text-vandala-red transition-colors"
              >
                Postular negocio
              </a>
            </nav>
          </div>

          {/* Column 3: Contenido */}
          <div>
            <h4 className="font-semibold text-sm mb-4 opacity-60 uppercase tracking-wider">
              Contenido
            </h4>
            <nav className="flex flex-col gap-3">
              <a
                href="#criterio"
                className="text-sm hover:text-vandala-red transition-colors"
              >
                Criterio
              </a>
              <a
                href="#servicios"
                className="text-sm hover:text-vandala-red transition-colors"
              >
                Servicios
              </a>
              <a
                href="#newsletter"
                className="text-sm hover:text-vandala-red transition-colors"
              >
                Newsletter
              </a>
            </nav>
          </div>

          {/* Column 4: Social */}
          <div>
            <h4 className="font-semibold text-sm mb-4 opacity-60 uppercase tracking-wider">
              Síguenos
            </h4>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/vandalastudio"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-vandala-red transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://linkedin.com/company/vandalastudio"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-vandala-red transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://tiktok.com/@vandalastudio"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-vandala-red transition-colors text-xs font-bold"
                aria-label="TikTok"
              >
                TT
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-white border-opacity-10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm opacity-60">
            © 2026 Vandala Studio. Todos los derechos reservados.
          </div>
          <div className="text-sm font-medium">Diseñado para los que suben.</div>
        </div>
      </div>
    </footer>
  );
};
