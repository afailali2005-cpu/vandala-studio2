import React from 'react';

const tickerItems = [
  {
    label: '↑ RISE',
    name: 'ROMO Drink',
    month: 'validado marzo',
    stat: '3x crecimiento en 6 meses',
  },
  {
    label: '↑ RISE',
    name: 'Clarity Studio',
    month: 'validado marzo',
    stat: '+200% ventas recurrentes',
  },
  {
    label: '↑ RISE',
    name: 'Verde Supply',
    month: 'validado febrero',
    stat: 'De 0 a 50K MRR',
  },
  {
    label: '↑ RISE',
    name: 'Planta Studio',
    month: 'validado febrero',
    stat: '+150% engagement',
  },
];

export const Ticker: React.FC = () => {
  return (
    <div className="w-full bg-vandala-red text-white py-2 overflow-hidden sticky top-0 z-50">
      <div className="flex animate-marquee md:animate-marquee hover:pause-animation">
        {/* First set */}
        {tickerItems.map((item, index) => (
          <div
            key={`first-${index}`}
            className="flex items-center gap-2 px-6 font-mono text-xs whitespace-nowrap"
          >
            <span className="font-semibold">{item.label}</span>
            <span className="opacity-50">·</span>
            <span className="font-medium">{item.name}</span>
            <span className="opacity-50">·</span>
            <span>{item.month}</span>
            <span className="opacity-50">·</span>
            <span>{item.stat}</span>
          </div>
        ))}
        {/* Duplicate set for seamless loop */}
        {tickerItems.map((item, index) => (
          <div
            key={`second-${index}`}
            className="flex items-center gap-2 px-6 font-mono text-xs whitespace-nowrap"
          >
            <span className="font-semibold">{item.label}</span>
            <span className="opacity-50">·</span>
            <span className="font-medium">{item.name}</span>
            <span className="opacity-50">·</span>
            <span>{item.month}</span>
            <span className="opacity-50">·</span>
            <span>{item.stat}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
