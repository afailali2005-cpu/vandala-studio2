import React from 'react';
import { Button } from './Button';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

export const Hero: React.FC = () => {
  const { ref: mainRef, isInView: mainInView } = useInViewAnimation();
  const { ref: sidebar1, isInView: sidebar1InView } = useInViewAnimation();
  const { ref: sidebar2, isInView: sidebar2InView } = useInViewAnimation();
  const { ref: sidebar3, isInView: sidebar3InView } = useInViewAnimation();

  return (
    <section className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Main Story - Left Column */}
        <div
          ref={mainRef}
          className={`${mainInView ? 'animate-fade-in-up' : 'opacity-0'}`}
        >
          <div className="font-mono text-xs text-vandala-red uppercase tracking-wider mb-6">
            VANDALA RISE · NEGOCIO DEL MES
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight mb-6 text-vandala-black">
            De cero a{' '}
            <span style={{ fontFamily: "'Playfair Display', serif" }}>
              tres veces
            </span>{' '}
            su tamaño en seis meses —{' '}
            <span style={{ fontFamily: "'Playfair Display', serif" }}>
              sin un euro de inversión
            </span>
          </h1>

          <p className="text-lg text-vandala-gray leading-relaxed mb-6">
            ROMO Drink pasó de vender en un mercado local a tener distribución en 45
            puntos de España. Todo con orgánico, contenido y una comunidad que empuja.
          </p>

          <div className="flex items-baseline gap-4 mb-8">
            <div className="text-7xl font-bold text-vandala-red" style={{ fontFamily: "'Playfair Display', serif" }}>
              3x
            </div>
            <div className="text-sm text-vandala-gray">
              Crecimiento en 6 meses
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <Button variant="primary" href="#historia">
              Leer la historia completa
            </Button>
            <Button variant="secondary" href="#rise">
              Ver todos los Rise
            </Button>
          </div>
        </div>

        {/* Sidebar Stories - Right Column */}
        <div className="flex flex-col gap-6">
          <a
            href="#"
            ref={sidebar1}
            className={`block p-6 bg-vandala-off-white rounded-lg hover:bg-vandala-soft-red transition-colors ${
              sidebar1InView ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: '0.1s' }}
          >
            <div className="font-mono text-xs text-vandala-red uppercase tracking-wider mb-3">
              RISE · MARZO 2026
            </div>
            <h3 className="text-xl font-semibold mb-2 text-vandala-black">
              Clarity Studio duplicó su facturación sin aumentar plantilla
            </h3>
            <div className="text-sm text-vandala-gray">Agencias · Barcelona</div>
          </a>

          <a
            href="#"
            ref={sidebar2}
            className={`block p-6 bg-vandala-off-white rounded-lg hover:bg-vandala-soft-red transition-colors ${
              sidebar2InView ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: '0.2s' }}
          >
            <div className="font-mono text-xs text-vandala-red uppercase tracking-wider mb-3">
              RISE · FEBRERO 2026
            </div>
            <h3 className="text-xl font-semibold mb-2 text-vandala-black">
              Verde Supply llegó a 50K MRR en su primer año
            </h3>
            <div className="text-sm text-vandala-gray">E-commerce · Madrid</div>
          </a>

          <a
            href="#"
            ref={sidebar3}
            className={`block p-6 bg-vandala-off-white rounded-lg hover:bg-vandala-soft-red transition-colors ${
              sidebar3InView ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: '0.3s' }}
          >
            <div className="font-mono text-xs text-vandala-red uppercase tracking-wider mb-3">
              VANDALA 100 · CONVOCATORIA
            </div>
            <h3 className="text-xl font-semibold mb-2 text-vandala-black">
              El ranking anual de los 100 negocios con más potencial
            </h3>
            <div className="text-sm text-vandala-gray">
              España + Latam · Septiembre 2026
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};
