import type { MouseEvent } from 'react'

export function SkipToContent() {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    const main = document.getElementById('main-content')
    if (!main) return
    main.focus({ preventScroll: true })
    main.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <a href="#main-content" className="skip-link" onClick={handleClick}>
      דלג לתוכן המרכזי
    </a>
  )
}