import type { SourcePage } from '@/types/analytics'

export function resolveSourcePage(pathname: string): SourcePage {
  if (pathname === '/') return 'home'
  if (pathname === '/imoveis') return 'properties'
  if (pathname.startsWith('/imoveis/')) return 'property-details'
  if (pathname === '/comprar') return 'buy'
  if (pathname === '/alugar') return 'rent'
  if (pathname === '/alugar/longa-temporada') return 'long-term-rent'
  if (pathname === '/reservas' || pathname === '/alugar/curta-temporada') return 'short-term-rent'
  if (pathname === '/investir') return 'investment'
  if (pathname === '/financiamento') return 'financing'
  if (pathname === '/contato') return 'contact'
  if (pathname === '/sobre') return 'about'
  if (pathname === '/blog') return 'blog'
  if (pathname.startsWith('/blog/')) return 'blog-post'
  if (pathname.startsWith('/bairros/')) return 'neighborhood'

  return 'home'
}
