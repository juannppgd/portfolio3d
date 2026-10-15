import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useConsent } from '../context/ConsentContext'

export default function CookieBanner() {
  const { consent, settingsOpen, saveConsent, openSettings, closeSettings } = useConsent()
  const [analyticsDraft, setAnalyticsDraft] = useState(false)
  const visible = consent === null || settingsOpen

  useEffect(() => {
    if (settingsOpen) setAnalyticsDraft(consent?.analytics ?? false)
  }, [consent?.analytics, settingsOpen])

  if (!visible) return null

  return (
    <aside
      aria-label="Preferencias de cookies"
      className="fixed bottom-4 left-4 right-4 z-[80] mx-auto max-w-3xl rounded-2xl p-5 shadow-2xl"
      style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
    >
      <h2 className="font-syne font-bold text-lg mb-2" style={{ color: 'var(--white)' }}>
        {settingsOpen ? 'Configura tus cookies' : 'Privacidad y cookies'}
      </h2>
      <p className="font-mono text-sm leading-relaxed mb-4" style={{ color: 'var(--text)' }}>
        Usamos almacenamiento esencial para recordar tus preferencias y, solo si lo autorizas, Google Analytics para medir visitas.
        Puedes cambiar tu decisión cuando quieras. Consulta la <Link className="underline" to="/politica-de-cookies">política de cookies</Link>.
      </p>

      {settingsOpen && (
        <fieldset className="mb-4 space-y-3">
          <legend className="font-syne font-bold mb-2" style={{ color: 'var(--white)' }}>Categorías</legend>
          <label className="flex items-start gap-3 font-mono text-sm" style={{ color: 'var(--text)' }}>
            <input type="checkbox" checked disabled aria-label="Cookies técnicas siempre activas" />
            <span><strong>Necesarias</strong> — tema, idioma y registro de tu elección de cookies. No se pueden desactivar aquí.</span>
          </label>
          <label className="flex items-start gap-3 font-mono text-sm" style={{ color: 'var(--text)' }}>
            <input
              type="checkbox"
              checked={analyticsDraft}
              onChange={(event) => setAnalyticsDraft(event.target.checked)}
            />
            <span><strong>Analíticas</strong> — Google Analytics; permite conocer el uso general del sitio.</span>
          </label>
        </fieldset>
      )}

      <div className="flex flex-wrap gap-2">
        <button className="consent-button" onClick={() => saveConsent(true)}>Aceptar todas</button>
        <button className="consent-button" onClick={() => saveConsent(false)}>Rechazar no esenciales</button>
        {settingsOpen ? (
          <>
            <button className="consent-button" onClick={() => saveConsent(analyticsDraft)}>Guardar preferencias</button>
            <button className="consent-button consent-button-secondary" onClick={closeSettings}>Cerrar</button>
          </>
        ) : (
          <button className="consent-button consent-button-secondary" onClick={openSettings}>Configurar</button>
        )}
      </div>
    </aside>
  )
}
