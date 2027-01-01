export const MAIN_SERVICES = [
  {
    id: 'web',
    title: 'Páginas Web para Profesionales, Emprendedores y Empresas',
    discount: '25% OFF',
    description: '¿Necesitas destacar en la web? Desarrollo páginas web profesionales y atractivas para que tu negocio tenga presencia en línea. Perfectas para:',
    targets: [
      'Emprendedores que quieren destacar su negocio',
      'Empresas que necesitan presencia digital',
      'Profesionales independientes que quieren atraer más clientes',
    ],
    includes: 'Mis páginas web incluyen diseño responsivo, optimización de SEO, son completamente personalizadas según las necesidades de tu negocio, creadas para destacar y mucho más.',
    cta: 'Solicita tu página web',
  },
  {
    id: 'marketing',
    title: 'Marketing Digital para Impulsar tu Negocio en Internet',
    discount: '35% OFF',
    description: '¿Quieres aumentar tus ventas y presencia online? Ofrezco servicios de marketing digital completos para impulsar tu negocio y destacar en el mercado. Ideales para:',
    targets: [
      'Empresas que buscan crecimiento digital',
      'Negocios que quieren expandirse en la Web',
      'Profesionales que necesitan más leads',
    ],
    includes: 'Mis servicios incluyen Producción audiovisual, análisis de datos, estrategias personalizadas, campañas de Email/SMS marketing, gestión de redes sociales, CRM y mucho más.',
    cta: 'Solicita tu consulta de marketing',
  },
]

export const SERVICE_BENEFITS = [
  {
    title: 'Hosting y Dominio Gratis',
    subtitle: 'Aplica TyC',
    items: [
      'Desarrollo de Software Personalizado',
      'Optimización de velocidad y experiencia UX',
      'Integración con redes sociales y CRM',
      'Configuración técnica de DNS',
      'Dominios y correos corporativos',
      'Integración con EmailJS y Google Analytics',
      'Interfaces responsivas con React y Tailwind CSS',
    ],
    cta: 'Contáctame haciendo clic aquí',
  },
  {
    title: 'Consultoría Gratis',
    subtitle: 'Aplica TyC',
    items: [
      'Edición profesional de foto y video',
      'Análisis de datos y segmentación',
      'Campañas A/B testing orientadas a resultados',
      'Estrategia Digital personalizada',
      'Gestión de redes sociales',
      'Email y SMS Marketing',
      'Optimización SEO y campañas SEM efectivas',
    ],
    cta: 'Contáctame haciendo clic aquí',
  },
]

export const ADDITIONAL_SERVICES = [
  {
    title: 'Desarrollo de trabajos y evaluaciones',
    desc: 'Apoyo profesional en el desarrollo de trabajos académicos, evaluaciones, proyectos y entregables con enfoque en calidad, cumplimiento y resultados.',
    cta: 'Solicitar apoyo académico',
  },
  {
    title: 'Clases de programación 1 a 1',
    desc: 'Clases personalizadas enfocadas en tu nivel, ritmo y objetivos. Aprende programación de forma práctica y aplicada. Recibes Materiales y Certificado',
    cta: 'Solicitar clases programación',
  },
  {
    title: 'Venta de garaje en línea por Marketplace y MercadoLibre',
    desc:     'Conoce mi modalidad de publicación, gestión y optimización de productos en plataformas de venta online. La disponibilidad y las condiciones dependen de cada plataforma y vendedor.',
    cta: 'Solicitar venta en línea',
  },
  {
    title: 'Asesoría en creación de tu CV para que entres al trabajo de tus sueños',
    desc: 'Diseño un currículum profesional para un CV estratégico, atractivo y optimizado para procesos de selección laboral, filtros avanzados ATS.',
    cta: 'Solicitar asesoría CV',
  },
]

export const TEMPLATES = [
  {
    title: 'Control de Gastos',
    desc: 'Registra tus gastos con colores, gráficos automáticos y una guía basada en la regla 50/30/20.',
    price: '$7 USD',
    cta: 'Ver Plantilla de Gastos',
  },
  {
    title: 'Rastreo de Hábitos',
    desc: 'Rastrea tus hábitos diarios con gráficos dinámicos, rachas y análisis inteligente para 2027.',
    price: '$7 USD',
    cta: 'Ver Plantilla de Hábitos',
  },
]

export const LOCAL_AI = {
  features: [
    'Procesamiento local: los datos se procesan en tu equipo si la configuración no utiliza servicios externos',
    'Sin costo por API del modelo local; pueden aplicar costos de hardware, energía o software',
    'No requiere una suscripción de API para el modelo local; revisa las licencias de cada herramienta y modelo',
    'Puede funcionar sin conexión después de instalar los modelos y dependencias necesarios',
    'El rendimiento depende del equipo, la GPU y el modelo elegido',
    'Modular: Elige el modelo según tu hardware y necesidad',
  ],
  models: [
    { name: 'Llama 3.1 8B', ram: '6-8 GB', use: 'Razonamiento general y documentación' },
    { name: 'Qwen 2.5 Coder 7B', ram: '5-6 GB', use: 'Experto en programación y código' },
    { name: 'Phi-3.5-mini', ram: '3-4 GB', use: 'PCs con poca RAM, lógica y matemáticas' },
    { name: 'Ministral 3 14B', ram: '10-12 GB', use: 'Velocidad y función calling avanzada' },
  ],
  enterprise: {
    features: [
      'Automatizar respuestas con el tono de tu marca',
      'Clasificar documentos internos (facturas, correos, informes)',
      'Asistente de código especializado en TU stack tecnológico',
      'Extraer datos de reportes recurrentes',
    ],
    note: 'Mediante fine-tuning o RAG, adaptamos cualquier modelo a tus necesidades específicas.',
  },
}

export const FORMAL_EDUCATION = [
  { title: 'Ingeniería de Sistemas', status: 'En curso', icon: 'FaServer' },
  { title: 'Tecnólogo en Análisis y Desarrollo de Software', status: 'En curso', icon: 'FaCode' },
  { title: 'Tecnólogo en Desarrollo Publicitario', status: 'Certificado 2025', icon: 'FaBullhorn' },
  { title: 'Técnico en Programación Web y Desarrollo de Apps Móviles', status: 'Certificado 2024', icon: 'FaMobileAlt' },
  { title: 'Comunicación Social y Periodismo', status: 'Estudios parciales 30%', icon: 'FaNewspaper' },
]

export const CERTIFICATIONS = [
  { category: 'Tecnología', icon: 'FaLaptop', items: ['Bootcamp En Inteligencia Artificial', 'Bootcamp En Programación', 'Fundamentos de UX', 'Big Data'] },
  { category: 'Marketing', icon: 'FaChartLine', items: ['Marketing Digital (2025)', 'Marketing Digital (2022)', 'Analítica Web', 'Growth Hacking', 'Networking y Marketing Personal', 'Creación de Contenidos Digitales'] },
  { category: 'Productividad', icon: 'FaRocket', items: ['Excel Avanzado', 'Power BI', 'Administración de Servicios 365 y Herramientas de Productividad 4.0'] },
  { category: 'Publicidad', icon: 'FaAd', items: ['Google Ads'] },
  { category: 'Análisis', icon: 'FaChartBar', items: ['Gestión de Procesos de Análisis de Negocio'] },
  { category: 'Idiomas', icon: 'FaGlobe', items: ['Inglés'] },
  { category: 'Seguridad', icon: 'FaShieldAlt', items: ['Apropiación de Conceptos en Ciberseguridad', 'Sistema de Gestión de la Seguridad y Salud en el Trabajo SG-SST'] },
  { category: 'Salud', icon: 'FaHeartbeat', items: ['Nutrición y Alimentación en el Desarrollo Humano'] },
]

export const SKILLS = [
  { name: 'Resolución de Problemas Complejos', pct: 95, icon: 'FaBrain' },
  { name: 'Estrategia de Contenido Digital', pct: 90, icon: 'FaVideo' },
  { name: 'Análisis y Gestión de Datos', pct: 85, icon: 'FaChartBar' },
  { name: 'Growth Hacking y Experimentación', pct: 95, icon: 'FaFlask' },
  { name: 'Automatización de Ventas CRM', pct: 85, icon: 'FaHandshake' },
  { name: 'Desarrollo Frontend Profesional', pct: 97, icon: 'FaCode' },
  { name: 'React, Vite y Tailwind CSS', pct: 89, icon: 'FaReact' },
  { name: 'JavaScript & Python con IA', pct: 85, icon: 'FaJsSquare' },
]

export const SOFTWARE_TOOLS = [
  { name: 'HubSpot & Masivian', cat: 'CRM', icon: 'FaHandshake', color: '#FF7A59' },
  { name: 'EmailJS Automation', cat: 'Email Marketing', icon: 'FaEnvelope', color: '#F6B915' },
  { name: 'Google Ads', cat: 'Advertising', icon: 'FaAd', color: '#4285F4' },
  { name: 'Meta Business Suite', cat: 'Social Media', icon: 'FaFacebook', color: '#1877F2' },
  { name: 'Google Analytics', cat: 'Analytics', icon: 'FaChartLine', color: '#E37400' },
  { name: 'Visual Studio Code', cat: 'Development', icon: 'FaCode', color: '#007ACC' },
  { name: 'MySQL', cat: 'Database', icon: 'FaDatabase', color: '#4479A1' },
  { name: 'Shopify', cat: 'E-Commerce', icon: 'SiShopify', color: '#96BF48' },
  { name: 'WordPress', cat: 'CMS', icon: 'SiWordpress', color: '#21759B' },
  { name: 'Canva', cat: 'Design', icon: 'SiCanva', color: '#00C4CC' },
]

export const DEV_STACK = [
  { name: 'HTML5, CSS y JavaScript', desc: 'Arquitectura digital para sitios web modernos', icon: 'FaHtml5', color: '#E34F26' },
  { name: 'Frontend con ReactJS', desc: 'Interfaces dinámicas y adaptables', icon: 'FaReact', color: '#61DAFB' },
  { name: 'Backend con NodeJS', desc: 'Servicios backend eficientes y confiables', icon: 'FaNodeJs', color: '#339933' },
  { name: 'Bases de datos SQL', desc: 'Gestión inteligente de información y datos', icon: 'FaDatabase', color: '#4479A1' },
  { name: 'Git & GitHub', desc: 'Control de versiones y trabajo en equipo', icon: 'FaGitAlt', color: '#F05032' },
  { name: 'React Native', desc: 'Apps móviles nativas para Android y iOS', icon: 'FaMobileAlt', color: '#61DAFB' },
  { name: 'Python', desc: 'Automatización e inteligencia artificial', icon: 'FaPython', color: '#3776AB' },
  { name: 'Vite + Tailwind CSS', desc: 'Desarrollo rápido y diseño elegante', icon: 'SiVite', color: '#646CFF' },
]

export const FAQ = [
  {
    q: '¿Con qué tecnologías se desarrollan las páginas web y cuánto tiempo toma?',
    a: 'Desarrollo a medida según el alcance acordado, sin depender de plantillas prediseñadas. El cronograma se define para cada proyecto.',
  },
  {
    q: '¿Tu sitio necesita ajustes, optimización, soporte o garantía?',
    a: 'Puedo cotizar mantenimiento y soporte técnico según las necesidades del sitio. El alcance, la frecuencia y el precio se acuerdan antes de iniciar.',
  },
  {
    q: '¿Trabajas con clientes internacionales?',
    a: 'Puedo atender consultas de clientes en otras ubicaciones por medios virtuales. Los métodos de pago disponibles se confirman para cada proyecto.',
  },
  {
    q: '¿Qué incluye el marketing digital?',
    a: 'El alcance de marketing digital puede incluir producción audiovisual, análisis, campañas de Email/SMS, redes sociales, CRM, SEO o SEM, según la propuesta acordada.',
  },
]

export const SOCIAL_LINKS_FULL = [
  { name: 'Facebook', url: 'https://www.facebook.com/juannppgd', cat: 'Social', icon: 'FaFacebook' },
  { name: 'Instagram', url: 'https://www.instagram.com/juannppgd', cat: 'Visual Content', icon: 'FaInstagram' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/juannppgd', cat: 'Professional', icon: 'FaLinkedin' },
  { name: 'X', url: 'https://x.com/juannppgd', cat: 'Social Network', icon: 'SiX' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@juannppgd', cat: 'Short Videos', icon: 'FaTiktok' },
  { name: 'YouTube', url: 'https://www.youtube.com/@juannppgd', cat: 'Videos', icon: 'FaYoutube' },
  { name: 'Telegram', url: 'https://t.me/juannppgd', cat: 'Secure Chat', icon: 'FaTelegram' },
  { name: 'Pinterest', url: 'https://www.pinterest.com/juannppgd', cat: 'Inspiration', icon: 'FaPinterest' },
  { name: 'Snapchat', url: 'https://www.snapchat.com/add/juannppgd', cat: 'Add Me', icon: 'FaSnapchat' },
  { name: 'Kick', url: 'https://kick.com/juannppgd', cat: 'Streaming', icon: 'SiKick' },
  { name: 'Discord', url: 'https://discord.com/users/juannppgd', cat: 'Community', icon: 'FaDiscord' },
  { name: 'Threads', url: 'https://www.threads.com/@juannppgd', cat: 'Social', icon: 'SiThreads' },
  { name: 'WhatsApp', url: 'https://wa.me/juannppgd', cat: 'Chat', icon: 'FaWhatsapp' },
]
