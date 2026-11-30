import type { BlogPost } from '@/types/blog-post'

export const blogPosts: BlogPost[] = [
  {
    id: 'orla-alta-temporada-2026',
    slug: 'imoveis-novos-orla-fortaleza-alta-temporada-2026',
    category: 'Mercado imobiliário',
    title: 'Imóveis novos na orla e alta temporada: o que mudou em Fortaleza',
    seoTitle: 'Orla de Fortaleza: imóveis novos e alta temporada',
    excerpt:
      'Confira os preços de tabela dos imóveis novos na orla de Fortaleza, os voos extras do verão e a previsão de ocupação hoteleira para o Réveillon.',
    tags: [
      'Fortaleza',
      'Beira-Mar',
      'Meireles',
      'Mucuripe',
      'Praia de Iracema',
      'Praia do Futuro',
      'Réveillon',
      'imóveis novos',
    ],
    status: 'published',
    publishedAt: '2026-11-30T08:00:00-03:00',
    readingTime: '4 min de leitura',
    cover: {
      src: '/images/blog/beira-mar-fortaleza-2025.webp',
      alt: 'Avenida Beira-Mar, em Fortaleza.',
      caption: 'Avenida Beira-Mar, em Fortaleza, em fotografia de arquivo de setembro de 2025.',
      author: 'Joelkaula',
      source: 'https://commons.wikimedia.org/wiki/File:Avenida_Beira_Mar_(Fortaleza)_45.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    },
    sections: [
      {
        title: 'Quanto custava o metro quadrado dos imóveis novos na orla?',
        paragraphs: [
          'O metro quadrado dos apartamentos novos disponíveis na Beira-Mar de Fortaleza chegou a R$ 27.283, em média, nas tabelas de outubro. O dado veio a público no fim de novembro, na mesma semana em que o Ceará anunciou reforço nos voos de verão e a Prefeitura divulgou sua expectativa de ocupação hoteleira para o Réveillon.',
          'A região da Avenida Beira-Mar teve o maior preço médio entre as áreas pesquisadas pelo Sinduscon-CE em parceria com a Brain. Praia de Iracema apareceu em seguida. O levantamento trata a Beira-Mar como uma região própria, por isso ela aparece separada de Meireles e Mucuripe na tabela.',
        ],
        table: {
          headers: ['Região da pesquisa', 'Preço médio de tabela por m² em outubro de 2026'],
          rows: [
            ['Beira-Mar', 'R$ 27.283'],
            ['Praia de Iracema', 'R$ 23.859'],
            ['Meireles', 'R$ 21.828'],
            ['Mucuripe', 'R$ 20.902'],
          ],
        },
      },
      {
        title: 'O que o comprador pode tirar desses números?',
        paragraphs: [
          'Os valores foram conferidos na cobertura de O POVO, de 25 de novembro, e do Diário do Nordeste, de 27 de novembro. O relatório integral da pesquisa não foi localizado.',
          'A Beira-Mar concentrou 371 das 1.117 unidades lançadas em Fortaleza em outubro, cerca de um terço do total. A região registrou ainda 280 unidades vendidas no mês. Para medir a valorização de um apartamento específico, seria preciso acompanhar unidades comparáveis ao longo do tempo e conhecer os valores negociados.',
          'Ao comparar dois apartamentos no Meireles ou no Mucuripe, vale olhar a área privativa, o andar, a vista efetiva, a conservação e o condomínio. Se um está pronto e o outro ainda será entregue, entram na conta também o prazo, as condições de pagamento e o custo até a mudança.',
        ],
      },
      {
        title: 'O que muda para quem vem a Fortaleza no verão?',
        paragraphs: [
          'O Aeroporto de Fortaleza deverá receber pelo menos 170 voos extras entre dezembro de 2026 e janeiro de 2027, segundo anúncio da Secretaria do Turismo do Ceará em 23 de novembro. Para quem sai de Goiânia, a novidade é uma ligação sazonal direta com a capital cearense. A programação também prevê reforços nas conexões com São Paulo e em rotas europeias, entre elas Paris, Madri e Lisboa.',
          'Para o Réveillon, a Prefeitura estima 760 mil turistas em Fortaleza entre 23 de dezembro e 8 de janeiro, com permanência média de nove dias. Já a expectativa de 95% de ocupação se refere à hotelaria durante a virada. A projeção municipal não informa quantos apartamentos de temporada estarão reservados na Praia de Iracema, no Meireles ou em qualquer outro bairro.',
          'Para o hóspede, a comparação mais útil é o preço total para as mesmas datas e o mesmo número de pessoas. Uma diária menor pode perder a vantagem depois da taxa de limpeza. Café da manhã, quantidade e tipo de camas, vista da unidade e condições de cancelamento também podem decidir qual oferta atende melhor ao grupo.',
          'Para o proprietário, o ponto de partida é o calendário da própria unidade. Uma reserva de 30 de dezembro a 2 de janeiro, por exemplo, ocupa três noites. As noites anteriores e posteriores continuam disponíveis para outras consultas. Essa distinção permite estimar a receita a partir das reservas confirmadas e precificar as datas em aberto.',
        ],
      },
      {
        title: 'Duas novidades no mapa da cidade',
        paragraphs: [
          'Quem pesquisa um terreno ou quer entender como uma quadra foi formada ganhou uma fonte de consulta. Em 26 de novembro, a Prefeitura lançou o Seuma Urbs, plataforma que reúne plantas de parcelamento do solo, imagens georreferenciadas e arquivos de lotes, quadras e áreas públicas para download. O acervo ajuda a reconstituir o histórico da área. Para uma compra, a conferência da matrícula atualizada e das regras aplicáveis ao lote continua sendo uma etapa própria.',
          'Para quem visita a cidade no começo de dezembro, a Praia do Futuro tem uma data para marcar. O festival gastronômico TerraMar segue até 6 de dezembro, com pratos que combinam ingredientes do sertão, das serras e do litoral. A página do evento reúne as barracas, os pratos e a programação cultural para quem quer escolher onde passar o dia.',
        ],
      },
    ],
    contactTitle: 'Quer comparar imóveis ou planejar uma estadia na orla de Fortaleza?',
    contactText:
      'Fale com Adrizio. Para comprar, conte em qual região pretende morar ou investir e qual é sua faixa de valor. Para se hospedar, informe as datas, o número de pessoas e o que faz diferença para o grupo.',
    sources: [
      {
        label: 'O POVO · Preços dos imóveis novos em outubro',
        url: 'https://www.opovo.com.br/noticias/economia/2026/11/25/preco-do-m-em-fortaleza-ultrapassa-rs-27-mil-confira.html',
      },
      {
        label: 'Diário do Nordeste · Preços, lançamentos e vendas',
        url: 'https://diariodonordeste.verdesmares.com.br/opiniao/colunistas/victor-ximenes/preco-medio-do-m-na-beira-mar-em-fortaleza-passa-de-r-27-mil-veja-ranking-de-bairros-1.3808325',
      },
      {
        label: 'Setur-CE · Voos extras na alta temporada',
        url: 'https://www.ce.gov.br/setur/2026/11/23/ceara-tera-pelo-menos-170-voos-extras-na-alta-temporada-2026-2027-e-amplia-conectividade-com-mercados-nacionais-e-internacionais/',
      },
      {
        label: 'Prefeitura de Fortaleza · Estimativas para o Réveillon',
        url: 'https://www.fortaleza.ce.gov.br/noticias/reveillon-de-fortaleza-deve-movimentar-r-7-bilhoes-na-economia-e-gerar-mais-de-174-mil-empregos',
      },
      {
        label: 'Prefeitura de Fortaleza · Lançamento do Seuma Urbs',
        url: 'https://www.fortaleza.ce.gov.br/noticias/prefeitura-de-fortaleza-lanca-plataforma-digital-que-reune-a-historia-dos-loteamentos-e-facilita-consultas-urbanisticas',
      },
      {
        label: 'Festival Praia do Futuro · Programação TerraMar',
        url: 'https://visitepraiadofuturo.com.br/festival',
      },
    ],
  },
  {
    id: 'guia-meireles',
    slug: 'guia-imobiliario-meireles-fortaleza',
    category: 'Bairros',
    title: 'Meireles: um guia para entender uma das regiões mais valorizadas de Fortaleza',
    excerpt:
      'Localização, estilo de vida, perfil imobiliário e os principais fatores a observar antes de comprar, morar ou investir no Meireles.',
    status: 'planned',
  },
  {
    id: 'comprar-orla',
    slug: 'comprar-imovel-orla-fortaleza',
    category: 'Compra',
    title: 'O que analisar antes de comprar um imóvel na Orla de Fortaleza',
    excerpt:
      'Um roteiro prático sobre localização, condomínio, documentação, liquidez e outros critérios relevantes antes de tomar uma decisão.',
    status: 'planned',
  },
  {
    id: 'investimento-imobiliario',
    slug: 'investimento-imobiliario-fortaleza',
    category: 'Investimento',
    title: 'Imóvel para morar ou investir: como pensar essa decisão',
    excerpt:
      'Objetivo, horizonte de tempo, geração de renda, valorização e uso pessoal exigem critérios diferentes na escolha de um imóvel.',
    status: 'planned',
  },
]
