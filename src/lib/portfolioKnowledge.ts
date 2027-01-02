import { AI_CHAT_ENDPOINT, CONTACT_EMAIL, EMAILJS, SITE_URL, SOCIAL, WHATSAPP_USERNAME } from './constants'

export type AssistantPage =
  | 'apoyo-academico'
  | 'clases-programacion'
  | 'ventas-online'
  | 'optimizacion-cv'
  | 'plantilla-gastos'
  | 'plantilla-habitos'
  | 'ia-local'
  | 'ia-apps'

export interface AiAction {
  label: string
  type: 'navigate' | 'contact' | 'footer' | 'share' | 'email' | 'whatsapp' | 'github' | 'youtube' | 'schedule'
  page?: AssistantPage
  message?: string
}

export interface CalendarSlot {
  startIso: string
  endIso: string
  timeCot: string
  labelCot: string
}

export interface CalendarSlotsPayload {
  date: string
  exactAvailable: boolean
  shiftedToNextDay: boolean
  timezone: string
  slots: CalendarSlot[]
}

export interface BookingConfirmationPayload {
  eventId: string
  summary: string
  startIso: string
  endIso: string
  meetLink: string
  calendarLink: string
  clientName: string
  clientEmail: string
  timezone: string
}

export interface ChatTurn {
  role: 'user' | 'assistant'
  content: string
}

export interface EmailDispatchPayload {
  clientName: string
  clientEmail: string
  subject: string
  summary: string
  message: string
}

export interface SentMessageConfirmation {
  clientName: string
  clientEmail: string
  subject: string
  summary: string
  autoReplySent: boolean
}

export interface AiReply {
  text: string
  actions: AiAction[]
  suggestions: string[]
  source: 'gemini' | 'local'
  calendarSlots?: CalendarSlotsPayload
  bookingConfirmation?: BookingConfirmationPayload
  emailDispatch?: EmailDispatchPayload
}

interface SpecificApp {
  id: string
  name: string
  keywords: string[]
  es: { tagline: string; desc: string; audience: string }
  en: { tagline: string; desc: string; audience: string }
}

interface KnowledgeTopic {
  id: string
  keywords: string[]
  phrases: string[]
  weight?: number
  es: { text: string; actions: AiAction[]; suggestions: string[] }
  en: { text: string; actions: AiAction[]; suggestions: string[] }
}

const normalize = (str: string): string =>
  str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s/+$]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const tokenize = (str: string): string[] =>
  normalize(str)
    .split(' ')
    .filter((w) => w.length > 1)

const SPECIFIC_APPS: SpecificApp[] = [
  {
    id: 'recomp',
    name: 'Recomp',
    keywords: ['recomp', 'recomposicion', 'calorias', 'macros', 'tdee', 'nutricion', 'rpe', 'entrenamiento', 'fitness', 'gym'],
    es: {
      tagline: 'App principal de recomposición corporal y nutrición.',
      desc: 'Ajusta calorías y macronutrientes (TDEE) según tu progreso real, registra entrenamientos con RPE, incluye base de alimentos de LatAm, metas diarias y dashboard dinámico.',
      audience: 'Personas enfocadas en entrenamiento y nutrición.',
    },
    en: {
      tagline: 'Flagship body recomposition & nutrition app.',
      desc: 'Adapts calories and macros (TDEE) to your real progress, logs RPE workouts, includes a LatAm food database, daily goals, and a dynamic dashboard.',
      audience: 'Anyone training and tracking nutrition.',
    },
  },
  {
    id: 'fotovende',
    name: 'FotoVende',
    keywords: ['fotovende', 'foto vende', 'fotos de producto', 'fotografia producto'],
    es: {
      tagline: 'Fotos de producto que venden sin estudio.',
      desc: 'Analiza tus fotos de producto y te recomienda luz, encuadre y fondo para mejorar tus publicaciones y ventas.',
      audience: 'Vendedores online, e-commerce y marketplaces.',
    },
    en: {
      tagline: 'Product photos that sell without a studio.',
      desc: 'Analyzes product photos and suggests lighting, framing, and background improvements to boost conversions.',
      audience: 'Online sellers, e-commerce, and marketplaces.',
    },
  },
  {
    id: 'tono-ia',
    name: 'Tono IA',
    keywords: ['tono ia', 'tonoia', 'tono', 'reescribir'],
    es: {
      tagline: 'Un mensaje adaptado a cada red en segundos.',
      desc: 'Reescribe textos y copys ajustando tono, estilo y público según la red social que necesites.',
      audience: 'Community managers, negocios y freelancers.',
    },
    en: {
      tagline: 'One message adapted to every social channel.',
      desc: 'Rewrites copy to match the tone, audience, and format of each social network in seconds.',
      audience: 'Community managers, brands, and marketers.',
    },
  },
  {
    id: 'resumo',
    name: 'Resumo',
    keywords: ['resumo', 'hilos', 'carruseles', 'resumir pdf'],
    es: {
      tagline: 'De documento a contenido listo para publicar.',
      desc: 'Convierte artículos, PDFs y enlaces en hilos de X o carruseles estructurados en un clic.',
      audience: 'Creadores de contenido y marcas personales.',
    },
    en: {
      tagline: 'From document to publish-ready content.',
      desc: 'Turns articles, PDFs, and links into X threads or carousels in one click.',
      audience: 'Content creators and personal brands.',
    },
  },
  {
    id: 'voz-ia',
    name: 'Voz IA',
    keywords: ['voz ia', 'vozia', 'transcribir', 'subtitulos', 'actas'],
    es: {
      tagline: 'Tu audio transformado en el formato que necesites.',
      desc: 'Transcribe audio y lo convierte en actas de reunión, subtítulos, mensajes profesionales o resúmenes de estudio.',
      audience: 'Estudiantes, equipos y creadores de video/podcast.',
    },
    en: {
      tagline: 'Your audio turned into the format you need.',
      desc: 'Transcribes audio into meeting notes, subtitles, polished messages, or study summaries.',
      audience: 'Students, professionals, and podcasters.',
    },
  },
  {
    id: 'contratos',
    name: 'ContratOS',
    keywords: ['contratos', 'contrato', 'legal', 'clausula'],
    es: {
      tagline: 'Protege tu negocio antes de firmar.',
      desc: 'Detecta riesgos y errores en contratos legales antes de que te cuesten dinero.',
      audience: 'Freelancers, agencias y empresas.',
    },
    en: {
      tagline: 'Protect your business before signing.',
      desc: 'Flags risks and errors inside legal contracts before they cost you money.',
      audience: 'Freelancers, agencies, and businesses.',
    },
  },
  {
    id: 'clase-cards',
    name: 'ClaseCards',
    keywords: ['clasecards', 'clase cards', 'flashcards'],
    es: {
      tagline: 'De clase grabada a memoria activa.',
      desc: 'Convierte el audio de tus clases en flashcards de pregunta y respuesta para estudiar de forma activa.',
      audience: 'Estudiantes universitarios y opositores.',
    },
    en: {
      tagline: 'From recorded class to active recall.',
      desc: 'Turns class recordings into Q&A flashcards for active studying.',
      audience: 'University students and exam prep learners.',
    },
  },
  {
    id: 'matela',
    name: 'MatelA',
    keywords: ['matela', 'matematicas', 'tutor matematicas'],
    es: {
      tagline: 'Un tutor de matemáticas adaptativo con IA.',
      desc: 'Identifica tus patrones de error, explica paso a paso y adapta los ejercicios a tu nivel.',
      audience: 'Estudiantes de todos los niveles.',
    },
    en: {
      tagline: 'An adaptive AI math tutor.',
      desc: 'Detects your error patterns, explains step by step, and adapts practice to your level.',
      audience: 'Students at every level.',
    },
  },
  {
    id: 'swipe-clean',
    name: 'Swipe Clean',
    keywords: ['swipe clean', 'swipeclean', 'duplicados', 'galeria', 'espacio celular'],
    es: {
      tagline: 'Libera espacio en tu galería, swipe a swipe.',
      desc: 'Organiza fotos con gestos, detecta duplicados, gestiona papelera y monitorea almacenamiento.',
      audience: 'Cualquier usuario Android.',
    },
    en: {
      tagline: 'Free up gallery space swipe by swipe.',
      desc: 'Organizes photos with gestures, detects duplicates, manages trash, and tracks storage.',
      audience: 'Any Android user.',
    },
  },
  {
    id: 'scanner-pdf',
    name: 'Escáner PDF',
    keywords: ['escaner pdf', 'scanner pdf', 'escaner', 'escanear'],
    es: {
      tagline: 'Escáner profesional de pago único.',
      desc: 'Convierte fotos y documentos en PDF con recorte automático, sin mensualidades ni suscripciones.',
      audience: 'Estudiantes y profesionales.',
    },
    en: {
      tagline: 'Pro scanner, one-time payment.',
      desc: 'Turns photos and paperwork into clean PDFs with auto-crop and zero subscriptions.',
      audience: 'Students and office professionals.',
    },
  },
]

const KNOWLEDGE_TOPICS: KnowledgeTopic[] = [
  {
    id: 'greeting',
    keywords: ['hola', 'buenas', 'buenos', 'saludos', 'hey', 'hi', 'hello'],
    phrases: ['buenos dias', 'buenas tardes', 'buenas noches', 'como estas', 'how are you'],
    weight: 0.9,
    es: {
      text: '¡Hola! Soy la IA de **Juan Pablo Gutiérrez Díaz**. Pregúntame sobre servicios, precios, cualquiera de las **10 apps con IA**, clases o contacto.',
      actions: [
        { label: 'Ver apps con IA', type: 'navigate', page: 'ia-apps' },
        { label: 'Ir al contacto', type: 'contact' },
      ],
      suggestions: ['¿Qué servicios ofrece?', '¿Cuánto cuesta una web o CV?'],
    },
    en: {
      text: "Hi! I'm **Juan Pablo Gutiérrez Díaz**'s AI assistant. Ask me about services, pricing, any of the **10 AI apps**, classes, or contact.",
      actions: [
        { label: 'Explore AI apps', type: 'navigate', page: 'ia-apps' },
        { label: 'Go to contact', type: 'contact' },
      ],
      suggestions: ['What services are offered?', 'Website or CV pricing'],
    },
  },
  {
    id: 'about',
    keywords: ['quien', 'juan', 'pablo', 'gutierrez', 'diaz', 'perfil', 'experiencia', 'trabajo', 'trabajos', 'trayectoria', 'carrera', 'performance', 'masivian', '500000', 'estudios', 'ingenieria', 'certificados', 'who', 'experience', 'career', 'background', 'education', 'degree', 'juannppgd', 'biografia'],
    phrases: ['quien es', 'sobre ti', 'hablame de juan', 'who is', 'tell me about juan', 'formacion academica', 'en que ha trabajado', 'experiencia laboral', 'work history'],
    weight: 1.0,
    es: {
      text: '**Juan Pablo Gutiérrez Díaz** (`@juannppgd`) es desarrollador de software, apps Kotlin, agentes de IA y especialista en marketing digital 360° en **Tunja, Boyacá, Colombia**.\n\n• **6+ años** de experiencia y **85+ proyectos**.\n• **Trayectoria destacada:**\n  1. **Marketing Performance & Automatización CRM** (sector privado, escala LATAM): envíos masivos de email y SMS para bases de hasta **500.000 clientes** con HubSpot y Masivian.\n  2. **Comunicaciones Digitales y Ecosistema Web** (sector público, ciencia, tecnología e innovación): estrategia digital y fortalecimiento del ecosistema web.\n• **Formación:** Ingeniería de Sistemas y Análisis y Desarrollo de Software (en curso), Desarrollo Publicitario (2025), Programación Web y Apps Móviles (2024).',
      actions: [
        { label: 'Ver GitHub', type: 'github' },
        { label: 'Ir al contacto', type: 'contact' },
      ],
      suggestions: ['¿Qué servicios ofrece?', '¿Qué agentes de IA implementa?'],
    },
    en: {
      text: '**Juan Pablo Gutiérrez Díaz** (`@juannppgd`) is a software, Kotlin apps, and AI agents developer plus 360° digital marketing specialist in **Tunja, Boyacá, Colombia**.\n\n• **6+ years** of experience and **85+ projects**.\n• **Highlighted Experience:**\n  1. **Performance Marketing & CRM Automation** (private sector, LATAM scale): high-volume email & SMS operations across databases of up to **500,000 customers** using HubSpot and Masivian.\n  2. **Digital Communications & Web Ecosystem** (public sector, science, tech & innovation): web architecture and digital communications strategy.\n• **Education:** Systems Engineering & Software Analysis (in progress), Advertising Development (2025), Web & Mobile Apps (2024).',
      actions: [
        { label: 'View GitHub', type: 'github' },
        { label: 'Go to contact', type: 'contact' },
      ],
      suggestions: ['What services are offered?', 'Which AI agents do you build?'],
    },
  },
  {
    id: 'location',
    keywords: ['tunja', 'boyaca', 'colombia', 'donde', 'ubicacion', 'ubicado', 'ciudad', 'remoto', 'internacional', 'global', 'where', 'location', 'remote', 'international'],
    phrases: ['donde esta', 'en tunja', 'clientes internacionales', 'where is', 'based in'],
    weight: 1.3,
    es: {
      text: 'Juan Pablo está en **Tunja, Boyacá, Colombia** y trabaja **100% remoto** con clientes en todo el país y a nivel internacional.',
      actions: [
        { label: 'Escribir por WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, te contacto desde tu portafolio' },
        { label: 'Ir al formulario', type: 'contact' },
      ],
      suggestions: ['¿Qué métodos de pago acepta?', '¿Qué servicios ofrece?'],
    },
    en: {
      text: 'Juan Pablo is based in **Tunja, Boyacá, Colombia**, working **100% remotely** with clients nationwide and worldwide.',
      actions: [
        { label: 'Message on WhatsApp', type: 'whatsapp', message: 'Hi Juan Pablo, reaching out from your portfolio' },
        { label: 'Go to contact', type: 'contact' },
      ],
      suggestions: ['Payment methods', 'What services are offered?'],
    },
  },
  {
    id: 'services_overview',
    keywords: ['servicio', 'servicios', 'ofrece', 'hace', 'catalogo', 'descuento', 'descuentos', 'promo', 'oferta', 'service', 'services', 'offer', 'discount'],
    phrases: ['que servicios', 'que ofrece', 'what services', 'what do you offer'],
    weight: 1.2,
    es: {
      text: 'Servicios destacados de **Juan Pablo Gutiérrez**:\n\n• **Software, Web y Apps:** **25% OFF** *(aplica TyC)*.\n• **Marketing Digital 360°:** **35% OFF** *(aplica TyC)*.\n• **Automatización con Agentes de IA (24/7):** Ventas WhatsApp, soporte, e-commerce, CRM/citas, documentos y sistemas multi-agente.\n• **10 Apps y herramientas con IA** (Android, pago único).\n• **Adicionales:** Apoyo académico, Clases 1 a 1 / Excel Avanzado, Venta online, CV ATS (**$19 USD**) y Plantillas Excel (**$7 USD c/u**).',
      actions: [
        { label: 'Explorar Agentes de IA', type: 'navigate', page: 'ia-local' },
        { label: 'Ver apps con IA', type: 'navigate', page: 'ia-apps' },
      ],
      suggestions: ['¿Qué agentes de IA implementan?', '¿Cuánto cuesta una web o CV?'],
    },
    en: {
      text: "Flagship services by **Juan Pablo Gutiérrez**:\n\n• **Software, Web & Apps:** **25% OFF** *(T&C apply)*.\n• **360° Digital Marketing:** **35% OFF** *(T&C apply)*.\n• **AI Agent Automation (24/7):** WhatsApp sales, support, e-commerce, CRM/booking, docs & multi-agent systems.\n• **10 Android AI Apps & Tools** (one-time payment).\n• **Extras:** Academic support, 1-on-1 Classes / Advanced Excel, Online sales, ATS CV (**$19 USD**) & Excel Templates (**$7 USD each**).",
      actions: [
        { label: 'Explore AI Agents', type: 'navigate', page: 'ia-local' },
        { label: 'Explore AI apps', type: 'navigate', page: 'ia-apps' },
      ],
      suggestions: ['Which AI agents do you build?', 'Website or CV pricing'],
    },
  },
  {
    id: 'web_dev',
    keywords: ['web', 'pagina', 'paginas', 'sitio', 'landing', 'tienda', 'ecommerce', 'software', 'kotlin', 'android', 'hosting', 'dominio', 'seo', 'website', 'tiempo', 'demora', 'tarda', 'timeline'],
    phrases: ['pagina web', 'sitio web', 'cuanto tarda', 'cuanto demora', 'web development', 'desarrollo web'],
    weight: 1.35,
    es: {
      text: '**Software, Web y Apps (25% OFF · Aplica TyC)**\nSitios y apps 100% a la medida con React, Vite, Tailwind y Kotlin.\n\n• **Incluye:** Hosting, dominio y correo corporativo (según TyC), DNS, EmailJS, Google Analytics y SEO.\n• **Tiempo:** **72 horas a 4 semanas** según alcance.',
      actions: [
        { label: 'Cotizar proyecto', type: 'contact' },
        { label: 'WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, quiero cotizar una página web o app' },
      ],
      suggestions: ['¿Qué métodos de pago acepta?', '¿Cuánto cuesta un CV?'],
    },
    en: {
      text: '**Custom Software, Web & Apps (25% OFF · T&C Apply)**\nTailor-made sites and apps built with React, Vite, Tailwind, and Kotlin.\n\n• **Includes:** Hosting, domain & business email (T&C apply), DNS, EmailJS, Analytics & SEO.\n• **Timeline:** **72 hours to 4 weeks** based on scope.',
      actions: [
        { label: 'Quote project', type: 'contact' },
        { label: 'WhatsApp', type: 'whatsapp', message: 'Hi Juan Pablo, I want a quote for a website or app' },
      ],
      suggestions: ['Payment methods', 'CV pricing'],
    },
  },
  {
    id: 'pricing',
    keywords: ['precio', 'precios', 'costo', 'cuesta', 'vale', 'cuanto', 'tarifa', 'presupuesto', 'cotizacion', 'cotizar', 'price', 'cost', 'quote', 'budget', 'usd', 'cop'],
    phrases: ['cuanto cuesta', 'cuanto vale', 'how much', 'que precio'],
    weight: 1.5,
    es: {
      text: '**Precios de referencia:**\n\n• **Optimización CV ATS:** **$19 USD** *(antes $84 USD)*.\n• **Plantillas Excel (Gastos / Hábitos 2027):** **$7 USD / 19.000 COP c/u**.\n• **Web, Software y Apps:** Cotización según alcance (**25% OFF**, aplica TyC).\n• **Marketing Digital 360°:** Cotización según alcance (**35% OFF**, aplica TyC).\n• **Agentes IA, Clases y Apps:** Presupuesto directo por WhatsApp.',
      actions: [
        { label: 'Pedir cotización', type: 'contact' },
        { label: 'Ver CV ($19 USD)', type: 'navigate', page: 'optimizacion-cv' },
      ],
      suggestions: ['¿Qué métodos de pago acepta?', '¿Tienen garantía las plantillas?'],
    },
    en: {
      text: '**Reference pricing:**\n\n• **ATS CV Optimization:** **$19 USD** *(was $84 USD)*.\n• **Excel Templates (Expense / Habit 2027):** **$7 USD / 19,000 COP each**.\n• **Web, Software & Apps:** Custom quote (**25% OFF**, T&C apply).\n• **360° Digital Marketing:** Custom quote (**35% OFF**, T&C apply).\n• **AI Agents, Classes & Apps:** Quoted directly via WhatsApp.',
      actions: [
        { label: 'Request quote', type: 'contact' },
        { label: 'View CV ($19 USD)', type: 'navigate', page: 'optimizacion-cv' },
      ],
      suggestions: ['Payment methods', 'Template guarantee'],
    },
  },
  {
    id: 'marketing',
    keywords: ['marketing', 'redes', 'contenido', 'video', 'foto', 'audiovisual', 'sem', 'ads', 'meta', 'instagram', 'tiktok', 'crm', 'email', 'sms', 'leads', 'campana', 'growth', 'social media'],
    phrases: ['marketing digital', 'redes sociales', 'google ads', 'email marketing', 'digital marketing'],
    weight: 1.35,
    es: {
      text: '**Marketing Digital 360° (35% OFF · Aplica TyC)**\nEstrategia completa: redes sociales, producción foto/video, **SEO/SEM**, Google Ads, Meta Business Suite, email/SMS marketing y analítica.',
      actions: [
        { label: 'Solicitar asesoría', type: 'contact' },
        { label: 'Ver YouTube', type: 'youtube' },
      ],
      suggestions: ['¿Qué herramientas usa?', '¿Cuánto cuesta una web?'],
    },
    en: {
      text: '**360° Digital Marketing (35% OFF · T&C Apply)**\nFull strategy: social media, photo/video editing, **SEO/SEM**, Google Ads, Meta Business Suite, email/SMS campaigns, and analytics.',
      actions: [
        { label: 'Request consultation', type: 'contact' },
        { label: 'Open YouTube', type: 'youtube' },
      ],
      suggestions: ['Tools used', 'Website pricing'],
    },
  },
  {
    id: 'ai_apps',
    keywords: ['apps', 'aplicacion', 'aplicaciones', 'apk', 'play store', 'android ia', 'app ia'],
    phrases: ['apps con ia', 'mis apps', 'ai apps', 'cuales son las apps', 'play store', 'todas las apps'],
    weight: 1.5,
    es: {
      text: '**10 Apps Android con IA** (APK directo, pago único, sin suscripciones):\n\n• **Recomp** *(fitness y nutrición)*\n• **FotoVende** · **Tono IA** · **Resumo** · **Voz IA**\n• **ContratOS** · **ClaseCards** · **MatelA**\n• **Swipe Clean** · **Escáner PDF**\n\nPregúntame por cualquiera en específico si quieres detalles.',
      actions: [
        { label: 'Ver catálogo completo', type: 'navigate', page: 'ia-apps' },
        { label: 'Preguntar por WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, me interesan tus apps con IA' },
      ],
      suggestions: ['Cuéntame de Recomp', 'Cuéntame de FotoVende'],
    },
    en: {
      text: '**10 Android AI Apps** (direct APK, one-time payment, no subscriptions):\n\n• **Recomp** *(fitness & nutrition)*\n• **FotoVende** · **Tono IA** · **Resumo** · **Voz IA**\n• **ContratOS** · **ClaseCards** · **MatelA**\n• **Swipe Clean** · **PDF Scanner**\n\nAsk me about any specific app for details!',
      actions: [
        { label: 'Open full catalog', type: 'navigate', page: 'ia-apps' },
        { label: 'Ask on WhatsApp', type: 'whatsapp', message: "Hi Juan Pablo, I'm interested in your AI apps" },
      ],
      suggestions: ['Tell me about Recomp', 'Tell me about FotoVende'],
    },
  },
  {
    id: 'ai_automation',
    keywords: ['agente', 'agentes', 'automatizacion', 'automatizar', 'chatbot', 'bot', 'openai', 'claude', 'gemini', 'ia local', 'automation', 'agents', 'workflow'],
    phrases: ['agentes de ia', 'automatizacion con ia', 'chatbot whatsapp', 'ia local', 'ai automation', 'ai agents'],
    weight: 1.45,
    es: {
      text: '**Automatización con Agentes de IA (24/7)**\n6 soluciones multi-modelo (**OpenAI, Claude, Gemini**) con RAG sobre tus datos oficiales y escalado humano:\n\n• **Ventas y WhatsApp** · **Soporte 24/7** · **E-commerce**\n• **Agendamiento y CRM** · **Operaciones y Documentos** · **Multi-Agente**\n\nEvaluación inicial gratuita · Implementación típica: **1 a 3 semanas**.',
      actions: [
        { label: 'Explorar Agentes de IA', type: 'navigate', page: 'ia-local' },
        { label: 'Evaluación gratis', type: 'whatsapp', message: 'Hola Juan Pablo, quiero una evaluación de automatización con agentes de IA' },
      ],
      suggestions: ['¿Cómo evitan que invente datos?', '¿Qué apps con IA hay?'],
    },
    en: {
      text: '**AI Agent Automation (24/7)**\n6 multi-model solutions (**OpenAI, Claude, Gemini**) grounded with RAG on your official docs and human handoff:\n\n• **Sales & WhatsApp** · **24/7 Support** · **E-commerce**\n• **Booking & CRM** · **Operations & Docs** · **Multi-Agent**\n\nFree initial assessment · Typical launch: **1–3 weeks**.',
      actions: [
        { label: 'Explore AI Agents', type: 'navigate', page: 'ia-local' },
        { label: 'Free assessment', type: 'whatsapp', message: 'Hi Juan Pablo, I want a free AI agent automation assessment' },
      ],
      suggestions: ['How do you prevent hallucinations?', 'See AI apps'],
    },
  },
  {
    id: 'classes',
    keywords: ['clase', 'clases', 'curso', 'mentoria', 'aprender', 'excel', 'vba', 'macros', 'power query', '365', 'certificado', 'programacion', 'class', 'classes', 'mentoring', 'learn'],
    phrases: ['clases de programacion', 'excel avanzado', '1 a 1', '1 on 1', 'programming classes'],
    weight: 1.4,
    es: {
      text: '**Clases 1 a 1 & Excel Avanzado**\nMentorías prácticas con **material y certificado** en HTML, CSS, JS, React, Node.js, SQL, Python y **Microsoft 365 / Excel Avanzado** (dashboards, Power Query, macros VBA).',
      actions: [
        { label: 'Ver Clases', type: 'navigate', page: 'clases-programacion' },
        { label: 'Agendar por WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, quiero info sobre las clases 1 a 1' },
      ],
      suggestions: ['¿Tienes plantillas Excel?', '¿Ofreces apoyo académico?'],
    },
    en: {
      text: '**1-on-1 Classes & Advanced Excel**\nHands-on mentoring with **materials & certificate** in HTML, CSS, JS, React, Node.js, SQL, Python, and **Microsoft 365 / Advanced Excel** (Power Query, dashboards, VBA).',
      actions: [
        { label: 'View Classes', type: 'navigate', page: 'clases-programacion' },
        { label: 'Book on WhatsApp', type: 'whatsapp', message: "Hi Juan Pablo, I'm interested in 1-on-1 classes" },
      ],
      suggestions: ['Excel templates', 'Academic support'],
    },
  },
  {
    id: 'academic',
    keywords: ['academico', 'universidad', 'trabajos', 'tarea', 'evaluacion', 'ensayo', 'tesis', 'academic', 'university', 'homework', 'essay'],
    phrases: ['apoyo academico', 'trabajos universitarios', 'academic support'],
    weight: 1.4,
    es: {
      text: '**Apoyo Académico Universitario**\nAcompañamiento confidencial en trabajos, talleres, proyectos y evaluaciones virtuales con entregas puntuales y alcance acordado.',
      actions: [
        { label: 'Ver Apoyo Académico', type: 'navigate', page: 'apoyo-academico' },
        { label: 'WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, necesito apoyo académico' },
      ],
      suggestions: ['¿Ofreces clases 1 a 1?', '¿Optimizas hojas de vida?'],
    },
    en: {
      text: '**Academic Support**\nConfidential help with essays, workshops, evaluations, and online university projects with agreed scope and on-time delivery.',
      actions: [
        { label: 'View Academic Support', type: 'navigate', page: 'apoyo-academico' },
        { label: 'WhatsApp', type: 'whatsapp', message: 'Hi Juan Pablo, I need academic support' },
      ],
      suggestions: ['1-on-1 classes', 'CV optimization'],
    },
  },
  {
    id: 'cv',
    keywords: ['cv', 'hoja', 'vida', 'curriculum', 'resume', 'ats', 'empleo', 'entrevista', 'interview'],
    phrases: ['hoja de vida', 'optimizacion de cv', 'filtros ats', 'cv optimization'],
    weight: 1.5,
    es: {
      text: '**Optimización de CV ATS: $19 USD** *(antes $84 USD)*\nDiseño profesional, palabras clave estratégicas y formato pensado para filtros ATS y reclutadores.',
      actions: [
        { label: 'Ver Optimización CV', type: 'navigate', page: 'optimizacion-cv' },
        { label: 'Pedir mi CV ($19 USD)', type: 'whatsapp', message: 'Hola Juan Pablo, quiero optimizar mi CV ($19 USD)' },
      ],
      suggestions: ['¿Qué métodos de pago acepta?', '¿Cómo contacto a Juan Pablo?'],
    },
    en: {
      text: '**ATS CV Optimization: $19 USD** *(was $84 USD)*\nClean resume layout, strategic keywords, and ATS-friendly formatting.',
      actions: [
        { label: 'View CV Service', type: 'navigate', page: 'optimizacion-cv' },
        { label: 'Order CV ($19 USD)', type: 'whatsapp', message: 'Hi Juan Pablo, I want to optimize my CV ($19 USD)' },
      ],
      suggestions: ['Payment methods', 'Contact Juan Pablo'],
    },
  },
  {
    id: 'templates',
    keywords: ['plantilla', 'plantillas', 'gastos', 'habitos', 'finanzas', '50/30/20', 'heatmap', 'rachas', 'template', 'templates', 'expense', 'habit', 'garantia'],
    phrases: ['control de gastos', 'rastreo de habitos', 'plantilla excel', 'habit tracker', 'expense control'],
    weight: 1.5,
    es: {
      text: '**Plantillas Excel: $7 USD / 19.000 COP c/u**\n\n• **Control de Gastos:** Regla 50/30/20, gráficos y **garantía de 7 días**.\n• **Rastreo de Hábitos 2027:** Checkboxes, heatmap anual y rachas.',
      actions: [
        { label: 'Plantilla Gastos', type: 'navigate', page: 'plantilla-gastos' },
        { label: 'Plantilla Hábitos', type: 'navigate', page: 'plantilla-habitos' },
      ],
      suggestions: ['¿Qué métodos de pago acepta?', 'Clases de Excel Avanzado'],
    },
    en: {
      text: '**Excel Templates: $7 USD / 19,000 COP each**\n\n• **Expense Control:** 50/30/20 rule, charts & **7-day guarantee**.\n• **Habit Tracker 2027:** Checkboxes, annual heatmap & streaks.',
      actions: [
        { label: 'Expense Template', type: 'navigate', page: 'plantilla-gastos' },
        { label: 'Habit Template', type: 'navigate', page: 'plantilla-habitos' },
      ],
      suggestions: ['Payment methods', 'Advanced Excel classes'],
    },
  },
  {
    id: 'sales',
    keywords: ['garaje', 'marketplace', 'mercadolibre', 'vender', 'venta online', 'sell'],
    phrases: ['venta de garaje', 'venta online', 'online sales'],
    weight: 1.4,
    es: {
      text: '**Venta Online (Marketplace y MercadoLibre)**\nRevisa los perfiles verificados o solicita asesoría para publicar y optimizar tus ventas online.',
      actions: [
        { label: 'Ver Venta Online', type: 'navigate', page: 'ventas-online' },
        { label: 'WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, me interesa venta online en Marketplace y MercadoLibre' },
      ],
      suggestions: ['¿Qué otros servicios hay?', '¿Cómo contacto a Juan Pablo?'],
    },
    en: {
      text: '**Online Sales (Marketplace & MercadoLibre)**\nBrowse verified listings or ask for guidance on selling online.',
      actions: [
        { label: 'View Online Sales', type: 'navigate', page: 'ventas-online' },
        { label: 'WhatsApp', type: 'whatsapp', message: "Hi Juan Pablo, I'm interested in online sales" },
      ],
      suggestions: ['Other services', 'Contact Juan Pablo'],
    },
  },
  {
    id: 'stack',
    keywords: ['stack', 'tecnologia', 'tecnologias', 'lenguaje', 'lenguajes', 'react', 'vite', 'tailwind', 'node', 'python', 'sql', 'mysql', 'git', 'github', 'kotlin', 'shopify', 'wordpress', 'canva', 'hubspot', 'tech', 'herramientas', 'tools'],
    phrases: ['que tecnologias', 'stack tecnologico', 'tech stack', 'que herramientas'],
    weight: 1.4,
    es: {
      text: '**Stack técnico:** HTML5, CSS3, JS/TS, **React**, Vite, Tailwind CSS, Node.js, **Python**, SQL/MySQL, Git/GitHub y **Kotlin**.\n**Herramientas:** Shopify, WordPress, Canva, HubSpot, Masivian, EmailJS, Google Ads, Meta Business Suite, Analytics y Power BI.',
      actions: [
        { label: 'Ver GitHub', type: 'github' },
        { label: 'Ir al contacto', type: 'contact' },
      ],
      suggestions: ['¿Qué servicios ofrece?', 'Ver apps con IA'],
    },
    en: {
      text: '**Tech stack:** HTML5, CSS3, JS/TS, **React**, Vite, Tailwind CSS, Node.js, **Python**, SQL/MySQL, Git/GitHub, and **Kotlin**.\n**Tools:** Shopify, WordPress, Canva, HubSpot, Masivian, EmailJS, Google Ads, Meta Business Suite, Analytics, and Power BI.',
      actions: [
        { label: 'View GitHub', type: 'github' },
        { label: 'Go to contact', type: 'contact' },
      ],
      suggestions: ['Services offered', 'Explore AI apps'],
    },
  },
  {
    id: 'payments',
    keywords: ['pago', 'pagos', 'pagar', 'paypal', 'pse', 'efecty', 'nequi', 'transferencia', 'tarjeta', 'llaves', 'mercadopago', 'reembolso', 'payment', 'pay', 'refund'],
    phrases: ['metodos de pago', 'como pagar', 'formas de pago', 'payment methods', 'how to pay'],
    weight: 1.45,
    es: {
      text: '**Métodos de pago:**\n• **Colombia:** Transferencia, Llaves, PSE, Nequi, Efecty, MercadoPago y tarjetas.\n• **Internacional:** PayPal y tarjetas.\n\nTodo se confirma por escrito antes de iniciar.',
      actions: [
        { label: 'Ir al formulario', type: 'contact' },
        { label: 'WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, tengo una consulta sobre pagos' },
      ],
      suggestions: ['¿Cuánto cuesta una web o CV?', '¿Dónde está ubicado?'],
    },
    en: {
      text: '**Payment methods:**\n• **Colombia:** Bank transfer, digital keys, PSE, Nequi, Efecty, MercadoPago & cards.\n• **International:** PayPal & cards.\n\nScope and payment terms are confirmed in writing before starting.',
      actions: [
        { label: 'Go to contact', type: 'contact' },
        { label: 'WhatsApp', type: 'whatsapp', message: 'Hi Juan Pablo, I have a question about payment methods' },
      ],
      suggestions: ['Website or CV pricing', 'Location'],
    },
  },
  {
    id: 'contact',
    keywords: ['contacto', 'contactar', 'escribir', 'hablar', 'correo', 'email', 'whatsapp', 'redes', 'linkedin', 'instagram', 'facebook', 'tiktok', 'telegram', 'contact', 'reach', 'message'],
    phrases: ['como contacto', 'como la consigo', 'como lo consigo', 'como compro', 'how to get', 'how to buy', 'how to contact'],
    weight: 1.4,
    es: {
      text: '**Canales directos:**\n• **Correo:** `contact.juannppgd@gmail.com`\n• **WhatsApp:** `wa.me/juannppgd`\n• **Redes / GitHub:** `@juannppgd`\n• O usa el formulario de contacto al final de la página.',
      actions: [
        { label: 'Ir al formulario', type: 'contact' },
        { label: 'Abrir WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, te contacto desde tu portafolio' },
        { label: 'Enviar correo', type: 'email' },
      ],
      suggestions: ['¿Qué métodos de pago acepta?', 'Compartir portafolio'],
    },
    en: {
      text: '**Direct channels:**\n• **Email:** `contact.juannppgd@gmail.com`\n• **WhatsApp:** `wa.me/juannppgd`\n• **Socials / GitHub:** `@juannppgd`\n• Or use the contact form at the bottom of the page.',
      actions: [
        { label: 'Go to contact', type: 'contact' },
        { label: 'Open WhatsApp', type: 'whatsapp', message: 'Hi Juan Pablo, reaching out from your portfolio' },
        { label: 'Send email', type: 'email' },
      ],
      suggestions: ['Payment methods', 'Share portfolio'],
    },
  },
  {
    id: 'share',
    keywords: ['compartir', 'share', 'recomendar', 'enlace', 'link'],
    phrases: ['compartir pagina', 'compartir web', 'share website'],
    weight: 1.5,
    es: {
      text: '¡Gracias por compartir! Abre el menú para enviarlo por WhatsApp, Facebook, Telegram o copiar el enlace.',
      actions: [{ label: 'Compartir web', type: 'share' }],
      suggestions: ['¿Qué servicios ofrece?', 'Ir al contacto'],
    },
    en: {
      text: 'Thanks for sharing! Open the modal to share via WhatsApp, Facebook, Telegram, or copy the link.',
      actions: [{ label: 'Share site', type: 'share' }],
      suggestions: ['Services offered', 'Go to contact'],
    },
  },
  {
    id: 'meeting_booking',
    keywords: ['agendar', 'agenda', 'reunion', 'reuniones', 'cita', 'citas', 'meet', 'google meet', 'calendario', 'calendar', 'llamada', 'disponibilidad', 'disponible', 'horario', 'horarios', 'schedule', 'book', 'booking', 'meeting', 'call', 'availability', 'appointment'],
    phrases: ['agendar reunion', 'agendar una reunion', 'agendar cita', 'videollamada', 'reunion por meet', 'google calendar', 'book a meeting', 'schedule a call', 'schedule a meeting'],
    weight: 1.65,
    es: {
      text: 'Puedo ayudarte a coordinar una reunión por **Google Meet** con Juan Pablo.\n\nIndícame el **día y horario aproximado** que te queda bien (mínimo 2 horas de anticipación) y consulto su agenda para proponerte opciones disponibles.',
      actions: [
        { label: 'WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, quiero agendar una reunión por Google Meet' },
        { label: 'Ir al contacto', type: 'contact' },
      ],
      suggestions: ['Mañana en la tarde', 'Esta semana por la mañana'],
    },
    en: {
      text: 'I can help you schedule a **Google Meet** call with Juan Pablo.\n\nShare the **day and approximate time** that works best for you (at least 2 hours notice) and I will check his calendar for matching options.',
      actions: [
        { label: 'WhatsApp', type: 'whatsapp', message: 'Hi Juan Pablo, I would like to schedule a Google Meet call' },
        { label: 'Go to contact', type: 'contact' },
      ],
      suggestions: ['Tomorrow afternoon', 'This week in the morning'],
    },
  },
  {
    id: 'thanks',
    keywords: ['gracias', 'genial', 'perfecto', 'excelente', 'super', 'vale', 'ok', 'adios', 'chao', 'bye', 'thanks', 'thank', 'great', 'awesome'],
    phrases: ['muchas gracias', 'thank you'],
    weight: 0.9,
    es: {
      text: '¡Con gusto! Cuando quieras cotizar o probar una app, aquí estoy o escríbele directo a Juan Pablo.',
      actions: [
        { label: 'Ir al contacto', type: 'contact' },
        { label: 'WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, quiero conversar sobre un proyecto' },
      ],
      suggestions: ['Ver apps con IA', '¿Qué servicios ofrece?'],
    },
    en: {
      text: "You're welcome! Anytime you're ready to start a project or try an app, just ask or message Juan Pablo directly.",
      actions: [
        { label: 'Go to contact', type: 'contact' },
        { label: 'WhatsApp', type: 'whatsapp', message: "Hi Juan Pablo, I'd love to discuss a project" },
      ],
      suggestions: ['Explore AI apps', 'Services offered'],
    },
  },
]

function detectSpecificApp(query: string): SpecificApp | null {
  const norm = normalize(query)
  for (const app of SPECIFIC_APPS) {
    for (const kw of app.keywords) {
      const nkw = normalize(kw)
      if (nkw.includes(' ') ? norm.includes(nkw) : norm.split(' ').includes(nkw)) {
        return app
      }
    }
  }
  return null
}

function getLastAppFromHistory(history: ChatTurn[]): SpecificApp | null {
  for (let i = history.length - 1; i >= 0; i--) {
    const app = detectSpecificApp(history[i].content)
    if (app) return app
  }
  return null
}

function scoreTopic(topic: KnowledgeTopic, rawQuery: string, tokens: string[]): number {
  let score = 0
  const normQuery = normalize(rawQuery)

  for (const phrase of topic.phrases) {
    if (normQuery.includes(normalize(phrase))) {
      score += 5
    }
  }

  for (const kw of topic.keywords) {
    const nkw = normalize(kw)
    if (tokens.includes(nkw)) {
      score += 3
    } else if (nkw.length >= 4 && tokens.some((t) => t.startsWith(nkw.slice(0, 4)) || nkw.startsWith(t.slice(0, 4)))) {
      score += 1.2
    }
  }

  return score * (topic.weight ?? 1)
}

function inferActionsAndSuggestions(
  query: string,
  replyText: string,
  lang: 'es' | 'en',
): { actions: AiAction[]; suggestions: string[] } {
  const q = normalize(query)
  const isShortOrGeneric = q.length < 10 || /^(hola|hi|hello|hey|buenas|ok|gracias|thanks|mas info|more info|ayuda|help)\b/.test(q)
  const source = isShortOrGeneric ? `${q} ${normalize(replyText)}` : q

  const has = (re: RegExp) => re.test(source)

  const specificApp = SPECIFIC_APPS.find((app) => {
    const appName = normalize(app.name).replace(/\s+/g, '\\s*')
    return new RegExp(`\\b${appName}\\b`).test(q)
  })
  if (specificApp) {
    return lang === 'en'
      ? {
          actions: [
            { label: `Ask about ${specificApp.name}`, type: 'whatsapp', message: `Hi Juan Pablo, I'm interested in the ${specificApp.name} app` },
            { label: 'Explore AI Apps', type: 'navigate', page: 'ia-apps' },
          ],
          suggestions: ['How do I get the apps?', 'See all AI apps'],
        }
      : {
          actions: [
            { label: `Pedir ${specificApp.name}`, type: 'whatsapp', message: `Hola Juan Pablo, estoy interesado en la app ${specificApp.name}` },
            { label: 'Ver Apps con IA', type: 'navigate', page: 'ia-apps' },
          ],
          suggestions: ['¿Cómo se consiguen las apps?', 'Ver todas las apps'],
        }
  }

  // Scheduling / calendar intent
  if (has(/\b(agendar|agenda|reunion|reuniones|cita|citas|meet|calendario|calendar|llamada|disponib|horario|horarios|schedule|book|booking|meeting|appointment)\b/)) {
    return lang === 'en'
      ? {
          actions: [
            { label: 'Go to contact', type: 'contact' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hi Juan Pablo, I want to schedule a Google Meet call' },
          ],
          suggestions: ['Tomorrow afternoon', 'Services offered'],
        }
      : {
          actions: [
            { label: 'Ir al contacto', type: 'contact' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, quiero agendar una reunión por Google Meet' },
          ],
          suggestions: ['Mañana en la tarde', '¿Qué servicios ofrece?'],
        }
  }

  // Strict word boundaries so "ats" NEVER matches inside "whatsapp"
  if (has(/\b(cv|ats|hoja de vida|curriculum|resume)\b/)) {
    return lang === 'en'
      ? {
          actions: [
            { label: 'CV Optimization', type: 'navigate', page: 'optimizacion-cv' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hi Juan Pablo, I want to optimize my CV' },
          ],
          suggestions: ['How much is CV optimization?', 'Payment methods'],
        }
      : {
          actions: [
            { label: 'Optimización CV', type: 'navigate', page: 'optimizacion-cv' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, quiero optimizar mi hoja de vida' },
          ],
          suggestions: ['¿Cuánto cuesta optimizar el CV?', '¿Qué métodos de pago acepta?'],
        }
  }

  if (has(/\b(gastos|50\/30\/20|expense|expenses)\b/)) {
    return lang === 'en'
      ? {
          actions: [
            { label: 'Expense Template', type: 'navigate', page: 'plantilla-gastos' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hi Juan Pablo, I want the Expense Control template' },
          ],
          suggestions: ['How much are the templates?', 'Payment methods'],
        }
      : {
          actions: [
            { label: 'Plantilla Gastos', type: 'navigate', page: 'plantilla-gastos' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, me interesa la plantilla de Control de Gastos' },
          ],
          suggestions: ['¿Cuánto cuestan las plantillas?', '¿Qué métodos de pago acepta?'],
        }
  }

  if (has(/\b(habitos|habit|habits|heatmap|rachas|streaks)\b/)) {
    return lang === 'en'
      ? {
          actions: [
            { label: 'Habit Template', type: 'navigate', page: 'plantilla-habitos' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hi Juan Pablo, I want the 2027 Habit Tracker template' },
          ],
          suggestions: ['How much are the templates?', 'Payment methods'],
        }
      : {
          actions: [
            { label: 'Plantilla Hábitos', type: 'navigate', page: 'plantilla-habitos' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, me interesa la plantilla de Rastreo de Hábitos 2027' },
          ],
          suggestions: ['¿Cuánto cuestan las plantillas?', '¿Qué métodos de pago acepta?'],
        }
  }

  if (has(/\b(agentes? de ia|automatizacion|automation|chatbot|bot de whatsapp)\b/)) {
    return lang === 'en'
      ? {
          actions: [
            { label: 'AI Automation', type: 'navigate', page: 'ia-local' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hi Juan Pablo, I want to automate my business with AI agents' },
          ],
          suggestions: ['How long does setup take?', 'Which AI models do you use?'],
        }
      : {
          actions: [
            { label: 'Automatización IA', type: 'navigate', page: 'ia-local' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, quiero automatizar mi negocio con agentes de IA' },
          ],
          suggestions: ['¿Cuánto tarda la implementación?', '¿Qué modelos de IA usa?'],
        }
  }

  if (has(/\b(apps con ia|ai apps|apk|aplicaciones con ia|android)\b/)) {
    return lang === 'en'
      ? {
          actions: [
            { label: 'Explore AI Apps', type: 'navigate', page: 'ia-apps' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hi Juan Pablo, I have a question about your AI apps' },
          ],
          suggestions: ['How do I get the apps?', 'Are they on Google Play?'],
        }
      : {
          actions: [
            { label: 'Ver Apps con IA', type: 'navigate', page: 'ia-apps' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, tengo una pregunta sobre tus apps con IA' },
          ],
          suggestions: ['¿Cómo se consiguen las apps?', '¿Están en Google Play?'],
        }
  }

  if (has(/\b(clases?|mentoria|mentorias|programacion|programming|excel avanzado|power query|vba)\b/)) {
    return lang === 'en'
      ? {
          actions: [
            { label: '1-on-1 Classes', type: 'navigate', page: 'clases-programacion' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hi Juan Pablo, I want to book 1-on-1 classes' },
          ],
          suggestions: ['Does it include a certificate?', 'Which languages do you teach?'],
        }
      : {
          actions: [
            { label: 'Ver clases 1 a 1', type: 'navigate', page: 'clases-programacion' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, quiero agendar clases 1 a 1' },
          ],
          suggestions: ['¿Incluye certificado?', '¿Qué lenguajes enseña?'],
        }
  }

  if (has(/\b(apoyo academico|trabajos|evaluaciones|universidad|academico|academic)\b/)) {
    return lang === 'en'
      ? {
          actions: [
            { label: 'Academic Support', type: 'navigate', page: 'apoyo-academico' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hi Juan Pablo, I need academic support' },
          ],
          suggestions: ['How do I request a quote?', 'Payment methods'],
        }
      : {
          actions: [
            { label: 'Apoyo Académico', type: 'navigate', page: 'apoyo-academico' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, necesito apoyo académico' },
          ],
          suggestions: ['¿Cómo solicito una cotización?', '¿Qué métodos de pago acepta?'],
        }
  }

  if (has(/\b(marketplace|mercadolibre|mercado libre|venta de garaje|ventas online|online sales)\b/)) {
    return lang === 'en'
      ? {
          actions: [
            { label: 'Online Sales', type: 'navigate', page: 'ventas-online' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hi Juan Pablo, I want help selling on Marketplace / MercadoLibre' },
          ],
          suggestions: ['How does online sales work?', 'Payment methods'],
        }
      : {
          actions: [
            { label: 'Venta Online', type: 'navigate', page: 'ventas-online' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, quiero asesoría para vender en Marketplace / MercadoLibre' },
          ],
          suggestions: ['¿Cómo funciona la venta online?', '¿Qué métodos de pago acepta?'],
        }
  }

  if (has(/\b(marketing|redes|social media|seo|sem|google ads|meta|campana|campanas|publicidad)\b/)) {
    return lang === 'en'
      ? {
          actions: [
            { label: 'Request consultation', type: 'contact' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hi Juan Pablo, I want a Digital Marketing consultation' },
          ],
          suggestions: ['What is included in 35% OFF?', 'Do you work internationally?'],
        }
      : {
          actions: [
            { label: 'Solicitar asesoría', type: 'contact' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, quiero una asesoría de Marketing Digital 360°' },
          ],
          suggestions: ['¿Qué incluye el 35% OFF?', '¿Trabaja con clientes internacionales?'],
        }
  }

  if (has(/\b(web|pagina|paginas|sitio|sitios|website|software|landing|tienda|ecommerce|kotlin|app a medida|aplicacion a medida)\b/)) {
    return lang === 'en'
      ? {
          actions: [
            { label: 'Request a quote', type: 'contact' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hi Juan Pablo, I want a quote for a website or app' },
          ],
          suggestions: ['How long does a website take?', 'What is included in 25% OFF?'],
        }
      : {
          actions: [
            { label: 'Cotizar proyecto', type: 'contact' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, quiero cotizar una página web o app' },
          ],
          suggestions: ['¿Cuánto tarda una página web?', '¿Qué incluye el 25% OFF?'],
        }
  }

  return lang === 'en'
    ? {
        actions: [
          { label: 'Go to contact', type: 'contact' },
          { label: 'WhatsApp', type: 'whatsapp', message: 'Hi Juan Pablo, I have a question from your website' },
        ],
        suggestions: ['What services do you offer?', 'Payment methods'],
      }
    : {
        actions: [
          { label: 'Ir al contacto', type: 'contact' },
          { label: 'WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, tengo una consulta desde tu web' },
        ],
        suggestions: ['¿Qué servicios ofrece?', '¿Qué métodos de pago acepta?'],
      }
}

export function answerPortfolioQuestion(query: string, lang: 'es' | 'en', history: ChatTurn[] = []): AiReply {
  const norm = normalize(query)
  const tokens = tokenize(query)

  // 1. Contextual follow-up for a previously discussed AI app (e.g. "how do I get it?", "¿cómo la consigo?", "¿cuánto cuesta?")
  const isFollowUpAcquire = /(consigo|adquiero|compro|descarg|obteng|precio|cuesta|vale|get it|buy it|download|how much|cost|price)/.test(norm)
  const directApp = detectSpecificApp(query)
  if (!directApp && isFollowUpAcquire) {
    const lastApp = getLastAppFromHistory(history)
    if (lastApp) {
      return lang === 'en'
        ? {
            text: `**${lastApp.name}** is delivered as a direct Android **APK** with a one-time payment (no subscriptions). Message Juan Pablo on WhatsApp to confirm price, availability, and setup support.`,
            actions: [
              { label: `Ask about ${lastApp.name}`, type: 'whatsapp', message: `Hi Juan Pablo, I'm interested in the ${lastApp.name} app` },
              { label: 'View AI Apps', type: 'navigate', page: 'ia-apps' },
            ],
            suggestions: ['Are they on Google Play?', 'Payment methods'],
            source: 'local',
          }
        : {
            text: `**${lastApp.name}** se entrega como **APK directo** para Android con pago único (sin suscripciones). Escríbele a Juan Pablo por WhatsApp para confirmar precio, disponibilidad y acompañamiento en la instalación.`,
            actions: [
              { label: `Pedir ${lastApp.name}`, type: 'whatsapp', message: `Hola Juan Pablo, estoy interesado en la app ${lastApp.name}` },
              { label: 'Ver catálogo Apps', type: 'navigate', page: 'ia-apps' },
            ],
            suggestions: ['¿Están en Google Play?', '¿Qué métodos de pago acepta?'],
            source: 'local',
          }
    }
  }

  // 2. Direct question about a specific AI app (Recomp, FotoVende, etc.)
  if (directApp) {
    const info = directApp[lang]
    return lang === 'en'
      ? {
          text: `**${directApp.name}**: ${info.tagline}\n\n${info.desc}\n*Ideal for:* ${info.audience}\n*Delivery:* Direct Android APK, one-time payment, personal WhatsApp support.`,
          actions: [
            { label: `I'm interested in ${directApp.name}`, type: 'whatsapp', message: `Hi Juan Pablo, I'm interested in the ${directApp.name} app` },
            { label: 'Open AI Apps catalog', type: 'navigate', page: 'ia-apps' },
          ],
          suggestions: ['How do I get it?', 'See all AI apps'],
          source: 'local',
        }
      : {
          text: `**${directApp.name}**: ${info.tagline}\n\n${info.desc}\n*Ideal para:* ${info.audience}\n*Entrega:* APK directo para Android, pago único y soporte por WhatsApp.`,
          actions: [
            { label: `Pedir ${directApp.name}`, type: 'whatsapp', message: `Hola Juan Pablo, estoy interesado en la app ${directApp.name}` },
            { label: 'Ver catálogo Apps', type: 'navigate', page: 'ia-apps' },
          ],
          suggestions: ['¿Cómo la consigo?', 'Ver todas las apps'],
          source: 'local',
        }
  }

  // 3. Google Play specific question
  if (/(play store|google play|app store|ios|iphone)/.test(norm)) {
    return lang === 'en'
      ? {
          text: 'Currently, all 10 apps are delivered as a direct **Android APK** while store releases are prepared. Message Juan Pablo on WhatsApp for availability.',
          actions: [
            { label: 'Open AI Apps', type: 'navigate', page: 'ia-apps' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hi Juan Pablo, I have a question about your AI apps' },
          ],
          suggestions: ['Tell me about Recomp', 'Custom app quote'],
          source: 'local',
        }
      : {
          text: 'Por ahora las 10 apps se entregan como **APK directo para Android** (aún no están en Google Play). Escríbele a Juan Pablo por WhatsApp para disponibilidad y acompañamiento.',
          actions: [
            { label: 'Ver catálogo Apps', type: 'navigate', page: 'ia-apps' },
            { label: 'WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, tengo una pregunta sobre tus apps con IA' },
          ],
          suggestions: ['Cuéntame de Recomp', 'Cotizar una app a medida'],
          source: 'local',
        }
  }

  // 4. Score knowledge topics
  const scored = KNOWLEDGE_TOPICS.map((topic) => ({
    topic,
    score: scoreTopic(topic, query, tokens),
  }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)

  if (scored.length > 0 && scored[0].score >= 1.5) {
    const best = scored[0].topic[lang]
    return {
      text: best.text,
      actions: best.actions,
      suggestions: best.suggestions,
      source: 'local',
    }
  }

  return lang === 'en'
    ? {
        text: "I'm trained on **Juan Pablo Gutiérrez Díaz**'s portfolio: web & Kotlin apps, marketing, AI automation, his 10 AI apps, mentoring, CV optimization ($19 USD), and Excel templates ($7 USD).\n\nWhat would you like to check?",
        actions: [
          { label: 'Go to contact', type: 'contact' },
          { label: 'WhatsApp', type: 'whatsapp', message: 'Hi Juan Pablo, I have a question from your website' },
        ],
        suggestions: ['Services & discounts', 'Show me the AI apps'],
        source: 'local',
      }
    : {
        text: 'Tengo toda la info del portafolio de **Juan Pablo Gutiérrez Díaz**: desarrollo web y apps Kotlin, marketing, automatización con IA, sus 10 apps, clases, CV ($19 USD) y plantillas Excel ($7 USD).\n\n¿Qué te gustaría consultar?',
        actions: [
          { label: 'Ir al contacto', type: 'contact' },
          { label: 'WhatsApp', type: 'whatsapp', message: 'Hola Juan Pablo, tengo una consulta desde tu web' },
        ],
        suggestions: ['¿Qué servicios ofrece?', 'Ver apps con IA'],
        source: 'local',
      }
}

export function buildSystemPrompt(lang: 'es' | 'en'): string {
  const languageRule = lang === 'en' ? 'Always answer clearly and concisely in English.' : 'Responde siempre de forma clara, cálida y concisa en español.'
  return [
    `Official AI Assistant for Juan Pablo Gutiérrez Díaz's portfolio (${SITE_URL}). ${languageRule}`,
    'Max 4 short lines or crisp bullets. Never invent unverified prices or claims.',
    `Contact: ${CONTACT_EMAIL} · WhatsApp wa.me/${WHATSAPP_USERNAME} · GitHub ${SOCIAL.GITHUB}.`,
  ].join('\n')
}

export interface BookMeetingInput {
  startIso: string
  clientName: string
  clientEmail: string
  topic?: string
  lang: 'es' | 'en'
  clientTimezone: string
}

export interface BookMeetingResult {
  ok: boolean
  booking?: BookingConfirmationPayload
  error?: string
  code?: string
}

export async function bookCalendarSlot(input: BookMeetingInput): Promise<BookMeetingResult> {
  if (!AI_CHAT_ENDPOINT) {
    return {
      ok: false,
      code: 'CALENDAR_NOT_CONFIGURED',
      error: input.lang === 'en' ? 'Booking service is unavailable right now.' : 'El servicio de agendamiento no está disponible en este momento.',
    }
  }

  const endpoint = `${AI_CHAT_ENDPOINT.replace(/\/+$/, '')}/calendar/book`
  const controller = new AbortController()
  const timeoutId = window.setTimeout(() => controller.abort(), 16_000)

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
      signal: controller.signal,
    })

    const data = (await response.json().catch(() => null)) as
      | (Partial<BookingConfirmationPayload> & { ok?: boolean; error?: string; code?: string })
      | null

    if (response.ok && data?.ok && data.meetLink) {
      return {
        ok: true,
        booking: {
          eventId: data.eventId || '',
          summary: data.summary || '',
          startIso: data.startIso || input.startIso,
          endIso: data.endIso || '',
          meetLink: data.meetLink,
          calendarLink: data.calendarLink || '',
          clientName: data.clientName || input.clientName,
          clientEmail: data.clientEmail || input.clientEmail,
          timezone: data.timezone || 'America/Bogota',
        },
      }
    }

    return {
      ok: false,
      code: data?.code || (response.status === 409 ? 'SLOT_TAKEN' : 'BOOKING_ERROR'),
      error: data?.error || (input.lang === 'en' ? 'Could not confirm the meeting.' : 'No fue posible confirmar la reunión.'),
    }
  } catch {
    return {
      ok: false,
      code: 'NETWORK_ERROR',
      error: input.lang === 'en' ? 'Connection issue while confirming the meeting.' : 'Hubo un problema de conexión al confirmar la reunión.',
    }
  } finally {
    window.clearTimeout(timeoutId)
  }
}

export async function dispatchAiEmailToJuanPablo(
  payload: EmailDispatchPayload,
): Promise<{ ok: boolean; autoReplySent: boolean }> {
  try {
    const emailjs = await import('@emailjs/browser')
    await emailjs.send(
      EMAILJS.SERVICE_ID,
      EMAILJS.TEMPLATE_NOTIFICATION,
      {
        name: payload.clientName,
        email: payload.clientEmail,
        message: payload.message,
      },
      EMAILJS.PUBLIC_KEY,
    )

    await new Promise((resolve) => window.setTimeout(resolve, 1000))

    let autoReplySent = false
    try {
      await emailjs.send(
        EMAILJS.SERVICE_ID,
        EMAILJS.TEMPLATE_AUTO_REPLY,
        {
          to_email: payload.clientEmail,
          from_name: 'Juan Pablo',
          name: payload.clientName,
          message: payload.message,
        },
        EMAILJS.PUBLIC_KEY,
      )
      autoReplySent = true
    } catch {
      autoReplySent = false
    }

    return { ok: true, autoReplySent }
  } catch {
    return { ok: false, autoReplySent: false }
  }
}

export async function askAiAssistant(
  query: string,
  lang: 'es' | 'en',
  history: ChatTurn[],
): Promise<AiReply> {
  if (AI_CHAT_ENDPOINT) {
    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), 16_000)
    const clientTimezone =
      typeof Intl !== 'undefined'
        ? Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/Bogota'
        : 'America/Bogota'

    try {
      const response = await fetch(AI_CHAT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query.slice(0, 500),
          history: history.slice(-6),
          lang,
          timezone: clientTimezone,
        }),
        signal: controller.signal,
      })

      if (response.ok) {
        const data = (await response.json()) as {
          reply?: string
          calendarSlots?: CalendarSlotsPayload
          bookingConfirmation?: BookingConfirmationPayload
          emailDispatch?: EmailDispatchPayload
        }
        if (typeof data.reply === 'string' && data.reply.trim().length > 0) {
          const replyText = data.reply.trim()
          const hasBooking = Boolean(data.bookingConfirmation?.meetLink)
          const hasSlots = Boolean(data.calendarSlots && data.calendarSlots.slots?.length > 0)
          const hasEmailDispatch = Boolean(
            data.emailDispatch?.clientEmail &&
            data.emailDispatch?.clientName &&
            data.emailDispatch?.message,
          )
          const { actions, suggestions } =
            hasBooking || hasSlots || hasEmailDispatch
              ? { actions: [], suggestions: [] }
              : inferActionsAndSuggestions(query, replyText, lang)

          return {
            text: replyText,
            actions,
            suggestions,
            source: 'gemini',
            ...(hasSlots ? { calendarSlots: data.calendarSlots } : {}),
            ...(hasBooking ? { bookingConfirmation: data.bookingConfirmation } : {}),
            ...(hasEmailDispatch ? { emailDispatch: data.emailDispatch } : {}),
          }
        }
      }
    } catch {
      // Seamless fallback to local portfolio AI engine ($0 cost)
    } finally {
      window.clearTimeout(timeoutId)
    }
  }

  await new Promise((resolve) => window.setTimeout(resolve, 280))
  return answerPortfolioQuestion(query, lang, history)
}
