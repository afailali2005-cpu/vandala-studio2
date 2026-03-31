import React from 'react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

const mainArticle = {
  tag: 'ESCALA · ANÁLISIS',
  title: 'Por qué los negocios que crecen sin inversión tienen ventaja competitiva',
  excerpt:
    'La mayoría de startups persigue inversión. Pero los negocios que aprenden a crecer con sus propios recursos construyen músculo financiero que los fondos no pueden comprar.',
  author: 'Por Vandala Studio · 8 min lectura',
};

const secondaryArticles = [
  {
    tag: 'TENDENCIAS',
    title: 'El contenido orgánico vuelve a funcionar en 2026',
    readTime: '4 min lectura',
  },
  {
    tag: 'HERRAMIENTAS',
    title: 'Stack tech de un negocio que factura 100K sin equipo técnico',
    readTime: '6 min lectura',
  },
  {
    tag: 'CASO DE ESTUDIO',
    title: 'Cómo Verde Supply construyó comunidad antes que producto',
    readTime: '5 min lectura',
  },
  {
    tag: 'ESTRATEGIA',
    title: 'La métrica que todos los fundadores ignoran hasta que es tarde',
    readTime: '7 min lectura',
  },
];

export const EditorialSection: React.FC = () => {
  const { ref: headerRef, isInView: headerInView } = useInViewAnimation();
  const { ref: mainRef, isInView: mainInView } = useInViewAnimation();

  return (
    <section id="criterio" className="bg-vandala-off-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={headerRef}
          className={`mb-12 ${headerInView ? 'animate-fade-in-up' : 'opacity-0'}`}
        >
          <div className="font-mono text-xs text-vandala-red uppercase tracking-wider">
            CRITERIO VANDALA · ESCALA E IDEAS
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Article */}
          <article
            ref={mainRef}
            className={`lg:col-span-2 bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow ${
              mainInView ? 'animate-fade-in-up' : 'opacity-0'
            }`}
          >
            <div className="aspect-video bg-vandala-soft-red flex items-center justify-center text-vandala-gray text-sm">
              Imagen: Análisis de escala
            </div>
            <div className="p-8">
              <div className="font-mono text-xs text-vandala-red uppercase tracking-wider mb-4">
                {mainArticle.tag}
              </div>
              <h2 className="text-3xl font-semibold mb-4 text-vandala-black leading-tight">
                {mainArticle.title}
              </h2>
              <p className="text-vandala-gray leading-relaxed mb-4">
                {mainArticle.excerpt}
              </p>
              <div className="text-sm text-vandala-gray">{mainArticle.author}</div>
            </div>
          </article>

          {/* Secondary Articles */}
          <div className="flex flex-col gap-6">
            {secondaryArticles.map((article, index) => {
              const { ref, isInView } = useInViewAnimation();
              return (
                <article
                  key={index}
                  ref={ref}
                  className={`bg-white p-6 rounded-lg hover:shadow-md transition-shadow ${
                    isInView ? 'animate-fade-in-up' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${(index + 1) * 0.1}s` }}
                >
                  <div className="font-mono text-xs text-vandala-red uppercase tracking-wider mb-3">
                    {article.tag}
                  </div>
                  <h3 className="text-lg font-semibold mb-3 text-vandala-black leading-snug">
                    {article.title}
                  </h3>
                  <div className="text-sm text-vandala-gray">{article.readTime}</div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
