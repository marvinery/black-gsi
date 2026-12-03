import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'

export default function CookieConsent() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('gsi_cookie_consent')
    if (!consent) {
      const timer = setTimeout(() => {
        setShow(true)
      }, 900)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem('gsi_cookie_consent', 'accepted')
    setShow(false)
  }

  const handleDecline = () => {
    localStorage.setItem('gsi_cookie_consent', 'declined')
    setShow(false)
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.aside
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-5xl rounded-lg border border-line bg-white p-4 sm:p-5 shadow-xl shadow-navy/15 md:bottom-6"
        >
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-3 text-xs sm:text-sm text-navy/85 leading-relaxed">
              <ShieldCheck size={24} className="hidden shrink-0 text-navy sm:block" />
              <p>
                Este site usa cookies para análise e para melhorar sua navegação. Ao clicar em Aceitar, você concorda com o uso de cookies. Saiba mais em nossa{' '}
                <a
                  href="#contato"
                  className="font-semibold text-brand underline underline-offset-2 hover:text-brand-dark"
                >
                  política de privacidade
                </a>
                .
              </p>
            </div>

            <div className="flex w-full shrink-0 items-center justify-end gap-2.5 sm:w-auto">
              <button
                onClick={handleAccept}
                className="flex-1 sm:flex-initial rounded-md bg-brand px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-brand-dark"
              >
                Aceitar
              </button>

              <button
                onClick={handleDecline}
                className="flex-1 sm:flex-initial rounded-md border border-line bg-bg px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-navy transition-colors hover:border-navy"
              >
                Recusar
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
