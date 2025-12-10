# Estructura del Proyecto Greta

Este documento describe la estructura organizada del proyecto después de la refactorización.

## Estructura de Carpetas

```
project/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── Button.tsx       # Componente de botón con variantes
│   │   ├── Header.tsx       # Navegación y menú principal
│   │   └── Team.tsx         # Sección del equipo
│   │
│   ├── sections/            # Secciones de la página
│   │   ├── HeroSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── FrameworksSection.tsx
│   │   ├── ProductsSection.tsx
│   │   ├── LogosSection.tsx
│   │   ├── FooterCTA.tsx
│   │   └── Footer.tsx
│   │
│   ├── data/                # Datos estáticos
│   │   ├── services.ts      # Servicios ofrecidos
│   │   ├── frameworks.ts    # Frameworks propios
│   │   ├── products.ts      # Productos (Prisma, Regulus, etc.)
│   │   ├── team.ts          # Miembros del equipo
│   │   ├── clients.ts       # Logos de clientes
│   │   └── navigation.ts    # Links de navegación
│   │
│   ├── types/               # Definiciones de tipos TypeScript
│   │   ├── index.ts         # Interfaces principales
│   │   └── custom.d.ts      # Declaraciones de módulos
│   │
│   ├── assets/              # Recursos estáticos
│   │   └── images/
│   │       ├── clients/     # Logos de clientes
│   │       ├── projects/    # Imágenes de productos
│   │       └── team/        # Fotos del equipo
│   │
│   ├── App.tsx              # Componente principal
│   └── index.tsx            # Punto de entrada
│
├── public/                  # Archivos públicos
├── index.html              # HTML principal
├── vite.config.ts          # Configuración de Vite
├── tsconfig.json           # Configuración de TypeScript
└── package.json            # Dependencias del proyecto
```

## Componentes Principales

### Components (`src/components/`)
Componentes reutilizables que se usan en múltiples lugares:
- **Button**: Botón con múltiples variantes (primary, outline, dark, secondary, accent)
- **Header**: Barra de navegación con menú desplegable
- **Team**: Sección de equipo con animaciones GSAP

### Sections (`src/sections/`)
Secciones completas de la página principal:
- **HeroSection**: Sección hero con título y CTA
- **ServicesSection**: Slider vertical de servicios
- **FrameworksSection**: Cards apiladas con scroll
- **ProductsSection**: Slider vertical de productos
- **LogosSection**: Carrusel infinito de logos de clientes
- **FooterCTA**: Call-to-action final
- **Footer**: Pie de página con links y redes sociales

### Data (`src/data/`)
Datos estáticos separados en archivos modulares:
- **services.ts**: Servicios (IT Blackbook, Security Blackbook, Greta Playbook)
- **frameworks.ts**: Frameworks propios con imágenes
- **products.ts**: Productos (Prisma, Regulus, Greta Academy)
- **team.ts**: Miembros del equipo con fotos y roles
- **clients.ts**: Logos de clientes corporativos
- **navigation.ts**: Links de navegación y footer

### Types (`src/types/`)
Definiciones de tipos TypeScript:
- **index.ts**: Interfaces principales del proyecto
- **custom.d.ts**: Declaraciones de módulos para assets

## Beneficios de esta Estructura

1. **Modularidad**: Cada componente y sección tiene su propio archivo
2. **Reutilización**: Los datos están separados y pueden reutilizarse fácilmente
3. **Mantenibilidad**: Es fácil encontrar y modificar componentes específicos
4. **Escalabilidad**: Estructura lista para agregar nuevos componentes y secciones
5. **Separación de Responsabilidades**: Lógica, presentación y datos claramente separados
6. **Type Safety**: TypeScript completo con interfaces bien definidas

## Configuración

### Alias de Importación
El proyecto está configurado para usar `@/` como alias para la carpeta `src/`:

```typescript
import { serviceItems } from '@/data/services';
import Button from '@/components/Button';
```

### Build
El proyecto usa Vite para el bundling y está configurado para producción:

```bash
npm run build  # Construye el proyecto
npm run dev    # Modo desarrollo
```

## Animaciones GSAP

Las animaciones están organizadas por sección:
- **HeroSection**: Fade in y scale de la imagen
- **ServicesSection**: Scroll vertical con pin
- **FrameworksSection**: Cards apiladas con scroll
- **ProductsSection**: Slider vertical con pin
- **Team**: Fade up staggered de cards

Todas las animaciones están configuradas con ScrollTrigger para activarse durante el scroll.
