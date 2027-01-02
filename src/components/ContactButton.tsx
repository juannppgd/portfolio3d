import { useTranslation } from 'react-i18next'
import { PillArrow } from './LunetraUI'

interface Props {
  label?: string
  onClick?: () => void
  href?: string
}

export default function ContactButton({ label, onClick, href }: Props) {
  const { t } = useTranslation()
  const resolvedLabel = label ?? t('contact.buttonLabel')
  const content = (
    <>
      <span>{resolvedLabel}</span>
      <PillArrow inverted />
    </>
  )

  const classes = 'group lunetra-btn-primary pl-6 pr-3 py-3 text-[13.5px]'

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    )
  }

  const handleClick = () => {
    if (onClick) {
      onClick()
    } else {
      document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <button type="button" onClick={handleClick} className={classes}>
      {content}
    </button>
  )
}
