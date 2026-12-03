import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { navigateToOrcamentoForm } from '../utils/scroll'
import Reveal from './Reveal'

export interface Plan {
  id: string
  mb: number
  name: string
  price: string
  cents: string
  note?: string
  best?: boolean
  tag: string
  subtitle: string
  devices: string
  features: string[]
}

export const plans: Plan[] = [
  {
    id: '100',
    mb: 100,
    name: '100 Megas',
    price: '52',
    cents: ',50',
    tag: 'Econômico',
    subtitle: 'Navegação essencial e redes sociais',
    devices: 'Até 8 aparelhos',
    features: [
      '100% fibra óptica simétrica',
      'Instalação: R$ 150,00 (taxa única)',
      'Redes sociais, vídeos e navegação veloz',
      'Suporte local via WhatsApp',
    ],
  },
  {
    id: '200',
    mb: 200,
    name: '200 Megas',
    price: '62',
    cents: ',50',
    tag: 'Essencial',
    subtitle: 'Conexão estável para estudo e trabalho',
    devices: 'Até 10 aparelhos',
    features: [
      '100% fibra óptica simétrica',
      'Instalação: R$ 150,00 (taxa única)',
      'Streaming em Full HD e home office',
      'Suporte local via WhatsApp',
    ],
  },
  {
    id: '300',
    mb: 300,
    name: '300 Megas',
    price: '72',
    cents: ',50',
    best: true,
    tag: 'Mais vendido',
    subtitle: 'O favorito das famílias e dos games',
    devices: 'Até 15 aparelhos',
    features: [
      'Roteador ONT em comodato + instalação grátis',
      '100% fibra óptica simétrica',
      'Filmes e séries em 4K simultâneos',
      'Jogos online com ping baixo e suporte local',
    ],
  },
  {
    id: '400',
    mb: 400,
    name: '400 Megas',
    price: '82',
    cents: ',50',
    tag: 'Avançado',
    subtitle: 'Alta velocidade para vários usuários',
    devices: 'Até 18 aparelhos',
    features: [
      'Roteador ONT em comodato + instalação grátis',
      '100% fibra óptica simétrica',
      'Downloads rápidos e lives em 4K',
      'Baixo ping para games e suporte local',
    ],
  },
  {
    id: '500',
    mb: 500,
    name: '500 Megas',
    price: '102',
    cents: ',50',
    note: 'Pague R$72,50 nos 2 primeiros meses',
    tag: 'Potência máxima',
    subtitle: 'Performance máxima com equipamento incluso',
    devices: '20+ aparelhos',
    features: [
      'Roteador ONT em comodato + instalação grátis',
      '100% fibra óptica simétrica',
      'Várias conexões simultâneas em 4K',
      'Prioridade de tráfego na rede',
    ],
  },
]

type Filter = 'popular' | 'all' | 'fast'

const filters: { id: Filter; label: string; short?: string }[] = [
  { id: 'popular', label: 'Mais escolhidos' },
  { id: 'all', label: 'Todos os planos', short: 'Todos' },
  { id: 'fast', label: 'Alta velocidade' },
]

const filterOrder: Record<Filter, number> = {
  popular: 0,
  all: 1,
  fast: 2,
}

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 70 : -70, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -70 : 70, opacity: 0 }),
}

interface PricingProps {
  onSelectPlan?: (planName: string) => void
}

export default function Pricing({ onSelectPlan }: PricingProps) {
  const [[filter, direction], setFilterState] = useState<[Filter, number]>(['popular', 1])
  const scrollRef = useRef<HTMLDivElement>(null)

  const displayedPlans = plans.filter((p) => {
    if (filter === 'all') return true
    if (filter === 'popular') return p.mb === 100 || p.mb === 300 || p.mb === 500
    return p.mb >= 300
  })

  const handleFilterChange = (next: Filter) => {
    if (next === filter) return
    const dir = filterOrder[next] > filterOrder[filter] ? 1 : -1
    setFilterState([next, dir])
  }

  // No celular, começa centralizado no plano de 300 Megas
  const centerBestPlan = useCallback((smooth = false) => {
    const container = scrollRef.current
    if (!container || window.innerWidth >= 768) return
    const bestCard = container.querySelector<HTMLElement>('[data-plan-id="300"]')
    if (bestCard) {
      const targetLeft = bestCard.offsetLeft - (container.clientWidth - bestCard.offsetWidth) / 2
      container.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: smooth ? 'smooth' : 'instant',
      })
    }
  }, [])

  useEffect(() => {
    const id = requestAnimationFrame(() => centerBestPlan(false))
    return () => cancelAnimationFrame(id)
  }, [filter, centerBestPlan])

  const scrollByCard = (dir: -1 | 1) => {
    scrollRef.current?.scrollBy({ left: dir * 280, behavior: 'smooth' })
  }

  const handlePlanClick = (planName: string) => {
    onSelectPlan?.(planName)
    navigateToOrcamentoForm()
  }

  return (
    <section id="planos" className="bg-bg scroll-mt-20 py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand">Planos</p>
          <h2 className="mt-1.5 text-2xl font-extrabold text-navy sm:text-4xl">Escolha seu plano de fibra</h2>
          <p className="mt-2 text-xs text-muted sm:text-base">
            Planos a partir de 300 Megas com roteador ONT em comodato e instalação grátis.
          </p>

          <div className="mt-5 grid w-full grid-cols-3 sm:inline-flex sm:w-auto items-center gap-1 rounded-lg border border-line bg-white p-1">
            {filters.map((f) => {
              const active = filter === f.id
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => handleFilterChange(f.id)}
                  className={`relative whitespace-nowrap rounded-md px-2 py-2 text-[11px] font-bold transition-colors sm:px-5 sm:text-xs ${active ? 'text-white' : 'text-muted hover:text-navy'
                    }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pricing-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-md bg-navy"
                    />
                  )}
                  <span className="relative z-10">
                    {f.short ? (
                      <>
                        <span className="sm:hidden">{f.short}</span>
                        <span className="hidden sm:inline">{f.label}</span>
                      </>
                    ) : (
                      f.label
                    )}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <Reveal delay={0.08} className="relative mt-7 sm:mt-11 -mx-4 sm:mx-0 overflow-x-clip">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Ver plano anterior"
            className="md:hidden absolute left-1.5 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white/95 text-navy shadow-md active:scale-95"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Ver próximo plano"
            className="md:hidden absolute right-1.5 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white/95 text-navy shadow-md active:scale-95"
          >
            <ChevronRight size={18} />
          </button>

          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={filter}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
              ref={scrollRef}
              className={`flex md:grid gap-4 sm:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-smooth pt-4 pb-3 px-[11vw] sm:px-6 md:p-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden items-stretch ${displayedPlans.length === 5
                ? 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'
                : 'md:grid-cols-3 max-w-5xl mx-auto'
                }`}
            >
              {displayedPlans.map((p) => {
                const best = !!p.best
                return (
                  <div
                    key={p.id}
                    data-plan-id={p.id}
                    className={`group relative flex w-[78vw] max-w-[295px] shrink-0 snap-center flex-col rounded-lg p-5 sm:p-6 text-center transition-all duration-300 md:w-auto md:max-w-none ${best
                      ? 'bg-navy text-white shadow-xl shadow-navy/25 ring-2 ring-brand xl:-translate-y-1.5 hover:-translate-y-2.5 hover:shadow-2xl hover:shadow-navy/35'
                      : 'border border-line bg-white text-navy hover:-translate-y-1.5 hover:border-navy/40 hover:shadow-xl hover:shadow-navy/10'
                      }`}
                  >
                    {best && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-brand px-3.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                        Mais vendido
                      </span>
                    )}

                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider ${best ? 'text-white/70' : 'text-muted'
                        }`}
                    >
                      {best ? 'Melhor custo-benefício' : p.tag}
                    </span>

                    <div className="mt-1.5 flex items-baseline justify-center gap-1">
                      <span className="text-4xl font-black tracking-tight sm:text-5xl">{p.mb}</span>
                      <span className={`text-sm font-extrabold sm:text-base ${best ? 'text-white/80' : 'text-brand'}`}>MEGAS</span>
                    </div>

                    <p className={`mt-1.5 min-h-[34px] text-xs leading-snug ${best ? 'text-white/75' : 'text-muted'}`}>
                      {p.subtitle}
                    </p>

                    <div className={`my-4 border-t ${best ? 'border-white/15' : 'border-line'}`} />

                    <div>
                      <div className="flex items-baseline justify-center gap-0.5 whitespace-nowrap">
                        <span className={`text-xs font-semibold ${best ? 'text-white/70' : 'text-muted'}`}>R$</span>
                        <span className={`text-3xl sm:text-4xl font-black tracking-tight ${best ? 'text-white' : 'text-navy'}`}>
                          {p.price}
                        </span>
                        <span className={`text-lg font-extrabold ${best ? 'text-white' : 'text-navy'}`}>{p.cents}</span>
                        <span className={`text-xs font-medium ${best ? 'text-white/70' : 'text-muted'}`}>/mês</span>
                      </div>
                      <p
                        className={`mt-1 min-h-[28px] text-[11px] leading-tight ${p.note
                          ? 'font-bold text-brand'
                          : best
                            ? 'text-white/70'
                            : 'text-muted'
                          }`}
                      >
                        {p.note ?? p.devices}
                      </p>
                    </div>

                    <ul
                      className={`mb-5 mt-3 space-y-2 text-left text-xs leading-snug ${best ? 'text-white/90' : 'text-navy/85'
                        }`}
                    >
                      {p.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <Check size={14} className="mt-0.5 shrink-0 text-brand" strokeWidth={3} />
                          <span className={feature.includes('comodato') ? 'font-bold' : ''}>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href="#orcamento"
                      onClick={(e) => {
                        e.preventDefault()
                        handlePlanClick(p.name)
                      }}
                      className={`mt-auto flex w-full items-center justify-center gap-2 rounded-md py-3 text-xs font-extrabold uppercase tracking-wider transition-all duration-200 active:scale-[0.98] ${best
                        ? 'bg-brand text-white hover:bg-brand-dark hover:shadow-md hover:shadow-brand/30'
                        : 'border border-navy text-navy hover:bg-navy hover:text-white'
                        }`}
                    >
                      <span>Quero contratar</span>
                      <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
                    </a>
                  </div>
                )
              })}
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
