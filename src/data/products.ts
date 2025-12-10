import PrismaSectionImage from '../assets/images/projects/prisma-section.png';
import PrismaLogoImage from '../assets/images/projects/prisma-logo.png';
import RegulusSectionImage from '../assets/images/projects/regulus-section.png';
import RegulusLogoImage from '../assets/images/projects/regulus-logo.png';

export const products = [
  {
    id: 'prisma',
    name: 'Prisma',
    logo: PrismaLogoImage,
    image: PrismaSectionImage,
    color: '#5C88DA',
    features: [
      'Gestión jurídica centralizada y flexible, sin depender de terceros.',
      'Tome decisiones seguras y basadas en datos con información en tiempo real.',
      'Anticipe los riesgos mediante un sistema matricial estructurado e inteligente.'
    ]
  },
  {
    id: 'regulus',
    name: 'Regulus',
    logo: RegulusLogoImage,
    image: RegulusSectionImage,
    color: '#FFA500',
    features: [
      'Regulus gestiona las auditorías y evaluaciones de principio a fin: configura controles y preguntas.',
      'Asigna revisores, organiza las pruebas y mantiene todo estructurado y transparente.',
      'Diseñado para que el cumplimiento normativo sea sencillo, coherente y colaborativo.'
    ]
  },
  {
    id: 'greta-academy',
    name: 'Greta Academy',
    logo: null,
    image: null,
    color: '#6B7280',
    description: 'Plataforma educativa para formar a los líderes tecnológicos del mañana con metodologías ágiles y pensamiento estratégico.',
    features: [
      'Cursos especializados en gestión de proyectos TI y liderazgo.',
      'Certificaciones reconocidas y mentoría personalizada.',
      'Acceso a una comunidad global de expertos en tecnología.'
    ]
  }
];
