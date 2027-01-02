import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { CONTACT_EMAIL } from '../lib/constants'
import SEOHead from '../components/SEOHead'

type LegalKey = 'privacidad' | 'politica-de-cookies' | 'terminos-y-condiciones' | 'reembolsos'

interface PolicyData {
  title: string
  description: string
  updated: string
  sections: { heading: string; paragraphs: string[] }[]
}

const POLICIES_ES: Record<LegalKey, PolicyData> = {
  privacidad: {
    title: 'Política de privacidad',
    description: 'Política de privacidad y tratamiento de datos personales de juanpablogd.com conforme a la Ley 1581 de 2012 (Colombia) y principios GDPR.',
    updated: '1 de enero de 2027',
    sections: [
      {
        heading: 'Responsable y contacto',
        paragraphs: [
          'El responsable del tratamiento es Juan Pablo Gutiérrez Díaz, titular de este sitio web, domiciliado en Tunja, Boyacá, Colombia. Para consultas o solicitudes sobre datos personales puedes escribir a {email}.',
        ],
      },
      {
        heading: 'Datos que se recogen y finalidades',
        paragraphs: [
          'Si utilizas el formulario de contacto, se solicitan únicamente nombre, correo electrónico y el mensaje que decidas enviar. Se usan para responder tu consulta y, cuando corresponda, gestionar una posible relación comercial. No envíes datos sensibles ni información confidencial de terceros.',
          'Si aceptas las cookies analíticas, Google Analytics puede recibir datos de uso y datos técnicos del navegador para generar estadísticas generales de visitas. La medición no se activa antes de esa elección. El tema visual, el idioma y la preferencia de cookies se guardan en el almacenamiento local de tu navegador.',
        ],
      },
      {
        heading: 'Asistente de inteligencia artificial',
        paragraphs: [
          'Este sitio ofrece un asistente informativo de IA para responder dudas sobre servicios, tecnologías, precios de referencia, aplicaciones y canales de contacto. Sus respuestas son únicamente orientativas y no constituyen una cotización vinculante ni asesoría profesional.',
          'Evita ingresar contraseñas, documentos de identidad, datos financieros o información sensible dentro del chat. En modo local, las consultas se procesan en tu propio navegador sin enviarse a servidores externos. Si en algún momento está habilitado el conector opcional con Google Gemini vía Cloudflare Workers, el texto de tu consulta se procesa únicamente para generar la respuesta y no se almacena en bases de datos propias.',
        ],
      },
      {
        heading: 'Destinatarios, transferencias y conservación',
        paragraphs: [
          'El formulario transmite los datos a EmailJS para el envío del mensaje y la respuesta automática. Google Analytics se carga únicamente con autorización. Estos proveedores pueden tratar datos en infraestructura fuera de Colombia; consulta sus políticas vigentes para conocer ubicaciones y plazos. Este sitio no mantiene una base de datos propia del formulario.',
          'Los mensajes se conservan en los sistemas de correo utilizados para atenderlos y cumplir obligaciones aplicables. Puedes solicitar información sobre el plazo aplicable a tu caso escribiendo a {email}.',
        ],
      },
      {
        heading: 'Tus derechos',
        paragraphs: [
          'Conforme a la Ley 1581 de 2012, el Decreto 1377 de 2013 y normas aplicables, puedes conocer, actualizar y rectificar tus datos; solicitar prueba de la autorización; pedir su supresión o revocar la autorización cuando proceda; y presentar consultas o reclamos ante el responsable o la Superintendencia de Industria y Comercio (SIC). En el marco del GDPR también puedes solicitar acceso, rectificación, supresión, limitación, oposición y portabilidad cuando corresponda.',
          'Para ejercerlos, escribe a {email} indicando tu solicitud y un medio para verificar razonablemente tu identidad. También puedes retirar el consentimiento analítico desde «Gestionar cookies» en el pie de página.',
        ],
      },
      {
        heading: 'Seguridad y cambios',
        paragraphs: [
          'Se aplican medidas razonables de seguridad para proteger la información (incluyendo política CSP estricta y comunicación HTTPS), aunque ningún medio de transmisión en línea garantiza seguridad absoluta. Esta política puede actualizarse; la fecha de revisión se indica al inicio.',
        ],
      },
    ],
  },
  'politica-de-cookies': {
    title: 'Política de cookies',
    description: 'Información sobre el almacenamiento local y las cookies analíticas opcionales utilizadas en juanpablogd.com.',
    updated: '1 de enero de 2027',
    sections: [
      {
        heading: 'Qué utiliza este sitio',
        paragraphs: [
          'El sitio no utiliza cookies publicitarias propias. El almacenamiento local del navegador (localStorage) se usa únicamente para: «theme» (preferencia de modo claro u oscuro), «i18nextLng» (idioma elegido) y «site-cookie-consent» (elección analítica, con vencimiento a los 180 días). Los dos primeros permanecen hasta que los borres desde la configuración del navegador.',
          'Si aceptas analíticas, Google Analytics puede crear cookies de medición, normalmente «_ga» y «_ga_<identificador>». Google define su expiración, habitualmente hasta dos años, y puede cambiarla según la configuración y el navegador.',
          'No se usa sessionStorage. El envío del formulario carga EmailJS solamente cuando decides enviarlo. Las tipografías se solicitan a Google Fonts; los recursos externos pueden recibir datos técnicos de conexión, como la dirección IP, al cargarse.',
        ],
      },
      {
        heading: 'Cómo cambiar o retirar tu elección',
        paragraphs: [
          'Usa «Gestionar cookies» al final de cualquier página para aceptar o retirar el consentimiento analítico. Al retirarlo se detienen las futuras cargas de Google Analytics y se eliminan las cookies analíticas accesibles desde el navegador. Si borras «site-cookie-consent», volverá a mostrarse el aviso.',
          'Los enlaces a redes sociales, GitHub y WhatsApp solo te llevan al servicio externo cuando decides abrirlos. No se incrustan sus widgets ni iframes en esta página.',
        ],
      },
    ],
  },
  'terminos-y-condiciones': {
    title: 'Términos y condiciones',
    description: 'Términos y condiciones de uso del sitio web y contratación de servicios digitales de Juan Pablo Gutiérrez Díaz.',
    updated: '1 de enero de 2027',
    sections: [
      {
        heading: 'Uso del sitio',
        paragraphs: [
          'Este sitio presenta información sobre servicios y recursos digitales de Juan Pablo Gutiérrez Díaz. El uso debe ser lícito y no interferir con su funcionamiento, seguridad o derechos de terceros. La información publicada (incluidas las respuestas del asistente de IA) es general e informativa y no constituye una oferta irrevocable ni asesoría profesional vinculante.',
        ],
      },
      {
        heading: 'Servicios, precios y contratación',
        paragraphs: [
          'El alcance, entregables, precio, calendario, soporte, licencias y forma de pago de cada servicio se acuerdan por escrito antes de iniciar. Los precios, descuentos y condiciones publicados pueden actualizarse y no sustituyen una cotización o contrato confirmado. No se procesan pagos directamente en este sitio.',
        ],
      },
      {
        heading: 'Experiencias de clientes y transparencia comercial',
        paragraphs: [
          'Los testimonios y comentarios destacados en la sección de opiniones representan experiencias sintetizadas de proyectos y asesorías realizadas, presentadas protegiendo la privacidad de sus participantes conforme a la legislación colombiana (Ley 1480 de 2011).',
        ],
      },
      {
        heading: 'Propiedad intelectual',
        paragraphs: [
          'Los textos, identidad visual, diseños, aplicaciones y materiales propios del sitio están protegidos por las normas aplicables de propiedad intelectual. No se concede licencia para reproducirlos o explotarlos comercialmente sin autorización previa. Las marcas y recursos de terceros pertenecen a sus respectivos titulares.',
        ],
      },
      {
        heading: 'Disponibilidad y responsabilidad',
        paragraphs: [
          'Se procura mantener información y recursos disponibles, pero no se garantiza funcionamiento ininterrumpido ni ausencia absoluta de errores. En la medida permitida por la ley, no se responde por daños derivados del uso de información general, interrupciones o servicios externos; esta limitación no excluye derechos irrenunciables del consumidor.',
        ],
      },
      {
        heading: 'Normativa y contacto',
        paragraphs: [
          'Estos términos se interpretan conforme a la legislación colombiana, sin perjuicio de las normas imperativas que protejan al consumidor. Para preguntas escribe a {email}.',
        ],
      },
    ],
  },
  reembolsos: {
    title: 'Política de cancelaciones y reembolsos',
    description: 'Condiciones de cancelación, derecho de retracto, garantías comerciales y reembolsos conforme al Estatuto del Consumidor colombiano.',
    updated: '1 de enero de 2027',
    sections: [
      {
        heading: 'Antes de contratar',
        paragraphs: [
          'Este sitio no recibe pagos ni completa compras en línea. Antes de pagar un producto o servicio, solicita y conserva la cotización o acuerdo escrito, con alcance, precio, fechas, entregables y condiciones de cancelación.',
        ],
      },
      {
        heading: 'Cancelaciones de servicios',
        paragraphs: [
          'Las solicitudes de cancelación deben enviarse a {email} indicando el servicio y la fecha de contratación. El tratamiento de anticipos, trabajo ya ejecutado y gastos autorizados se determina según el acuerdo escrito y la ley aplicable.',
        ],
      },
      {
        heading: 'Retracto, garantías y reembolsos',
        paragraphs: [
          'En la página de la plantilla de gastos se ofrece una garantía comercial de 7 días con devolución del 100% si no cumple tus expectativas; para solicitarla, escribe a {email} adjuntando el comprobante de compra. Además, cuando resulte aplicable, se respetará el derecho de retracto, las garantías legales y las excepciones previstas en el Estatuto del Consumidor colombiano (Ley 1480 de 2011) y demás normas vigentes.',
          'Para reportar un problema o solicitar retracto/reembolso, escribe a {email} dentro del plazo legal aplicable e indica una descripción del caso. Se confirmará la recepción y el medio/plazo de devolución dependerá del método de pago y del proveedor que procesó la transacción.',
        ],
      },
    ],
  },
}

const POLICIES_EN: Record<LegalKey, PolicyData> = {
  privacidad: {
    title: 'Privacy Policy',
    description: 'Privacy and personal data protection policy for juanpablogd.com under Colombian Law 1581 of 2012 and GDPR principles.',
    updated: 'January 1, 2027',
    sections: [
      {
        heading: 'Data controller & contact',
        paragraphs: [
          'The data controller is Juan Pablo Gutiérrez Díaz, owner of this website, based in Tunja, Boyacá, Colombia. For privacy inquiries or data requests, email {email}.',
          'Note: For legal interpretation under Colombian law, the Spanish version of this policy prevails.',
        ],
      },
      {
        heading: 'Data collected & purposes',
        paragraphs: [
          'When you use the contact form, only your name, email address, and message are collected to respond to your inquiry and coordinate potential services. Please do not submit sensitive personal data or confidential third-party information.',
          'If you accept analytics cookies, Google Analytics may process usage and technical browser data to generate aggregate traffic statistics. Tracking is never activated before your consent. Theme, language, and cookie preferences are stored locally in your browser.',
        ],
      },
      {
        heading: 'AI Assistant',
        paragraphs: [
          'This website provides an informational AI assistant to answer questions about services, stack, reference pricing, apps, and contact options. Replies are informational only and do not constitute a binding quote or professional advice.',
          'Please avoid entering passwords, ID numbers, financial details, or sensitive data into the chat. In local mode, messages are processed inside your browser with no external storage. When the optional Google Gemini connector via Cloudflare Workers is enabled, your message is transmitted solely to generate a reply and is not stored in any proprietary database.',
        ],
      },
      {
        heading: 'Recipients, transfers & retention',
        paragraphs: [
          'Contact form submissions are sent through EmailJS to deliver your message and send the automated confirmation. Google Analytics loads only after consent. These providers may process data outside Colombia under their respective privacy policies. This site does not maintain its own form database.',
          'Messages are kept in the email accounts used to answer them and comply with applicable obligations. Email {email} for details about your specific request.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          'Under Colombian Law 1581 of 2012 (and GDPR where applicable), you may request access, correction, update, deletion, limitation, objection, portability, or proof of authorization regarding your personal data. You can withdraw analytics consent anytime via"Manage cookies" in the footer.',
        ],
      },
      {
        heading: 'Security & updates',
        paragraphs: [
          'Reasonable technical safeguards are applied (including strict Content Security Policy and HTTPS), though no online transmission is 100% immune to risk. The latest revision date is displayed at the top of this page.',
        ],
      },
    ],
  },
  'politica-de-cookies': {
    title: 'Cookie Policy',
    description: 'Details about local storage and optional analytics cookies used on juanpablogd.com.',
    updated: 'January 1, 2027',
    sections: [
      {
        heading: 'What this site uses',
        paragraphs: [
          'This site does not use first-party advertising cookies. Browser localStorage is used strictly for:"theme" (dark/light preference),"i18nextLng" (selected language), and"site-cookie-consent" (analytics consent decision, expiring after 180 days).',
          'If you opt into analytics, Google Analytics may set measurement cookies such as"_ga" and"_ga_<id>", governed by Google\'s standard expiration settings.',
          'No sessionStorage is used. EmailJS loads only when you submit the contact form. Fonts are loaded from Google Fonts, which may receive standard connection metadata such as your IP address.',
        ],
      },
      {
        heading: 'How to update or revoke your choice',
        paragraphs: [
          'Click"Manage cookies" in the footer of any page to accept or withdraw analytics consent. Revoking stops future Google Analytics loads and clears accessible analytics cookies. Deleting"site-cookie-consent" will prompt the banner again.',
          'Links to social networks, GitHub, and WhatsApp only take you to those external platforms when you click them. No third-party social widgets or iframes are embedded.',
        ],
      },
    ],
  },
  'terminos-y-condiciones': {
    title: 'Terms and Conditions',
    description: 'Terms and conditions for using juanpablogd.com and contracting digital services from Juan Pablo Gutiérrez Díaz.',
    updated: 'January 1, 2027',
    sections: [
      {
        heading: 'Site usage',
        paragraphs: [
          'This website presents digital services and resources offered by Juan Pablo Gutiérrez Díaz. You agree to use it lawfully without interfering with security or third-party rights. Published information (including AI assistant replies) is informational and does not constitute a binding offer or professional advice.',
        ],
      },
      {
        heading: 'Services, pricing & contracting',
        paragraphs: [
          'Scope, deliverables, pricing, timeline, support, licenses, and payment terms are confirmed in writing before work begins. Published prices or discounts may change and do not replace a written quote. Payments are not processed directly on this website.',
        ],
      },
      {
        heading: 'Client experiences & transparency',
        paragraphs: [
          'Featured feedback reflects summarized experiences from projects and advisory sessions, displayed in a privacy-conscious format consistent with Colombian consumer protection standards (Law 1480 of 2011).',
        ],
      },
      {
        heading: 'Intellectual property',
        paragraphs: [
          'All original copy, visual identity, designs, apps, and materials belong to Juan Pablo Gutiérrez Díaz and may not be reproduced or exploited commercially without authorization. Third-party trademarks belong to their respective owners.',
        ],
      },
      {
        heading: 'Availability & liability',
        paragraphs: [
          'Reasonable efforts are made to keep the site accurate and available, without guaranteeing uninterrupted operation. To the extent allowed by law, liability does not extend to third-party outages or decisions based on general informational content.',
        ],
      },
      {
        heading: 'Governing law & contact',
        paragraphs: [
          'These terms are governed by the laws of Colombia, without limiting mandatory consumer rights. The Spanish version prevails for legal interpretation. Contact: {email}.',
        ],
      },
    ],
  },
  reembolsos: {
    title: 'Cancellations & Refunds Policy',
    description: 'Cancellation rules, right of withdrawal, commercial warranties, and refund procedures.',
    updated: 'January 1, 2027',
    sections: [
      {
        heading: 'Before purchasing',
        paragraphs: [
          'This website does not collect online payments directly. Before paying for any service or template, request and keep a written quote stating scope, price, dates, deliverables, and cancellation terms.',
        ],
      },
      {
        heading: 'Service cancellations',
        paragraphs: [
          'Cancellation requests must be emailed to {email} stating the service and purchase date. Deposits, completed milestones, and authorized expenses are settled per the written agreement and applicable law.',
        ],
      },
      {
        heading: 'Withdrawals, warranties & refunds',
        paragraphs: [
          'The Expense Control template includes a 7-day commercial satisfaction guarantee; email {email} with your purchase confirmation to request it. Statutory withdrawal rights and warranties under Colombian Law 1480 of 2011 are respected where applicable.',
          'Refund timing and delivery method depend on the payment provider that processed the transaction. Contact {email} for assistance.',
        ],
      },
    ],
  },
}

export default function LegalPage() {
  const location = useLocation()
  const { i18n, t } = useTranslation()
  const isEn = i18n.language?.startsWith('en')
  const slug = location.pathname.slice(1) as LegalKey
  const policy = (isEn ? POLICIES_EN : POLICIES_ES)[slug]
  if (!policy) return null

  return (
    <>
      <SEOHead title={policy.title} description={policy.description} path={`/${slug}`} />
      <main id="main-content">
        <article className="legal-page mx-auto max-w-4xl px-4 sm:px-6 pb-20 pt-28 sm:pt-32 md:px-12">
          <div className="flex items-start justify-between gap-4 mb-3">
            <p className="font-light text-[11px] sm:text-xs uppercase tracking-widest" style={{ color: 'var(--accent2)' }}>
              {t('legalNav.updatedPrefix')} {policy.updated}
            </p>
            <Link
              to="/"
              state={location.state?.returnToContact ? { scrollTo: 'contacto' } : undefined}
              aria-label={t('legalNav.closeAria')}
              title={t('legalNav.closeTitle')}
              className="inline-flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border text-2xl leading-none transition-colors hover:bg-[var(--surface)]"
              style={{ color: 'var(--text)', borderColor: 'var(--border)' }}
            >
              <span aria-hidden="true">×</span>
            </Link>
          </div>
          <h1 className="font-light tracking-[-0.03em] text-2xl sm:text-3xl md:text-5xl mb-10 break-words" style={{ color: 'var(--white)' }}>
            {policy.title}
          </h1>
          {policy.sections.map((section) => (
            <section key={section.heading} className="mb-8">
              <h2 className="font-medium tracking-[-0.01em] text-lg sm:text-xl mb-3" style={{ color: 'var(--white)' }}>
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, index) => (
                <p key={index} className="font-light text-sm leading-relaxed mb-3 break-words" style={{ color: 'var(--text)' }}>
                  {paragraph.split('{email}').map((part, partIndex, parts) => (
                    <span key={partIndex}>
                      {part}
                      {partIndex < parts.length - 1 && (
                        <a href={`mailto:${CONTACT_EMAIL}`} className="underline break-all" style={{ color: 'var(--accent)' }}>
                          {CONTACT_EMAIL}
                        </a>
                      )}
                    </span>
                  ))}
                </p>
              ))}
            </section>
          ))}
          <div className="mt-12 border-t pt-8" style={{ borderColor: 'var(--border)' }}>
            <Link
              to="/"
              state={location.state?.returnToContact ? { scrollTo: 'contacto' } : undefined}
              className="inline-flex min-h-12 items-center gap-3 rounded-full px-6 py-3 font-medium tracking-[-0.01em] text-sm transition-transform hover:-translate-y-0.5"
              style={{ background: 'var(--accent)', color: 'var(--on-accent)' }}
            >
              <span aria-hidden="true">←</span>
              {t('legalNav.backHome')}
            </Link>
          </div>
        </article>
      </main>
    </>
  )
}
