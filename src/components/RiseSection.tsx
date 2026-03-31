import React from 'react';
import { ArrowUp, ArrowRight } from 'lucide-react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

const riseBusinesses = [
  {
    name: 'ROMO Drink',
    category: 'Bebidas',
    location: 'Valencia',
    stat: '3x',
    statLabel: 'Crecimiento en 6 meses',
    date: 'Marzo 2026',
  },
  {
    name: 'Clarity Studio',
    category: 'Agencias',
    location: 'Barcelona',
    stat: '+200%',
    statLabel: 'Ventas recurrentes',
    date: 'Marzo 2026',
  },
  {
    name: 'Verde Supply',
    category: 'E-commerce',
    location: 'Madrid',
    stat: '50K',
    statLabel: 'MRR en primer año',
    date: 'Febrero 2026',
  },
];

export const RiseSection: React.FC = () => {
  const { ref: headerRef, isInView: headerInView } = useInViewAnimation();
  const { ref: card1, isInView: card1InView } = useInViewAnimation();
  const { ref: card2, isInView: card2InView } = useInViewAnimation();
  const { ref: card3, isInView: card3InView } = useInViewAnimation();

  const cardRefs = [card1, card2, card3];
  const cardInViews = [card1InView, card2InView, card3InView];

  return (
    <section id="rise" className="max-w-7xl mx-auto px-6 py-16 md:py-24">
      <div
        ref={headerRef}
        className={`flex items-center justify-between mb-12 ${
          headerInView ? 'animate-fade-in-up' : 'opacity-0'
        }`}
      >
        <div className="font-mono text-xs text-vandala-red uppercase tracking-wider">
          VANDALA RISE · VALIDADOS ESTE MES
        </div>
        <a
          href="#"
          className="flex items-center gap-2 text-sm font-medium text-vandala-black hover:text-vandala-red transition-colors"
        >
          Ver todos
          <ArrowRight size={16} />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {riseBusinesses.map((business, index) => (
          <article
            key={index}
            ref={cardRefs[index]}
            className={`bg-white border border-gray-200 rounded-lg p-6 hover:border-vandala-red transition-colors ${
              cardInViews[index] ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-start justify-between mb-4">
              <h3
                className="text-2xl font-semibold text-vandala-black"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {business.name}
              </h3>
              <div className="flex items-center gap-1 bg-vandala-red text-white px-2 py-1 rounded-full text-xs font-mono">
                <ArrowUp size={10} />
                <span>Rise</span>
              </div>
            </div>

            <div className="text-sm text-vandala-gray mb-6">
              {business.category} · {business.location}
            </div>

            <div className="mb-4">
              <div
                className="text-5xl font-bold text-vandala-black mb-1"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {business.stat}
              </div>
              <div className="text-sm text-vandala-gray">{business.statLabel}</div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="text-xs text-vandala-gray">{business.date}</div>
              <a
                href="#"
                className="text-sm font-medium text-vandala-black hover:text-vandala-red transition-colors flex items-center gap-1"
              >
                Ver historia
                <ArrowRight size={14} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
