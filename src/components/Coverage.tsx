import { useState, useMemo, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronLeft, ChevronRight, CheckCircle2, MessageCircle, Search } from 'lucide-react'
import Reveal from './Reveal'

const bairros = [
  'Bombinha',
  'Cascalheira',
  'Centro',
  'Contel',
  'Coqueiro',
  'Coqueiro Novo',
  'Felicidade',
  'Guarani',
  'Lameirinho',
  'Matadouro',
  'Morumbi',
  'Município',
  'Regalinho',
  'Residencial Araci',
  'Residencial Recanto das Flores',
  'Residencial Sol Nascente',
  'Riacho',
  'Rodoviária',
  'São João',
  'Tiracolo',
  'Vila Olímpica',
]

// Distritos e povoados atendidos
const distritosEPovoados = [
  'Pov. Altamira',
  'Pov. Alto Mira',
  'Pov. Angico',
  'Pov. Barra do Vento',
  'Pov. Barreira',
  'Pov. Barreira_Fazenda Boa Vista',
  'Pov. Barreiro Branco',
  'Pov. Barreiro Preto',
  'Pov. Bela Vista',
  'Pov. Bento',
  'Pov. Cabaceiro',
  'Pov. Cajazeira',
  'Pov. Caldeirão',
  'Pov. Campo do Dino',
  'Pov. Campo do Eloi',
  'Pov. Cupim',
  'Pov. Duas Estradas',
  'Pov. Fuba',
  'Pov. Guerra',
  'Pov. Ichu do Rufino',
  'Pov. Jacu',
  'Pov. João Vieira',
  'Pov. Jurema',
  'Pov. Lagoa da Anta',
  'Pov. Lagoa da Onça',
  'Pov. Lagoa das Novilhas',
  'Pov. Lagoa do Boi',
  'Pov. Lagoa do Currancudos',
  'Pov. Lagoa Nova',
  'Pov. Lameiro da Chicoria',
  'Pov. Laranjeira',
  'Pov. Malhada de Areia',
  'Pov. Mandacaru',
  'Pov. Morumbi',
  'Pov. Nossa Esperança',
  'Pov. Palmeira',
  'Pov. Pedra Alta',
  'Pov. Pedra do Serrote',
  'Pov. Pedra Furada',
  'Pov. Pedrosa',
  'Pov. Perpetua',
  'Pov. Poço do Capim',
  'Pov. Poco Grande',
  'Pov. Queimada do Borge',
  'Pov. Queimada Grande',
  'Pov. Querera',
  'Pov. Resina',
  'Pov. Retirada',
  'Pov. Ribeira',
  'Pov. Rua da Palha',
  'Pov. Rufino',
  'Pov. Tapuio',
  'Pov. Terra Dura',
  'Pov. Tingui',
  'Pov. Vila Teodoro',
]

const ITEMS_DESKTOP = 15
const ITEMS_MOBILE = 8

const pageSlideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 40 : -40, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -40 : 40, opacity: 0 }),
}

function useItemsPerPage() {
  const [perPage, setPerPage] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 640 ? ITEMS_MOBILE : ITEMS_DESKTOP
  )

  useEffect(() => {
    const onResize = () => {
      setPerPage(window.innerWidth < 640 ? ITEMS_MOBILE : ITEMS_DESKTOP)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return perPage
}

interface PaginatedGroupProps {
  title: string
  countLabel: string
  items: string[]
  isOpen: boolean
  onToggle: () => void
  search: string
  emptyLabel: string
  whatsappText: (item: string) => string
}

function PaginatedGroup({
  title,
  countLabel,
  items,
  isOpen,
  onToggle,
  search,
  emptyLabel,
  whatsappText,
}: PaginatedGroupProps) {
  const [[page, direction], setPageState] = useState<[number, number]>([1, 1])
  const itemsPerPage = useItemsPerPage()

  const totalPages = Math.max(1, Math.ceil(items.length / itemsPerPage))
  const safePage = Math.min(page, totalPages)

  // Volta pra página 1 sempre que mudar a busca
  useEffect(() => {
    setPageState([1, 1])
  }, [search])

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * itemsPerPage
    return items.slice(start, start + itemsPerPage)
  }, [items, safePage, itemsPerPage])

  const goToPage = (next: number) => {
    if (next < 1 || next > totalPages || next === safePage) return
    setPageState([next, next > safePage ? 1 : -1])
  }

  return (
    <div
      className={`overflow-hidden rounded-lg border bg-white transition-colors ${
        isOpen ? 'border-navy/40 shadow-sm' : 'border-line hover:border-navy/30'
      }`}
    >
      <div className="flex items-center justify-between gap-3 p-4 sm:p-5">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className="flex flex-1 flex-wrap items-center gap-2 text-left text-sm sm:text-base font-bold text-navy"
        >
          <span>{title}</span>
          <span className="rounded bg-brand-light px-2 py-0.5 text-[11px] font-bold text-brand">
            {countLabel}
          </span>
        </button>

        <div className="flex items-center gap-2.5 shrink-0">
          {isOpen && totalPages > 1 && (
            <div
              className="hidden sm:flex items-center gap-1 rounded-md border border-line bg-bg px-1.5 py-1"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => goToPage(safePage - 1)}
                disabled={safePage <= 1}
                aria-label="Página anterior"
                className="flex h-7 w-7 items-center justify-center rounded text-navy transition-colors hover:bg-white disabled:opacity-35 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="min-w-[44px] text-center text-xs font-extrabold text-navy tabular-nums">
                {safePage} / {totalPages}
              </span>
              <button
                type="button"
                onClick={() => goToPage(safePage + 1)}
                disabled={safePage >= totalPages}
                aria-label="Próxima página"
                className="flex h-7 w-7 items-center justify-center rounded text-navy transition-colors hover:bg-white disabled:opacity-35 disabled:cursor-not-allowed"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            aria-label={isOpen ? `Recolher ${title}` : `Expandir ${title}`}
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition-all ${
              isOpen ? 'bg-navy text-white rotate-180' : 'bg-bg text-navy'
            }`}
          >
            <ChevronDown size={18} />
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="border-t border-line p-3.5 sm:p-5">
              {paginatedItems.length > 0 ? (
                <div className="overflow-hidden">
                  {totalPages > 1 && (
                    <div className="mb-3 flex sm:hidden items-center justify-between rounded-md border border-line bg-bg px-2 py-1.5">
                      <button
                        type="button"
                        onClick={() => goToPage(safePage - 1)}
                        disabled={safePage <= 1}
                        className="inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-bold text-navy disabled:opacity-35"
                      >
                        <ChevronLeft size={15} />
                        <span>Anterior</span>
                      </button>
                      <span className="text-xs font-extrabold text-navy tabular-nums">
                        {safePage} / {totalPages}
                      </span>
                      <button
                        type="button"
                        onClick={() => goToPage(safePage + 1)}
                        disabled={safePage >= totalPages}
                        className="inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-bold text-navy disabled:opacity-35"
                      >
                        <span>Próxima</span>
                        <ChevronRight size={15} />
                      </button>
                    </div>
                  )}

                  <AnimatePresence mode="wait" custom={direction} initial={false}>
                    <motion.div
                      key={safePage}
                      custom={direction}
                      variants={pageSlideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
                      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2"
                    >
                      {paginatedItems.map((it) => (
                        <a
                          key={it}
                          href={`https://wa.me/5575998555984?text=${encodeURIComponent(whatsappText(it))}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-2 rounded-md border border-line bg-bg px-3 py-2.5 sm:py-2 text-xs sm:text-sm font-medium text-navy transition-all duration-200 hover:translate-x-0.5 hover:border-navy hover:bg-white hover:shadow-sm"
                        >
                          <div className="flex items-center gap-2 min-w-0 flex-1">
                            <CheckCircle2 size={14} className="text-brand shrink-0" />
                            <span className="truncate">{it}</span>
                          </div>
                          <span className="shrink-0 rounded bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">
                            Disponível
                          </span>
                        </a>
                      ))}
                    </motion.div>
                  </AnimatePresence>

                  {totalPages > 1 && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-xs text-muted">
                      <span>
                        Página <strong className="text-navy">{safePage}</strong> de {totalPages}
                      </span>
                      <div className="flex flex-wrap items-center gap-1">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => goToPage(num)}
                            className={`h-7 min-w-[28px] rounded px-2 text-xs font-bold transition-colors ${
                              num === safePage
                                ? 'bg-navy text-white'
                                : 'bg-bg text-navy hover:bg-line/60'
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-4 text-xs text-muted">{emptyLabel}</div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Coverage() {
  const [openBairros, setOpenBairros] = useState<boolean>(false)
  const [openDistritos, setOpenDistritos] = useState<boolean>(false)
  const [search, setSearch] = useState('')

  const filteredBairros = useMemo(() => {
    if (!search.trim()) return bairros
    const query = search.toLowerCase().trim()
    return bairros.filter((n) => n.toLowerCase().includes(query))
  }, [search])

  const filteredDistritos = useMemo(() => {
    if (!search.trim()) return distritosEPovoados
    const query = search.toLowerCase().trim()
    return distritosEPovoados.filter((n) => n.toLowerCase().includes(query))
  }, [search])

  const totalMatches = filteredBairros.length + filteredDistritos.length

  // Abre automaticamente quando o usuário digita na busca
  const isSearching = search.trim().length > 0
  const showBairros = isSearching ? filteredBairros.length > 0 : openBairros
  const showDistritos = isSearching ? filteredDistritos.length > 0 : openDistritos

  return (
    <section id="cobertura" className="bg-bg scroll-mt-20 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Reveal className="text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand">Cobertura</p>
          <h2 className="mt-1.5 text-2xl font-extrabold text-navy sm:text-4xl">
            Área de cobertura em Araci
          </h2>
          <p className="mt-2 text-xs sm:text-base text-muted max-w-xl mx-auto">
            Consulte os bairros, distritos e povoados atendidos pela nossa rede 100% fibra óptica.
          </p>

          <div className="mt-5 sm:mt-6 mx-auto max-w-md relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" size={18} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar bairro, distrito ou povoado..."
              className="w-full rounded-md border border-line bg-white py-3 pl-10 pr-20 text-base sm:text-sm text-navy placeholder:text-muted/70 outline-none transition-colors focus:border-navy focus:ring-1 focus:ring-navy"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded bg-bg px-2 py-0.5 text-xs font-semibold text-muted hover:text-navy"
              >
                Limpar
              </button>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.08} className="mt-8 space-y-4">
          <PaginatedGroup
            title="Bairros atendidos na cidade"
            countLabel={`${filteredBairros.length} ${filteredBairros.length === 1 ? 'bairro' : 'bairros'}`}
            items={filteredBairros}
            isOpen={showBairros}
            onToggle={() => setOpenBairros(!openBairros)}
            search={search}
            emptyLabel={`Nenhum bairro encontrado para "${search}".`}
            whatsappText={(it) => `Olá, gostaria de contratar fibra no bairro ${it} em Araci!`}
          />

          <PaginatedGroup
            title="Distritos e povoados atendidos"
            countLabel={`${filteredDistritos.length} localidades`}
            items={filteredDistritos}
            isOpen={showDistritos}
            onToggle={() => setOpenDistritos(!openDistritos)}
            search={search}
            emptyLabel={`Nenhum distrito ou povoado encontrado para "${search}".`}
            whatsappText={(it) => `Olá, gostaria de consultar a cobertura no distrito/povoado ${it} em Araci!`}
          />
        </Reveal>

        {totalMatches === 0 && search && (
          <div className="mt-5 rounded-lg border border-line bg-white p-6 text-center">
            <p className="text-sm text-navy">
              Nenhuma localidade encontrada com o nome &ldquo;<span className="font-bold text-brand">{search}</span>&rdquo;.
            </p>
            <p className="text-xs text-muted mt-1">
              Fale com nossa equipe pelo WhatsApp para consultar a viabilidade técnica no seu endereço.
            </p>
          </div>
        )}

        <Reveal delay={0.12}>
          <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-lg border border-line bg-white p-5 text-center transition-shadow hover:shadow-md hover:shadow-navy/5 sm:flex-row sm:text-left">
            <div>
              <p className="text-sm font-bold text-navy">
                Mora na zona rural ou não encontrou sua rua?
              </p>
              <p className="text-xs text-muted mt-0.5">
                Nossa equipe verifica a disponibilidade do seu ponto pelo WhatsApp.
              </p>
            </div>
            <a
              href="https://wa.me/5575998555984?text=Ol%C3%A1%2C%20gostaria%20de%20consultar%20a%20cobertura%20no%20meu%20endere%C3%A7o!"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-brand px-5 py-3 sm:py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-md hover:shadow-brand/30 active:scale-[0.98] shrink-0"
            >
              <MessageCircle size={15} />
              <span>Consultar viabilidade</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
