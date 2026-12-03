import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { smoothScrollToElement } from '../utils/scroll'

const slides = [
  {
    id: 1,
    image: '/hero-100.jpg',
    mobileImage: '/hero-100-mobile.jpg',
    alt: 'Internet Fibra GSI 100 Mega por R$ 52,50 ao mês',
    link: '#planos',
    planName: '100 Megas',
  },
  {
    id: 2,
    image: '/hero-300.jpg',
    mobileImage: '/hero-300-mobile.jpg',
    alt: 'Internet Fibra GSI 300 Mega por R$ 72,50 ao mês',
    link: '#planos',
    planName: '300 Megas',
  },
  {
    id: 3,
    image: '/hero-500.jpg',
    mobileImage: '/hero-500-mobile.jpg',
    alt: 'Internet Fibra GSI 500 Mega por R$ 102,50 ao mês — pague R$72,50 nos 2 primeiros meses',
    link: '#planos',
    planName: '500 Megas',
  },
]

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
  }),
  center: {
    x: 0,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? '100%' : '-100%',
  }),
}

interface HeroProps {
  onSelectPlan?: (planName: string) => void
}

export default function Hero({ onSelectPlan }: HeroProps) {
  const [[page, direction], setPage] = useState([0, 0])
  const [isHovered, setIsHovered] = useState(false)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const didSwipe = useRef(false)

  const slideIndex = ((page % slides.length) + slides.length) % slides.length
  const current = slides[slideIndex]

  // Pré-carrega os outros banners pra troca manual não piscar
  useEffect(() => {
    const isMobile = window.innerWidth < 768
    slides.forEach((s) => {
      const img = new Image()
      img.src = isMobile ? s.mobileImage : s.image
    })
  }, [])

  const paginate = useCallback((newDirection: number) => {
    setPage(([prevPage]) => [prevPage + newDirection, newDirection])
  }, [])

  // Troca de banner automática a cada 6s
  useEffect(() => {
    if (isHovered) return
    const timer = setInterval(() => {
      paginate(1)
    }, 6000)
    return () => clearInterval(timer)
  }, [isHovered, paginate, page])

  // Swipe horizontal leve sem travar a rolagem vertical no celular
  const handleTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0]
    touchStart.current = { x: t.clientX, y: t.clientY }
    didSwipe.current = false
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return
    const t = e.changedTouches[0]
    const dx = t.clientX - touchStart.current.x
    const dy = t.clientY - touchStart.current.y
    touchStart.current = null

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      didSwipe.current = true
      paginate(dx < 0 ? 1 : -1)
    }
  }

  const handleSlideClick = (e: React.MouseEvent) => {
    e.preventDefault()
    if (didSwipe.current) {
      didSwipe.current = false
      return
    }
    onSelectPlan?.(current.planName)
    smoothScrollToElement(current.link, { offset: 85, duration: 700 })
  }

  return (
    <section className="relative w-full bg-navy select-none">
      <div
        className="relative w-full aspect-square md:aspect-[3/1] overflow-hidden group"
        style={{ touchAction: 'pan-y' }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={page}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: 'tween', ease: [0.32, 0.72, 0, 1], duration: 0.45 },
            }}
            className="absolute inset-0 h-full w-full"
          >
            <a
              href={current.link}
              onClick={handleSlideClick}
              className="block h-full w-full cursor-pointer"
              draggable={false}
            >
              <picture className="block h-full w-full select-none pointer-events-none">
                <source media="(max-width: 767px)" srcSet={current.mobileImage} />
                <img
                  src={current.image}
                  alt={current.alt}
                  draggable={false}
                  className="block h-full w-full object-cover select-none pointer-events-none"
                  loading="eager"
                />
              </picture>
            </a>
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-2.5 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 rounded-full bg-navy-dark/70 px-3 py-1.5 backdrop-blur-sm">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              onClick={(e) => {
                e.stopPropagation()
                const dir = idx > slideIndex ? 1 : -1
                setPage(([prev]) => [prev + (idx - slideIndex), dir])
              }}
              aria-label={`Ir para banner ${idx + 1}`}
              className={`rounded-full transition-all duration-300 ${
                slideIndex === idx ? 'h-2 w-6 bg-brand' : 'h-2 w-2 bg-white/50 hover:bg-white'
              }`}
            />
          ))}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation()
            paginate(-1)
          }}
          aria-label="Banner anterior"
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 hidden sm:flex h-11 w-11 items-center justify-center rounded-md bg-navy-dark/70 text-white opacity-0 transition-all group-hover:opacity-100 hover:bg-brand"
        >
          <ChevronLeft size={24} />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation()
            paginate(1)
          }}
          aria-label="Próximo banner"
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 hidden sm:flex h-11 w-11 items-center justify-center rounded-md bg-navy-dark/70 text-white opacity-0 transition-all group-hover:opacity-100 hover:bg-brand"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  )
}
