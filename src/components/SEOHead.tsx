import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import { SITE_URL } from '../lib/constants'

const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`

interface SEOHeadProps {
  title: string
  description: string
  path?: string
  ogImage?: string
  ogType?: string
  keywords?: string
  noindex?: boolean
}

export default function SEOHead({
  title,
  description,
  path = '/',
  ogImage = DEFAULT_OG_IMAGE,
  ogType = 'website',
  keywords,
  noindex,
}: SEOHeadProps) {
  const { i18n } = useTranslation()
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  const fullUrl = normalizedPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`
  const fullTitle = title.toLowerCase().includes('juan pablo')
    ? title
    : `${title} | Juan Pablo Gutiérrez`
  const currentLang = i18n.language?.split('-')[0] === 'en' ? 'en' : 'es'

  return (
    <Helmet>
      <html lang={currentLang} />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'} />
      <meta name="format-detection" content="telephone=no" />
      <meta name="mobile-web-app-capable" content="yes" />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={fullUrl} />
      <link rel="alternate" hrefLang="es" href={`${fullUrl}?lang=es`} />
      <link rel="alternate" hrefLang="en" href={`${fullUrl}?lang=en`} />
      <link rel="alternate" hrefLang="x-default" href={fullUrl} />

      <meta property="og:site_name" content="Juan Pablo Gutiérrez Díaz" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content={currentLang === 'es' ? 'es_CO' : 'en_US'} />
      <meta property="og:locale:alternate" content={currentLang === 'es' ? 'en_US' : 'es_CO'} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@juannppgd" />
      <meta name="twitter:creator" content="@juannppgd" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  )
}
