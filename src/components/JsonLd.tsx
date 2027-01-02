import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'

interface JsonLdProps {
  data: Record<string, unknown>
}

export default function JsonLd({ data }: JsonLdProps) {
  useEffect(() => {
    document.querySelectorAll('script[data-prerender-jsonld="true"]').forEach((el) => el.remove())
  }, [])

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
  )
}
