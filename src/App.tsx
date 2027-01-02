import { lazy, Suspense, useCallback, useEffect, useState, type Dispatch, type SetStateAction } from 'react'
import { useTranslation } from 'react-i18next'
import { BrowserRouter, Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import HeroSection from './sections/HeroSection'
import SEOHead from './components/SEOHead'
import JsonLd from './components/JsonLd'
import { PAGE_META } from './data/pageSeo'
import {
  personSchema,
  localBusinessSchema,
  websiteSchema,
  profilePageSchema,
  professionalServiceSchema,
  breadcrumbSchema,
  productSchema,
  faqPageSchema,
  itemListSchema,
} from './data/schema'
import { SITE_URL } from './lib/constants'
import CookieBanner from './components/CookieBanner'
import { ConsentProvider, useConsent } from './context/ConsentContext'
import type { ContactFormData } from './sections/ContactSection'

const AboutSection = lazy(() => import('./sections/AboutSection'))
const ServicesSection = lazy(() => import('./sections/ServicesSection'))
const KnowledgeSection = lazy(() => import('./sections/KnowledgeSection'))
const FaqSection = lazy(() => import('./sections/FaqSection'))
const ContactSection = lazy(() => import('./sections/ContactSection'))
const Footer = lazy(() => import('./components/Footer'))

const ApoyoAcademicoPage = lazy(() => import('./pages/ApoyoAcademicoPage'))
const ClasesProgramacionPage = lazy(() => import('./pages/ClasesProgramacionPage'))
const VentasOnlinePage = lazy(() => import('./pages/VentasOnlinePage'))
const OptimizacionCVPage = lazy(() => import('./pages/OptimizacionCVPage'))
const PlantillaGastosPage = lazy(() => import('./pages/PlantillaGastosPage'))
const PlantillaHabitosPage = lazy(() => import('./pages/PlantillaHabitosPage'))
const IaLocalPage = lazy(() => import('./pages/IaLocalPage'))
const IaAppsPage = lazy(() => import('./pages/IaAppsPage'))
const Page404 = lazy(() => import('./pages/Page404'))
const AiAssistant = lazy(() => import('./components/AiAssistant'))
const ShareModal = lazy(() => import('./components/ShareModal'))
const LegalPage = lazy(() => import('./pages/LegalPage'))

type Page = 'home' | 'apoyo-academico' | 'clases-programacion' | 'ventas-online' | 'optimizacion-cv' | 'plantilla-gastos' | 'plantilla-habitos' | 'ia-local' | 'ia-apps' | 'privacidad' | 'politica-de-cookies' | 'terminos-y-condiciones' | 'reembolsos'

function SectionFallback() {
  return <div className="h-32" />
}

function LoadingScreen() {
  return <div className="min-h-screen" style={{ background: 'var(--bg)' }} />
}

function PageSEO({ page }: { page: Page }) {
  const { t } = useTranslation()
  const meta = PAGE_META[page]
  if (!meta) return null

  const isLegal = ['privacidad', 'politica-de-cookies', 'terminos-y-condiciones', 'reembolsos'].includes(page)
  const seoMeta = t('seo.meta.' + page, { returnObjects: true }) as { title?: string; description?: string; keywords?: string } | string
  const resolvedTitle = typeof seoMeta === 'object' && seoMeta?.title ? seoMeta.title : meta.title
  const resolvedDesc = typeof seoMeta === 'object' && seoMeta?.description ? seoMeta.description : meta.description
  const resolvedKeywords = typeof seoMeta === 'object' && seoMeta?.keywords ? seoMeta.keywords : meta.keywords

  const schemas: Record<string, unknown>[] = [personSchema, websiteSchema]
  const basePath = meta.path

  if (page === 'home') {
    schemas.push(localBusinessSchema, profilePageSchema)
    const faqItems = t('faq.items', { returnObjects: true }) as { q: string; a: string }[]
    schemas.push(faqPageSchema(faqItems))
  } else {
    schemas.push(
      breadcrumbSchema([
        { name: 'Inicio', path: '/' },
        { name: resolvedTitle, path: basePath },
      ]),
    )
    if (!isLegal) {
      schemas.push(professionalServiceSchema(resolvedTitle, resolvedDesc, basePath))
    }
  }

  if (page === 'plantilla-gastos') {
    schemas.push(productSchema(t('seo.plantillaGastosTitle'), t('seo.plantillaGastosDesc'), '7', 'USD', meta.path))
  }

  if (page === 'plantilla-habitos') {
    schemas.push(productSchema(t('seo.plantillaHabitosTitle'), t('seo.plantillaHabitosDesc'), '7', 'USD', meta.path))
  }

  if (page === 'ia-local') {
    const aiFaqs = t('servicePages.iaLocal.faqs', { returnObjects: true }) as { q: string; a: string }[]
    if (Array.isArray(aiFaqs) && aiFaqs.length > 0) {
      schemas.push(faqPageSchema(aiFaqs))
    }
  }

  if (page === 'ia-apps') {
    const apps = t('servicePages.recompApp.apps.items', { returnObjects: true }) as { name: string; id: string }[]
    schemas.push(
      itemListSchema(
        apps.map((app) => ({ name: app.name, url: `${SITE_URL}${meta.path}#app-${app.id}` })),
        'MobileApplication',
      ),
    )
  }

  return (
    <>
      {!isLegal && (
        <SEOHead
          title={resolvedTitle}
          description={resolvedDesc}
          path={meta.path}
          keywords={resolvedKeywords}
          ogType={meta.ogType}
        />
      )}
      {schemas.map((schema, i) => <JsonLd key={i} data={schema} />)}
    </>
  )
}

interface HomePageProps {
  contactFormData: ContactFormData
  setContactFormData: Dispatch<SetStateAction<ContactFormData>>
  privacyAccepted: boolean
  setPrivacyAccepted: Dispatch<SetStateAction<boolean>>
  onShareClick: () => void
}

function HomePage({ contactFormData, setContactFormData, privacyAccepted, setPrivacyAccepted, onShareClick }: HomePageProps) {
  const location = useLocation()

  useEffect(() => {
    const state = location.state as Record<string, string> | null
    if (state?.scrollTo) {
      const id = state.scrollTo
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 120)
      window.history.replaceState({}, '')
    }
  }, [location.state])

  return (
    <main id="main-content">
      <HeroSection />
      <Suspense fallback={<SectionFallback />}><AboutSection /></Suspense>
      <Suspense fallback={<SectionFallback />}><ServicesSection /></Suspense>
      <Suspense fallback={<SectionFallback />}><KnowledgeSection /></Suspense>
      <Suspense fallback={<SectionFallback />}><FaqSection /></Suspense>
      <Suspense fallback={<SectionFallback />}>
        <ContactSection
          formData={contactFormData}
          setFormData={setContactFormData}
          privacyAccepted={privacyAccepted}
          setPrivacyAccepted={setPrivacyAccepted}
          onShareClick={onShareClick}
        />
      </Suspense>
    </main>
  )
}

function AppShell() {
  const location = useLocation()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const page = location.pathname === '/' ? 'home' : location.pathname.replace(/^\/+|\/+$/g, '') as Page
  const [showShareModal, setShowShareModal] = useState(false)
  const [mountAi, setMountAi] = useState(false)
  const [contactFormData, setContactFormData] = useState<ContactFormData>({ name: '', email: '', message: '' })
  const [privacyAccepted, setPrivacyAccepted] = useState(false)
  const { analyticsReady, openSettings } = useConsent()

  useEffect(() => {
    let done = false
    let idleId: number | null = null
    let timerId: number | null = null
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }
    const trigger = () => {
      if (done) return
      done = true
      setMountAi(true)
      cleanup()
    }
    const cleanup = () => {
      window.removeEventListener('scroll', trigger)
      window.removeEventListener('pointerdown', trigger)
      window.removeEventListener('keydown', trigger)
      if (idleId !== null && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleId)
      }
      if (timerId !== null) window.clearTimeout(timerId)
    }
    window.addEventListener('scroll', trigger, { passive: true, once: true })
    window.addEventListener('pointerdown', trigger, { passive: true, once: true })
    window.addEventListener('keydown', trigger, { passive: true, once: true })
    if (typeof win.requestIdleCallback === 'function') {
      idleId = win.requestIdleCallback(trigger, { timeout: 1500 })
    } else {
      timerId = window.setTimeout(trigger, 1200)
    }
    return cleanup
  }, [])

  useEffect(() => {
    if (analyticsReady && typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_path: location.pathname + location.search,
        page_title: document.title,
      })
    }
  }, [analyticsReady, location.pathname, location.search])

  useEffect(() => {
    const state = location.state as Record<string, unknown> | null
    if (!state?.scrollTo) window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname, location.state])

  const scrollToSection = useCallback((id: string) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } })
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [location.pathname, navigate])

  return (
    <div style={{ overflowX: 'clip' }}>
      <a href="#main-content" className="skip-link">
        {t('skipLink', 'Ir al contenido principal')}
      </a>
      <PageSEO page={page} />
      <Navbar currentPage={page} onNavigateSection={scrollToSection} />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              contactFormData={contactFormData}
              setContactFormData={setContactFormData}
              privacyAccepted={privacyAccepted}
              setPrivacyAccepted={setPrivacyAccepted}
              onShareClick={() => setShowShareModal(true)}
            />
          }
        />
        <Route path="/apoyo-academico" element={<Suspense fallback={<LoadingScreen />}><ApoyoAcademicoPage /></Suspense>} />
        <Route path="/clases-programacion" element={<Suspense fallback={<LoadingScreen />}><ClasesProgramacionPage /></Suspense>} />
        <Route path="/ventas-online" element={<Suspense fallback={<LoadingScreen />}><VentasOnlinePage /></Suspense>} />
        <Route path="/optimizacion-cv" element={<Suspense fallback={<LoadingScreen />}><OptimizacionCVPage /></Suspense>} />
        <Route path="/plantilla-gastos" element={<Suspense fallback={<LoadingScreen />}><PlantillaGastosPage /></Suspense>} />
        <Route path="/plantilla-habitos" element={<Suspense fallback={<LoadingScreen />}><PlantillaHabitosPage /></Suspense>} />
        <Route path="/ia-local" element={<Suspense fallback={<LoadingScreen />}><IaLocalPage /></Suspense>} />
        <Route path="/recomp-app" element={<Navigate to="/ia-apps" replace />} />
        <Route path="/ia-apps" element={<Suspense fallback={<LoadingScreen />}><IaAppsPage /></Suspense>} />
        <Route path="/privacidad" element={<Suspense fallback={<LoadingScreen />}><LegalPage /></Suspense>} />
        <Route path="/politica-de-cookies" element={<Suspense fallback={<LoadingScreen />}><LegalPage /></Suspense>} />
        <Route path="/terminos-y-condiciones" element={<Suspense fallback={<LoadingScreen />}><LegalPage /></Suspense>} />
        <Route path="/reembolsos" element={<Suspense fallback={<LoadingScreen />}><LegalPage /></Suspense>} />
        <Route path="*" element={<Suspense fallback={<LoadingScreen />}><Page404 /></Suspense>} />
      </Routes>
      <Suspense fallback={null}>
        <Footer
          onCookieSettingsClick={openSettings}
          onNavigateSection={scrollToSection}
        />
      </Suspense>
      <CookieBanner />
      {mountAi && (
        <Suspense fallback={null}>
          <AiAssistant
            onShare={() => setShowShareModal(true)}
            onScrollToContact={() => scrollToSection('contacto')}
            onScrollToFooter={() => scrollToSection('footer')}
            onNavigateToPage={(targetPage) => navigate(`/${targetPage}`)}
          />
        </Suspense>
      )}
      {showShareModal && (
        <Suspense fallback={null}>
          <ShareModal isOpen={showShareModal} onClose={() => setShowShareModal(false)} />
        </Suspense>
      )}
    </div>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <BrowserRouter>
          <ConsentProvider>
            <AppShell />
          </ConsentProvider>
        </BrowserRouter>
      </ThemeProvider>
    </HelmetProvider>
  )
}
