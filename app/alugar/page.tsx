import type { Metadata } from 'next'
import { Building2, KeyRound, ArrowRight } from 'lucide-react'

import { TrackedInternalLink } from '@/components/analytics/tracked-internal-link'
import { TrackedWhatsAppLink } from '@/components/analytics/tracked-whatsapp-link'

import { Footer } from '@/components/layout/footer'
import { Navbar } from '@/components/layout/navbar'
import { WHATSAPP_NUMBER } from '@/lib/contact'

export const metadata: Metadata = {
  title: 'Alugar imóvel na Orla de Fortaleza',
  description:
    'Encontre imóveis para longa temporada ou disponibilize seu imóvel para locação na Orla de Fortaleza.',
  alternates: {
    canonical: '/alugar',
  },
}

const rentalJourneys = [
  {
    title: 'Quero alugar um imóvel',
    eyebrow: 'Moradia residencial',
    description:
      'Imóveis para contratos residenciais, mudanças, moradia contínua e locações convencionais.',
    href: '/alugar/longa-temporada',
    eventName: 'rent_lead',
    contactIntent: 'rent',
    cta: 'Ver locações residenciais',
    icon: Building2,
  },
  {
    title: 'Quero disponibilizar meu imóvel',
    eyebrow: 'Para proprietários',
    description:
      'Conte com nosso atendimento para divulgar seu imóvel e encontrar interessados em locação de longa temporada.',
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      'Olá, Adrizio. Vim pelo site ADRIZIO e gostaria de disponibilizar meu imóvel para locação de longa temporada.',
    )}`,
    eventName: 'whatsapp_click',
    contactIntent: 'rent',
    cta: 'Anunciar meu imóvel',
    icon: KeyRound,
  },
] as const

export default function RentPage() {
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
        <section className="border-b border-white/10 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#D4AF37]" aria-hidden="true" />

                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                  Locação ADRIZIO
                </p>
              </div>

              <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Alugue ou disponibilize seu imóvel
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
                Encontre um imóvel para morar ou conte com nosso atendimento para disponibilizar seu
                imóvel para locação de longa temporada.
              </p>
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
            {rentalJourneys.map((journey) => {
              const Icon = journey.icon

              return (
                <article
                  key={journey.href}
                  className="group rounded-3xl border border-white/10 bg-zinc-900 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/40 hover:shadow-2xl hover:shadow-black/30 sm:p-9"
                >
                  <div className="flex size-14 items-center justify-center rounded-2xl border border-[#D4AF37]/25 bg-[#D4AF37]/10 text-[#D4AF37]">
                    <Icon className="size-6" aria-hidden="true" />
                  </div>

                  <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                    {journey.eyebrow}
                  </p>

                  <h2 className="mt-3 text-3xl font-semibold text-white">{journey.title}</h2>

                  <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400">
                    {journey.description}
                  </p>

                  {journey.eventName === 'whatsapp_click' ? (
                    <TrackedWhatsAppLink
                      href={journey.href}
                      contactIntent={journey.contactIntent}
                      sourcePage="rent"
                      className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#D4AF37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                    >
                      {journey.cta}
                      <ArrowRight
                        className="size-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </TrackedWhatsAppLink>
                  ) : (
                    <TrackedInternalLink
                      href={journey.href}
                      eventName={journey.eventName}
                      contactIntent={journey.contactIntent}
                      sourcePage="rent"
                      className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#D4AF37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                    >
                      {journey.cta}
                      <ArrowRight
                        className="size-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </TrackedInternalLink>
                  )}
                </article>
              )
            })}
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
