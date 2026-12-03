import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, MessageCircle } from 'lucide-react'
import Reveal from './Reveal'

const faqItems = [
  {
    q: 'Qual é o valor da taxa de instalação?',
    a: 'Nos planos de 300, 400 e 500 Megas a instalação é grátis e já acompanha o roteador ONT em comodato. Para os planos de 100 e 200 Megas, a taxa de instalação custa R$ 150,00 (pagamento único).',
  },
  {
    q: 'Qual o prazo para instalar a internet após a contratação?',
    a: 'Depois de confirmar a viabilidade técnica no seu endereço, agendamos a visita com nossa equipe local. Em geral, a instalação é concluída entre 24 e 48 horas úteis.',
  },
  {
    q: 'O roteador está incluso no plano?',
    a: 'Sim! Quem contrata a partir de 300 Megas (planos de 300, 400 e 500 Megas) leva o roteador ONT em comodato junto com a instalação grátis. Nos planos de 100 e 200 Megas, você pode usar um roteador próprio compatível ou adquirir conosco — e nossos técnicos deixam tudo configurado.',
  },
  {
    q: 'A internet tem limite de franquia de dados?',
    a: 'Não. Todos os planos da GSI são 100% ilimitados, sem redução de velocidade por volume de uso ao longo do mês.',
  },
  {
    q: 'Como faço para tirar a 2ª via do boleto ou consultar minhas faturas?',
    a: 'Você pode emitir a segunda via e acompanhar suas faturas pela Central do Cliente aqui no topo do site, ou solicitar direto pelo nosso WhatsApp (75) 99855-5984.',
  },
  {
    q: 'Posso aumentar a velocidade do meu plano depois?',
    a: 'Sim. Se precisar de mais velocidade para a família ou empresa, basta chamar nossa equipe no WhatsApp para fazer o upgrade do plano de forma rápida.',
  },
  {
    q: 'Como funciona o suporte técnico se eu precisar de ajuda?',
    a: 'Nosso atendimento é feito por equipe local, via WhatsApp ou telefone, de segunda a sexta-feira das 08h às 18h. Quando necessário, enviamos um técnico até o seu endereço.',
  },
  {
    q: 'O que é o GSI Telemed?',
    a: 'É um benefício opcional para clientes GSI que dá acesso a consultas médicas online por vídeo 24 horas por dia, por R$ 19,90 adicionais na mensalidade.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <section id="faq" className="border-t border-line bg-bg scroll-mt-20 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Reveal className="text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand">Dúvidas frequentes</p>
          <h2 className="mt-1.5 text-2xl font-extrabold text-navy sm:text-4xl">
            Perguntas frequentes
          </h2>
          <p className="mt-2 text-xs sm:text-base text-muted">
            Respostas diretas sobre instalação, equipamentos, planos e suporte da GSI.
          </p>
        </Reveal>

        <div className="mt-9 space-y-3">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <Reveal key={idx} delay={idx * 0.03} distance={14}>
                <div
                  className={`overflow-hidden rounded-lg border bg-white transition-all duration-200 ${
                    isOpen ? 'border-navy/40 shadow-md shadow-navy/5' : 'border-line hover:border-navy/35 hover:shadow-sm'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="flex w-full items-center justify-between p-4 sm:p-5 text-left text-sm sm:text-base font-bold text-navy transition-colors hover:text-brand"
                    aria-expanded={isOpen}
                  >
                    <span className="pr-4">{item.q}</span>
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-all duration-200 ${
                        isOpen ? 'bg-brand text-white rotate-180' : 'bg-bg text-navy'
                      }`}
                    >
                      <ChevronDown size={17} />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-line px-4 sm:px-5 pb-4 sm:pb-5 pt-3 text-xs sm:text-sm leading-relaxed text-muted">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.08}>
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-lg border border-line bg-white p-5 text-center transition-shadow hover:shadow-md hover:shadow-navy/5 sm:flex-row sm:text-left">
            <div>
              <h4 className="font-bold text-navy text-sm sm:text-base">Ainda tem alguma dúvida?</h4>
              <p className="text-xs sm:text-sm text-muted mt-0.5">
                Fale direto com nossa equipe de atendimento pelo WhatsApp.
              </p>
            </div>

            <a
              href="https://wa.me/5575998555984?text=Ol%C3%A1%2C%20tenho%20uma%20d%C3%BAvida%20sobre%20os%20planos%20da%20GSI!"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-brand px-5 py-3 sm:py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-md hover:shadow-brand/30 active:scale-[0.98] shrink-0"
            >
              <MessageCircle size={15} />
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
