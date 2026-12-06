import type { Metadata } from 'next'

import { TrackedInternalLink } from '@/components/analytics/tracked-internal-link'
import { Footer } from '@/components/layout/footer'
import { Navbar } from '@/components/layout/navbar'

export const metadata: Metadata = {
  title: 'Financiamento imobiliário',
  description: 'Orientação inicial para planejar o financiamento de um imóvel.',
  alternates: {
    canonical: '/financiamento',
  },
}

export default function FinancingPage() {
  return (
    <>
      <a
        href="#conteudo-principal"
        className="fixed -top-20 left-4 z-[100] rounded-md bg-[#D4AF37] px-4 py-3 font-semibold text-zinc-950 focus:top-4 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-zinc-950"
      >
        Pular para o conteúdo principal
      </a>

      <Navbar />

      <main
        id="conteudo-principal"
        tabIndex={-1}
        className="min-h-screen bg-zinc-950 focus:outline-none"
      >
        <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
              Planejamento da compra
            </p>

            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Financiamento imobiliário
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400">
              Entenda os primeiros passos para planejar a compra do seu imóvel. Considere o valor
              da entrada, a renda disponível, o prazo e os custos da operação.
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400">
              A concessão de crédito, as taxas e as condições dependem da análise da instituição
              financeira. Este atendimento inicial não representa aprovação de financiamento.
            </p>

            <TrackedInternalLink
              href="/contato"
              eventName="contact_start"
              contactIntent="general"
              className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[#D4AF37] px-6 text-sm font-semibold text-zinc-950 transition-colors hover:bg-[#E5C45A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              Solicitar orientação
            </TrackedInternalLink>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
