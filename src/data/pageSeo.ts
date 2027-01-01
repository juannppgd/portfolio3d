import seoRoutes from './seoRoutes.json'

export interface PageSeoEntry {
  title: string
  description: string
  keywords: string
  path: string
  ogType?: string
  priority?: string
  changefreq?: string
}

export const PAGE_META: Record<string, PageSeoEntry> = seoRoutes
