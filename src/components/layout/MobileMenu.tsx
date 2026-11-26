import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { EASE_PREMIUM } from '../../motion/easing'
import { staggerContainer, staggerItem } from '../../motion/variants'
import { INSTAGRAM_LABEL, INSTAGRAM_URL } from '../../constants/contact'
import { InstagramIcon } from '../ContactSection/InstagramIcon'
import { getNavClickHandler, isNavLinkActive, MOBILE_NAV_LINKS } from './navLinks'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
  menuButtonId: string
}

export function MobileMenu({ open, onClose, menuButtonId }: MobileMenuProps) {
  const { pathname, hash } = useLocation()
  const navigate = useNavigate()
  const panelRef = useRef<HTMLDivElement>(null)
  const wasOpenRef = useRef(false)
  const titleId = useId()

  useFocusTrap(panelRef, open, onClose)

  useEffect(() => {
    if (!open) return
    const { style } = document.documentElement
    const prevHtmlOverflow = style.overflow
    const prevBodyOverflow = document.body.style.overflow
    style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    return () => {
      style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
    }
  }, [open])

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true
      return
    }
    if (!wasOpenRef.current) return
    wasOpenRef.current = false
    const menuButton = document.getElementById(menuButtonId)
    menuButton?.focus({ preventScroll: true })
  }, [open, menuButtonId])

  const menu: ReactNode = (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] overflow-hidden lg:hidden" dir="rtl">
          <motion.button
            type="button"
            aria-label="סגור תפריט"
            className="absolute inset-0 touch-manipulation bg-black/[0.18] backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_PREMIUM }}
            onClick={onClose}
          />

          <motion.div
            ref={panelRef}
            id="mobile-menu-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="absolute bottom-0 end-0 top-[5.25rem] flex w-[min(100%,24rem)] max-w-full flex-col bg-white shadow-depth-lg will-change-transform"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: EASE_PREMIUM }}
          >
            <div className="px-8 pb-2 pt-8">
              <span id={titleId} className="text-xs font-semibold tracking-[0.22em] text-muted">
                תפריט
              </span>
            </div>

            <motion.nav
              aria-label="ניווט ראשי"
              className="flex flex-1 flex-col justify-center px-8 pb-24 pt-8"
              variants={staggerContainer(0.07, 0.12)}
              initial="hidden"
              animate="visible"
            >
              <ul className="space-y-7">
                {MOBILE_NAV_LINKS.map((item) => {
                  const active = isNavLinkActive(pathname, hash, item.href, item.label)
                  const isHighlight = 'highlight' in item && item.highlight
                  const isExternal = 'external' in item && item.external
                  const onContactPage = pathname === '/contact'
                  const linkClassName = `group relative block py-1 transition-colors duration-300 ${
                    isHighlight && onContactPage
                      ? 'text-text'
                      : isHighlight && !active
                        ? 'text-text/85'
                        : active
                          ? 'text-text'
                          : 'text-text/60 hover:text-text/80'
                  }`
                  const linkBody = (
                    <>
                      {active && (
                        <motion.span
                          layoutId="mobile-nav-indicator"
                          className="absolute -right-4 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-brand to-brand-violet"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          aria-hidden
                        />
                      )}
                      <span
                        className={`block text-[clamp(1.65rem,6vw,2rem)] font-bold leading-tight tracking-tight ${
                          isHighlight ? 'font-extrabold' : ''
                        }`}
                      >
                        {item.label}
                      </span>
                      {isHighlight && (
                        <span className="mt-1 block text-xs font-medium text-muted">
                          {'highlightSubline' in item && item.highlightSubline
                            ? item.highlightSubline
                            : 'פגישת אפיון ללא התחייבות'}
                        </span>
                      )}
                    </>
                  )

                  return (
                    <motion.li key={item.label} variants={staggerItem}>
                      {isExternal ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => onClose()}
                          className={linkClassName}
                        >
                          {linkBody}
                        </a>
                      ) : (
                        <Link
                          to={item.href}
                          onClick={(event) => {
                            const handler = getNavClickHandler(item.href, pathname, navigate)
                            handler?.(event)
                            onClose()
                          }}
                          aria-current={active ? 'page' : undefined}
                          className={linkClassName}
                        >
                          {linkBody}
                        </Link>
                      )}
                    </motion.li>
                  )
                })}
              </ul>
            </motion.nav>

            <div className="flex flex-col items-center gap-3 border-t border-black/[0.06] px-8 py-6">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={INSTAGRAM_LABEL}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-muted transition-colors duration-300 hover:text-text"
              >
                <InstagramIcon size={16} />
              </a>
              <p className="text-center text-xs text-muted">שקד לוי · אתרים לעולם העיצוב והשיפוצים</p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )

  if (typeof document === 'undefined') return null

  return createPortal(menu, document.body)
}
