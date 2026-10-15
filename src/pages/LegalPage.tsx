import { Link, useLocation } from 'react-router-dom'
import { CONTACT_EMAIL } from '../lib/constants'
import SEOHead from '../components/SEOHead'

type LegalKey = 'privacidad' | 'politica-de-cookies' | 'terminos-y-condiciones' | 'reembolsos'

const policies: Record<LegalKey, { title: string; updated: string; sections: { heading: string; paragraphs: string[] }[] }> = {
  privacidad: {
    title: 'Política de privacidad',
    updated: '15 de octubre de 2026',
    sections: [
      { heading: 'Responsable y contacto', paragraphs: [
        'El responsable del tratamiento es Juan Pablo Gutiérrez Díaz, titular de este sitio. Para consultas o solicitudes sobre datos personales puedes escribir a {email}.',
      ] },
      { heading: 'Datos que se recogen y finalidades', paragraphs: [
        'Si utilizas el formulario de contacto, se solicitan únicamente nombre, correo electrónico y el mensaje que decidas enviar. Se usan para responder tu consulta y, cuando corresponda, gestionar una posible relación comercial. No envíes datos sensibles ni información de terceros.',
        'Si aceptas las cookies analíticas, Google Analytics puede recibir datos de uso y datos técnicos del navegador para generar estadísticas de visitas. La medición no se activa antes de esa elección. El tema visual, el idioma y la preferencia de cookies se guardan en el almacenamiento local de tu navegador.',
      ] },
      { heading: 'Destinatarios, transferencias y conservación', paragraphs: [
        'El formulario transmite los datos a EmailJS para el envío del mensaje y la respuesta automática. Google Analytics se carga únicamente con autorización. Estos proveedores pueden tratar datos en infraestructura fuera de Colombia; consulta sus políticas y condiciones vigentes para conocer ubicaciones y plazos. Este sitio no mantiene una base de datos propia del formulario.',
        'Los mensajes se conservan en los sistemas de correo utilizados para atenderlos y cumplir obligaciones aplicables; no se fija aquí un plazo técnico que no esté configurado en esos proveedores. Puedes solicitar información sobre el plazo aplicable a tu caso.',
      ] },
      { heading: 'Tus derechos', paragraphs: [
        'Conforme a la Ley 1581 de 2012 y normas aplicables, puedes conocer, actualizar y rectificar tus datos; solicitar prueba de la autorización; pedir su supresión o revocar la autorización cuando proceda; y presentar consultas o reclamos ante el responsable o la Superintendencia de Industria y Comercio. En el marco del GDPR también puedes solicitar acceso, rectificación, supresión, limitación, oposición y portabilidad cuando corresponda.',
        'Para ejercerlos, escribe a la dirección de contacto indicando tu solicitud y un medio para verificar razonablemente tu identidad. Se responderá conforme a los plazos y procedimientos legales aplicables. También puedes retirar el consentimiento analítico desde «Gestionar cookies» en el pie de página.',
      ] },
      { heading: 'Seguridad y cambios', paragraphs: [
        'Se aplican medidas razonables para proteger la información, aunque ningún medio de transmisión o almacenamiento en línea garantiza seguridad absoluta. Esta política puede actualizarse; la fecha de revisión se indica al inicio.',
      ] },
    ],
  },
  'politica-de-cookies': {
    title: 'Política de cookies',
    updated: '15 de octubre de 2026',
    sections: [
      { heading: 'Qué utiliza este sitio', paragraphs: [
        'El sitio no utiliza cookies publicitarias propias. El almacenamiento local del navegador se usa para: «theme» (preferencia de tema), «i18nextLng» (idioma) y «site-cookie-consent» (elección analítica, con vencimiento a los 180 días). Los dos primeros permanecen hasta que los borres desde la configuración del navegador.',
        'Si aceptas analíticas, Google Analytics puede crear cookies de medición, normalmente «_ga» y «_ga_<identificador>». Google define su expiración, habitualmente hasta dos años, y puede cambiarla según la configuración y el navegador. El sitio no define una duración propia para esas cookies.',
        'No se usa sessionStorage. El envío del formulario carga EmailJS solamente cuando decides enviarlo. Las vistas previas de proyectos se sirven desde motionsites.ai; Google Fonts se solicita al proveedor de fuentes. Son recursos externos que pueden recibir datos técnicos de conexión, como la dirección IP, al cargarse.',
      ] },
      { heading: 'Cómo cambiar o retirar tu elección', paragraphs: [
        'Usa «Gestionar cookies» al final de cualquier página para aceptar o retirar el consentimiento analítico. Al retirarlo se detienen las futuras cargas de Google Analytics. También puedes borrar los datos del sitio en la configuración del navegador; si borras «site-cookie-consent», volverá a mostrarse el aviso.',
        'Los enlaces a redes sociales y WhatsApp solo te llevan al servicio externo cuando decides abrirlos. No se incrustan sus widgets ni iframes en esta página.',
      ] },
    ],
  },
  'terminos-y-condiciones': {
    title: 'Términos y condiciones',
    updated: '15 de octubre de 2026',
    sections: [
      { heading: 'Uso del sitio', paragraphs: [
        'Este sitio presenta información sobre servicios y recursos digitales de Juan Pablo Gutiérrez Díaz. El uso debe ser lícito y no interferir con su funcionamiento, seguridad o derechos de terceros. La información del sitio es general y no constituye una oferta irrevocable ni asesoría profesional.',
      ] },
      { heading: 'Servicios, precios y contratación', paragraphs: [
        'El alcance, entregables, precio, calendario, soporte, licencias y forma de pago de cada servicio se acuerdan por escrito antes de iniciar. Los precios o promociones publicados pueden cambiar y no sustituyen una cotización o contrato confirmado. No se procesan pagos directamente en este sitio.',
      ] },
      { heading: 'Propiedad intelectual', paragraphs: [
        'Los textos, identidad visual, diseños y materiales propios del sitio están protegidos por las normas aplicables. No se concede una licencia para reproducirlos o explotarlos comercialmente sin autorización. Los nombres y recursos de terceros pertenecen a sus respectivos titulares.',
      ] },
      { heading: 'Disponibilidad y responsabilidad', paragraphs: [
        'Se procura mantener información y recursos disponibles, pero no se garantiza funcionamiento ininterrumpido ni ausencia de errores. En la medida permitida por la ley, no se responde por daños derivados del uso de información general, interrupciones o servicios externos; esta limitación no excluye derechos irrenunciables del consumidor ni responsabilidad que legalmente no pueda limitarse.',
      ] },
      { heading: 'Normativa y contacto', paragraphs: [
        'Estos términos se interpretan conforme a la legislación colombiana, sin perjuicio de las normas imperativas que protejan al consumidor. Para preguntas escribe a {email}.',
      ] },
    ],
  },
  reembolsos: {
    title: 'Política de cancelaciones y reembolsos',
    updated: '15 de octubre de 2026',
    sections: [
      { heading: 'Antes de contratar', paragraphs: [
        'Este sitio no recibe pagos ni completa compras en línea. Antes de pagar un producto o servicio, solicita y conserva la cotización o acuerdo escrito, con alcance, precio, fechas, entregables y condiciones de cancelación.',
      ] },
      { heading: 'Cancelaciones de servicios', paragraphs: [
        'Las solicitudes de cancelación deben enviarse a {email} indicando el servicio y la fecha de contratación. El tratamiento de anticipos, trabajo ya ejecutado y gastos autorizados se determina según el acuerdo escrito y la ley aplicable. No se promete un reembolso automático ni se renuncia a derechos legales del consumidor.',
      ] },
      { heading: 'Retracto, garantías y reembolsos', paragraphs: [
        'En la página de la plantilla de gastos se anuncia una garantía comercial de 7 días con devolución del 100% si no te satisface; para solicitarla, escribe a {email} e indica la compra. Además, cuando resulte aplicable, se respetará el derecho de retracto, las garantías legales y las excepciones previstas en el Estatuto del Consumidor colombiano y demás normas vigentes. La aplicación puede depender de la naturaleza del producto o servicio y de si su ejecución comenzó con autorización. Las condiciones particulares y legales prevalecen sobre este resumen.',
        'Para reportar un problema o solicitar retracto/reembolso, escribe a {email} dentro del plazo legal aplicable y adjunta la confirmación de compra y una descripción del caso. Se confirmará la recepción y el trámite se realizará dentro de los plazos legales. El medio y plazo de devolución dependerán del método de pago y del proveedor que procesó la transacción.',
      ] },
    ],
  },
}

export default function LegalPage() {
  const location = useLocation()
  const slug = location.pathname.slice(1) as LegalKey
  const policy = policies[slug]
  if (!policy) return null

  return (
    <>
      <SEOHead title={policy.title} description={`${policy.title} del sitio de Juan Pablo Gutiérrez Díaz.`} path={`/${slug}`} />
      <main id="main-content">
        <article className="legal-page mx-auto max-w-4xl px-6 pb-20 pt-32 md:px-12">
          <div className="flex items-start justify-between gap-4 mb-3">
            <p className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--accent2)' }}>
              Información legal · Actualizada: {policy.updated}
            </p>
            <Link
              to="/"
              state={location.state?.returnToContact ? { scrollTo: 'contacto' } : undefined}
              aria-label="Cerrar y volver al inicio"
              title="Volver al inicio"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-2xl leading-none transition-colors hover:bg-[var(--surface)]"
              style={{ color: 'var(--text)', borderColor: 'var(--border)' }}
            >
              <span aria-hidden="true">×</span>
            </Link>
          </div>
          <h1 className="font-syne font-black text-3xl md:text-5xl mb-10" style={{ color: 'var(--white)' }}>{policy.title}</h1>
          {policy.sections.map((section) => (
            <section key={section.heading} className="mb-8">
              <h2 className="font-syne font-bold text-xl mb-3" style={{ color: 'var(--white)' }}>{section.heading}</h2>
              {section.paragraphs.map((paragraph, index) => (
                <p key={index} className="font-mono leading-relaxed mb-3" style={{ color: 'var(--text)' }}>
                  {paragraph.split('{email}').map((part, partIndex, parts) => (
                    <span key={partIndex}>
                      {part}
                      {partIndex < parts.length - 1 && <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a>}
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
              className="inline-flex min-h-12 items-center gap-3 rounded-full px-6 py-3 font-syne font-bold transition-transform hover:-translate-y-0.5"
              style={{ background: 'var(--accent)', color: 'var(--on-accent)' }}
            >
              <span aria-hidden="true">←</span>
              Volver al inicio
            </Link>
          </div>
        </article>
      </main>
    </>
  )
}
