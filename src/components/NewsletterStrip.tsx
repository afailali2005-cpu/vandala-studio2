import React, { useState } from 'react';
import { Button } from './Button';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

export const NewsletterStrip: React.FC = () => {
  const { ref, isInView } = useInViewAnimation();
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
    // Add newsletter signup logic here
  };

  return (
    <section
      id="newsletter"
      className="bg-vandala-off-white py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
            isInView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          {/* Left: Text */}
          <div>
            <div className="font-mono text-xs text-vandala-red uppercase tracking-wider mb-4">
              THE RISE REPORT
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold mb-4 text-vandala-black">
              Los negocios que escalan, en tu bandeja
            </h2>
            <p className="text-lg text-vandala-gray leading-relaxed">
              Cada dos semanas: un negocio validado, una lección, una tendencia. Sin
              relleno.
            </p>
          </div>

          {/* Right: Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  required
                  className="flex-1 px-6 py-3 rounded-full border border-gray-300 focus:outline-none focus:border-vandala-red transition-colors text-sm"
                />
                <Button variant="primary" onClick={() => {}}>
                  Suscribirme gratis
                </Button>
              </div>
              <p className="text-sm text-vandala-gray text-center sm:text-left">
                1.200+ fundadores ya lo leen
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
