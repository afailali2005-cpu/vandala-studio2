import React from 'react';
import { Button } from './Button';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

export const Vandala100Strip: React.FC = () => {
  const { ref, isInView } = useInViewAnimation();

  return (
    <section
      id="vandala-100"
      className="bg-vandala-black text-white py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={ref}
          className={`${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Left: Big 100 Number */}
            <div className="flex flex-col items-center lg:items-start">
              <div
                className="text-9xl font-bold leading-none"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                100
              </div>
              <div className="font-mono text-sm tracking-widest opacity-60">
                VANDALA
              </div>
            </div>

            {/* Divider */}
            <div className="hidden lg:block w-px h-32 bg-white opacity-20"></div>

            {/* Middle: Description */}
            <div className="flex-1 text-center lg:text-left">
              <p className="text-2xl md:text-3xl font-medium mb-3">
                El ranking anual de los 100 negocios emergentes con más potencial.
              </p>
              <p className="text-lg opacity-70">
                Convocatoria abierta cada septiembre.
              </p>
            </div>

            {/* Right: Stats */}
            <div className="flex gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                  100
                </div>
                <div className="text-sm opacity-60">Negocios seleccionados</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                  1x
                </div>
                <div className="text-sm opacity-60">Al año</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                  ES+LAT
                </div>
                <div className="text-sm opacity-60">Alcance</div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button
              variant="secondary"
              href="#vandala-100"
              className="!bg-transparent !text-white border-2 border-white hover:!bg-white hover:!text-vandala-black"
            >
              Saber más sobre el Vandala 100
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
