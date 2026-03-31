# Vandala Studio - Landing Page

Plataforma editorial para negocios emergentes. Single-page React app construida con Vite, TypeScript y Tailwind CSS.

## 🎨 Características

- **Ticker superior infinito** - Marquesina con negocios validados
- **Navegación sticky** - Navbar con menú móvil responsive
- **Hero asimétrico** - Layout editorial de dos columnas
- **Sección Rise** - Grid de 3 columnas con tarjetas de negocios
- **Contenido editorial** - Sección Criterio con artículos
- **Vandala 100 Strip** - Banner destacado en fondo negro
- **Newsletter** - Formulario de suscripción
- **Footer completo** - Con enlaces y redes sociales
- **Animaciones IntersectionObserver** - Fade-in al hacer scroll
- **Totalmente responsive** - Mobile-first design

## 🚀 Desarrollo

```bash
# Instalar dependencias
npm install

# Ejecutar servidor de desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## 🎨 Paleta de Colores

- **Vandala Red**: `#A7243C` - Color principal de marca
- **Vandala Red Dark**: `#861C30` - Hover states
- **Vandala Soft Red**: `#F9EAED` - Fondos suaves
- **Vandala Black**: `#111111` - Texto principal
- **Vandala Off-White**: `#F5F5F3` - Fondos secundarios
- **Vandala Gray**: `#888780` - Texto secundario

## 📝 Tipografía

- **DM Sans** - Fuente principal (400, 500, 600, 700)
- **Playfair Display** - Serif para énfasis y headlines
- **DM Mono** - Monospace para labels y tags

## 🧩 Estructura de Componentes

```
src/
├── components/
│   ├── Button.tsx              # Botón reutilizable (3 variantes)
│   ├── Ticker.tsx              # Marquesina superior
│   ├── Navbar.tsx              # Navegación con menú móvil
│   ├── Hero.tsx                # Hero de dos columnas
│   ├── RiseSection.tsx         # Grid de negocios Rise
│   ├── EditorialSection.tsx    # Contenido editorial
│   ├── Vandala100Strip.tsx     # Banner Vandala 100
│   ├── NewsletterStrip.tsx     # Formulario newsletter
│   └── Footer.tsx              # Footer con links
├── hooks/
│   └── useInViewAnimation.ts   # Hook para animaciones scroll
├── App.tsx                     # Componente principal
└── index.css                   # Estilos globales + Tailwind
```

## 🔧 Tecnologías

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Lucide React (iconos)

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🌐 Deploy

El sitio se puede deployar en cualquier plataforma que soporte aplicaciones Vite:

- Vercel
- Netlify
- Cloudflare Pages
- GitHub Pages

```bash
npm run build
# Los archivos estarán en /dist
```

## 📄 Licencia

© 2026 Vandala Studio. Todos los derechos reservados.
