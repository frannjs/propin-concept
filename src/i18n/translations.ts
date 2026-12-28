export type LangCode = 'ES' | 'EN' | 'PT'

export interface StepTranslation {
  id: string
  num: string
  eyebrow: string
  question: string
  description: string
  stat: string
  tag: string
}

export interface CapabilityTranslation {
  id: string
  num: string
  title: string
  copy: string
  stat: string
  pinLabel: string
}

export interface StackLayerTranslation {
  num: string
  name: string
  desc: string
  tier: 'top' | 'mid' | 'base'
}

export interface ComparisonRowTranslation {
  id: string
  topic: string
  other: string
  propin: string
}

export interface IntegrationGroupTranslation {
  id: string
  title: string
  description: string
  extra: string
  itemNames: Record<string, string>
}

export interface ResultCardTranslation {
  id: string
  prefix: string
  target: number
  suffix: string
  title: string
  detail: string
}

export interface TranslationDictionary {
  meta: {
    htmlLang: 'en' | 'es' | 'pt'
    urlParam: 'en' | 'es' | 'pt'
    title: string
    description: string
  }
  nav: {
    how: string
    product: string
    comparison: string
    integrations: string
    results: string
    articles: string
    book: string
    ariaPrimary: string
    ariaLanguage: string
    ariaToggleMenu: string
  }
  hero: {
    pill: string
    prefix: string
    highlight: string
    suffix: string
    sub: string
    primary: string
    secondary: string
    imageAlt: string
    pin1Text: string
    pin2Text: string
    pin3Text: string
  }
  marquee: {
    ariaLabel: string
  }
  workflow: {
    eyebrow: string
    heading: string
    imageAlt: string
    cta: string
    steps: StepTranslation[]
    bridge: {
      start: string
      highlight1: string
      mid1: string
      highlight2: string
      mid2: string
      highlight3: string
      end: string
    }
  }
  platform: {
    eyebrow: string
    heading: string
    productTour: string
    sampleReport: string
    freeRoutePlanner: string
    capabilities: CapabilityTranslation[]
    builtFor: string
    routeImageAlt: string
    liveOsLabel: string
    walkthroughCta: string
  }
  comparison: {
    eyebrow: string
    headingPrefix: string
    headingHighlight: string
    sub: string
    stackLayers: StackLayerTranslation[]
    stackImageAlt: string
    tabCrm: string
    tabSalesforce: string
    fullComparison: string
    colDimension: string
    colCrm: string
    colSalesforce: string
    colPropin: string
    vsCrm: ComparisonRowTranslation[]
    vsSalesforce: ComparisonRowTranslation[]
  }
  integrations: {
    eyebrow: string
    heading: string
    cta: string
    groups: IntegrationGroupTranslation[]
    trademarkNotice: string
  }
  results: {
    eyebrow: string
    headingPrefix: string
    headingHighlight: string
    headingSuffix: string
    evaluatedLabel: string
    regions: string
    stats: ResultCardTranslation[]
    footnote: string
    cta: string
  }
  footer: {
    headingPrefix: string
    headingHighlight: string
    bookDemo: string
    territoryReport: string
    colPlatform: string
    colUseCases: string
    colResources: string
    colCampo: string
    useCases: {
      b2b: string
      vending: string
      horeca: string
      merchant: string
    }
    resources: {
      articles: string
      comparison: string
      routePlanner: string
      linkedin: string
    }
    campoDesc: string
    copyright: string
    privacy: string
    terms: string
  }
  demoModal: {
    closeAria: string
    title: string
    subtitle: string
    namePlaceholder: string
    emailPlaceholder: string
    companyPlaceholder: string
    submit: string
    successTitle: string
    successPrefix: string
    successMid: string
    successCompanyBridge: string
    successEnd: string
    done: string
  }
}

export const TRANSLATIONS: Record<LangCode, TranslationDictionary> = {
  EN: {
    meta: {
      htmlLang: 'en',
      urlParam: 'en',
      title: 'Propin | The AI CRM for Field Sales Teams',
      description:
        'Who to visit, in what order and what to offer. Every day, for every rep.',
    },
    nav: {
      how: 'How it works',
      product: 'Product',
      comparison: 'Propin + CRM',
      integrations: 'Integrations',
      results: 'Results',
      articles: 'Articles',
      book: 'Book a demo',
      ariaPrimary: 'Primary navigation',
      ariaLanguage: 'Language selector',
      ariaToggleMenu: 'Toggle menu',
    },
    hero: {
      pill: '500K+ locations evaluated across Latin America & Texas',
      prefix: 'The ',
      highlight: 'AI CRM',
      suffix: ' for field sales teams',
      sub: 'Who to visit, in what order and what to offer. Every day, for every rep.',
      primary: 'Book a demo',
      secondary: 'See the product',
      imageAlt:
        'Minimalist architectural gouache illustration of a sunlit commercial and industrial district',
      pin1Text: 'Industrial area · 6 plants unvisited',
      pin2Text: 'Distribution center · ≈ 320 employees',
      pin3Text: 'Visit first · High potential',
    },
    marquee: {
      ariaLabel: 'Trusted by leading field sales organizations',
    },
    workflow: {
      eyebrow: 'How it works',
      heading: 'From the map to the visit, in four steps.',
      imageAlt:
        'Minimalist Swiss cartographic territory print highlighting priority blocks',
      cta: 'See the product in action',
      steps: [
        {
          id: 'identify',
          num: '01',
          eyebrow: 'IDENTIFY',
          question: 'Where are my opportunities?',
          description:
            'Combine your CRM and ERP data with external geospatial signals including headcount, foot traffic, and business registries to pinpoint every high-potential account on the map.',
          stat: '500K+ locations evaluated across LATAM & Texas',
          tag: 'Score 94 · Unserved block',
        },
        {
          id: 'prioritize',
          num: '02',
          eyebrow: 'PRIORITIZE & PLAN',
          question: 'Which customers should my team visit?',
          description:
            'Balance territories cleanly across KAMs and Hunters. Every morning, Propin orders the day’s stops by commercial potential and drive time.',
          stat: '90% less time spent planning weekly visits',
          tag: 'Zone B · 30 visits ordered',
        },
        {
          id: 'execute',
          num: '03',
          eyebrow: 'EXECUTE',
          question: 'What should my rep do today?',
          description:
            'Reps open Propin Campo knowing who to visit and what to offer. A short voice note or site walk-through logs the visit and updates the CRM automatically.',
          stat: 'Zero manual CRM data entry',
          tag: 'Voice note · CRM synced',
        },
        {
          id: 'learn',
          num: '04',
          eyebrow: 'LEARN',
          question: 'How does it get better?',
          description:
            'Every visit feeds back into future priorities, coaches the next pitch, and keeps institutional field memory inside the company even when reps change.',
          stat: 'Every visit makes the whole team smarter',
          tag: 'AI Coaching · +9 pts in 6 wks',
        },
      ],
      bridge: {
        start: 'Propin brings together ',
        highlight1: 'your data',
        mid1: ', ',
        highlight2: 'the market',
        mid2: ' and ',
        highlight3: 'what happens in the field',
        end: ' to tell every rep what to do today.',
      },
    },
    platform: {
      eyebrow: 'Platform',
      heading: 'One operating system, from territory plan to closed deal.',
      productTour: 'Product tour',
      sampleReport: 'Sample report',
      freeRoutePlanner: 'Free route planner',
      capabilities: [
        {
          id: 'territory',
          num: '01',
          title: 'Territory & white-space intelligence',
          copy: 'Cross your CRM, ERP, and BI with foot traffic, demographics, buildings, and public business registries to see every unserved opportunity on the map.',
          stat: '412 plants (200+ staff) mapped · 31% served · 284 still to win',
          pinLabel: 'Stop 1 · Score 94',
        },
        {
          id: 'routes',
          num: '02',
          title: 'Daily routes ordered by potential',
          copy: 'Balance zones across KAMs and Hunters. Every morning, reps get sequenced stops ranked by commercial potential and drive time on Propin Campo or WhatsApp.',
          stat: '88% of high-priority leads turn out qualified · 90% less planning time',
          pinLabel: 'Stop 3 · 11 min drive',
        },
        {
          id: 'capture',
          num: '03',
          title: 'Zero-entry capture & space mapping',
          copy: 'Voice notes, permission-based wearable audio, and phone walk-throughs map site capacity, spot broken machines, and update your CRM before the rep leaves.',
          stat: '24 tables · 96 seats · ~1,600 sq ft mapped in one walk-through',
          pinLabel: 'Space mapped · CRM synced',
        },
        {
          id: 'coaching',
          num: '04',
          title: 'AI coaching & compounding memory',
          copy: 'Score every field visit across 5 selling skills, track real-time pitches and deals, and keep full territory history inside the company when reps change.',
          stat: 'AI Coaching 84/100 (+9 pts in 6 weeks) · Full history from day one',
          pinLabel: 'Visit scored · 84/100',
        },
      ],
      builtFor:
        'Built for Vending & Micro Markets · Merchant Acquisition · CPG & Beverage · Distributors & HoReCa.',
      routeImageAlt:
        'Minimalist Swiss architectural risograph illustration of an optimized multi-stop field route',
      liveOsLabel: 'Live OS',
      walkthroughCta: 'Book a walkthrough →',
    },
    comparison: {
      eyebrow: 'Why not just a CRM?',
      headingPrefix: 'Your CRM records what already happened. ',
      headingHighlight: 'Propin tells your team what to do today.',
      sub: 'Use Propin standalone as your field CRM, or plug it straight on top of Salesforce, SAP, Microsoft Dynamics, or HubSpot. Live in 2 weeks with zero rip-and-replace.',
      stackLayers: [
        {
          num: '01',
          name: 'Propin',
          desc: 'Execution layer · What to do today',
          tier: 'top',
        },
        {
          num: '02',
          name: 'BI + Reporting',
          desc: 'What already happened',
          tier: 'mid',
        },
        {
          num: '03',
          name: 'CRM + ERP',
          desc: 'Systems of record',
          tier: 'base',
        },
      ],
      stackImageAlt:
        'Minimalist architectural illustration of three layered planes representing Propin above BI and CRM',
      tabCrm: 'vs. Traditional CRM',
      tabSalesforce: 'vs. Salesforce',
      fullComparison: 'Full comparison',
      colDimension: 'Dimension',
      colCrm: 'Traditional CRM',
      colSalesforce: 'Salesforce',
      colPropin: 'Propin',
      vsCrm: [
        {
          id: 'purpose',
          topic: 'Core purpose',
          other: 'Records past accounts, orders, and activity.',
          propin: 'Records and prioritizes, telling every rep what to do today and why.',
        },
        {
          id: 'opportunities',
          topic: 'New opportunities',
          other: 'Only holds leads someone manually uploaded.',
          propin:
            'Finds physical businesses from foot traffic, registries, and socio-demographics.',
        },
        {
          id: 'routes',
          topic: 'Maps & daily routes',
          other: 'Paid add-on configured separately.',
          propin:
            'Included and ranked by commercial potential and drive time every morning.',
        },
        {
          id: 'feedback',
          topic: 'Field feedback loop',
          other: 'Static notes typed after the visit.',
          propin:
            'Every visit refines tomorrow’s priorities and coaches the next pitch.',
        },
        {
          id: 'implementation',
          topic: 'Implementation',
          other: 'Months of setup, migration, and a dedicated admin.',
          propin:
            'Live in 2 weeks, standalone or connected to your existing CRM/ERP.',
        },
      ],
      vsSalesforce: [
        {
          id: 'built-for',
          topic: 'Built for',
          other: 'General-purpose CRM across all sales motions.',
          propin:
            'Purpose-built for field sales where every workflow runs on your territory map.',
        },
        {
          id: 'maps',
          topic: 'Maps & routes',
          other: 'Requires Salesforce Maps (licensed separately).',
          propin:
            'Built in: daily route per rep ordered by commercial potential.',
        },
        {
          id: 'market-data',
          topic: 'External market data',
          other: 'Requires third-party data integrations.',
          propin:
            'Native geospatial signals: foot traffic, retail landscape, registries & permits.',
        },
        {
          id: 'prioritization',
          topic: 'Daily prioritization',
          other: 'Manual rules or custom models built by a partner.',
          propin:
            'Explainable AI scores every account and prospect automatically every day.',
        },
        {
          id: 'together',
          topic: 'Using both together',
          other: 'Stays your primary system of record.',
          propin:
            'Propin reads accounts from Salesforce and writes back every visit in 2 weeks.',
        },
      ],
    },
    integrations: {
      eyebrow: 'Integrations',
      heading: 'Works with the systems you already use.',
      cta: 'Ask about your integration →',
      groups: [
        {
          id: 'crm-erp',
          title: 'CRM and ERP',
          description:
            'Your customers, orders and sales history flow in. Visit results flow back.',
          extra: 'Other CRM or ERP',
          itemNames: {
            salesforce: 'Salesforce',
            dynamics: 'Microsoft Dynamics',
            sap: 'SAP',
            hubspot: 'HubSpot',
          },
        },
        {
          id: 'data-reports',
          title: 'Data and reports',
          description:
            'Spreadsheets, BI and machine data, so priorities reflect what is really selling.',
          extra: 'Other data source',
          itemNames: {
            excel: 'Excel / CSV',
            powerbi: 'Power BI',
            tableau: 'Tableau',
            vending: 'Vending telemetry (VMS)',
          },
        },
        {
          id: 'rep-tools',
          title: 'Where your reps work',
          description:
            'The Propin Campo app and the daily plan reach each rep in the tools they already open.',
          extra: 'Other app',
          itemNames: {
            ios: 'iOS',
            android: 'Android',
            whatsapp: 'WhatsApp',
            teams: 'Microsoft Teams',
          },
        },
      ],
      trademarkNotice:
        'Salesforce, Microsoft Dynamics, SAP, HubSpot, Excel, Power BI, Tableau, WhatsApp, Microsoft Teams, iOS and Android are trademarks of their respective owners. Propin is not affiliated with them.',
    },
    results: {
      eyebrow: 'Results',
      headingPrefix: 'Same team. ',
      headingHighlight: 'More ground',
      headingSuffix: ' covered.',
      evaluatedLabel: 'Locations evaluated in 2026',
      regions: 'Mexico · Peru · Brazil · Texas',
      stats: [
        {
          id: 'productivity',
          prefix: '',
          target: 2,
          suffix: '×',
          title: 'Rep productivity',
          detail: 'More daily visits with the same team.',
        },
        {
          id: 'conversion',
          prefix: '',
          target: 3,
          suffix: '×',
          title: 'Higher conversion',
          detail: 'Uplift across top-priority territories.',
        },
        {
          id: 'opportunities',
          prefix: '+',
          target: 40,
          suffix: '%',
          title: 'More opportunities',
          detail: 'Qualified accounts uncovered on the map.',
        },
        {
          id: 'planning',
          prefix: '',
          target: 90,
          suffix: '%',
          title: 'Less planning time',
          detail: 'Weekly routes ordered automatically.',
        },
      ],
      footnote:
        'Results from selected customer deployments. Actual results vary by market, team and implementation.',
      cta: 'See what Propin uncovers in your territory',
    },
    footer: {
      headingPrefix:
        'Every field sales team will run on an operating system. ',
      headingHighlight: "We're building it.",
      bookDemo: 'Book a demo',
      territoryReport: 'Get territory report',
      colPlatform: 'Platform',
      colUseCases: 'Use cases',
      colResources: 'Resources',
      colCampo: 'Propin Campo',
      useCases: {
        b2b: 'B2B field sales',
        vending: 'Vending & Micro Markets',
        horeca: 'HoReCa',
        merchant: 'Merchant acquisition',
      },
      resources: {
        articles: 'Articles',
        comparison: 'Propin + your CRM',
        routePlanner: 'Route planner',
        linkedin: 'LinkedIn',
      },
      campoDesc: 'Web for managers. Mobile app for field reps.',
      copyright: '© 2026 Propin · Worinco LTD',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
    },
    demoModal: {
      closeAria: 'Close',
      title: 'Book a demo',
      subtitle:
        'See Propin running on your territory in a 25-minute walkthrough.',
      namePlaceholder: 'Full name',
      emailPlaceholder: 'Work email',
      companyPlaceholder: 'Company & region',
      submit: 'Request walkthrough',
      successTitle: "We'll be in touch shortly.",
      successPrefix: 'Thanks, ',
      successMid: ". We'll reach out to ",
      successCompanyBridge: ' to schedule a walkthrough for ',
      successEnd: '.',
      done: 'Done',
    },
  },

  ES: {
    meta: {
      htmlLang: 'es',
      urlParam: 'es',
      title: 'Propin | El AI CRM para equipos de ventas en campo',
      description:
        'A quién visitar, en qué orden y qué ofrecer. Cada día, para cada vendedor.',
    },
    nav: {
      how: 'Cómo funciona',
      product: 'Producto',
      comparison: 'Propin + CRM',
      integrations: 'Integraciones',
      results: 'Resultados',
      articles: 'Artículos',
      book: 'Agendar demo',
      ariaPrimary: 'Navegación principal',
      ariaLanguage: 'Selector de idioma',
      ariaToggleMenu: 'Abrir o cerrar menú',
    },
    hero: {
      pill: 'Más de 500K ubicaciones evaluadas en Latinoamérica y Texas',
      prefix: 'El ',
      highlight: 'AI CRM',
      suffix: ' para equipos de ventas en campo',
      sub: 'A quién visitar, en qué orden y qué ofrecer. Cada día, para cada vendedor.',
      primary: 'Agendar demo',
      secondary: 'Ver el producto',
      imageAlt:
        'Ilustración arquitectónica minimalista en gouache de un distrito comercial e industrial soleado',
      pin1Text: 'Zona industrial · 6 plantas sin visitar',
      pin2Text: 'Centro de distribución · ≈ 320 empleados',
      pin3Text: 'Visitar primero · Alto potencial',
    },
    marquee: {
      ariaLabel: 'Con la confianza de equipos líderes de ventas en campo',
    },
    workflow: {
      eyebrow: 'Cómo funciona',
      heading: 'Del mapa a la visita, en cuatro pasos.',
      imageAlt:
        'Ilustración cartográfica minimalista estilo suizo destacando manzanas prioritarias',
      cta: 'Ver el producto en acción',
      steps: [
        {
          id: 'identify',
          num: '01',
          eyebrow: 'IDENTIFICAR',
          question: '¿Dónde están mis oportunidades?',
          description:
            'Combina los datos de tu CRM y ERP con señales geoespaciales externas —como dotación de personal, flujo peatonal y registros comerciales— para ubicar cada cuenta de alto potencial en el mapa.',
          stat: 'Más de 500K ubicaciones evaluadas en LATAM y Texas',
          tag: 'Score 94 · Zona sin cubrir',
        },
        {
          id: 'prioritize',
          num: '02',
          eyebrow: 'PRIORIZAR Y PLANIFICAR',
          question: '¿A qué clientes debe visitar mi equipo?',
          description:
            'Equilibra los territorios con precisión entre KAMs y Hunters. Cada mañana, Propin ordena las paradas del día según el potencial comercial y el tiempo de traslado.',
          stat: '90% menos tiempo planificando visitas semanales',
          tag: 'Zona B · 30 visitas ordenadas',
        },
        {
          id: 'execute',
          num: '03',
          eyebrow: 'EJECUTAR',
          question: '¿Qué debe hacer mi vendedor hoy?',
          description:
            'Los vendedores abren Propin Campo sabiendo a quién visitar y qué ofrecer. Una breve nota de voz o un recorrido del local registra la visita y actualiza el CRM automáticamente.',
          stat: 'Cero carga manual de datos en el CRM',
          tag: 'Nota de voz · CRM sincronizado',
        },
        {
          id: 'learn',
          num: '04',
          eyebrow: 'APRENDER',
          question: '¿Cómo mejora con el tiempo?',
          description:
            'Cada visita retroalimenta las prioridades futuras, entrena el siguiente pitch y conserva la memoria territorial dentro de la empresa incluso cuando cambian los vendedores.',
          stat: 'Cada visita vuelve más inteligente a todo el equipo',
          tag: 'Coaching IA · +9 pts en 6 sem',
        },
      ],
      bridge: {
        start: 'Propin une ',
        highlight1: 'tus datos',
        mid1: ', ',
        highlight2: 'el mercado',
        mid2: ' y ',
        highlight3: 'lo que ocurre en campo',
        end: ' para decirle a cada vendedor qué hacer hoy.',
      },
    },
    platform: {
      eyebrow: 'Plataforma',
      heading: 'Un sistema operativo, del plan territorial al cierre de venta.',
      productTour: 'Recorrido del producto',
      sampleReport: 'Reporte de muestra',
      freeRoutePlanner: 'Planificador de rutas gratis',
      capabilities: [
        {
          id: 'territory',
          num: '01',
          title: 'Inteligencia territorial y espacios en blanco',
          copy: 'Cruza tu CRM, ERP y BI con tráfico peatonal, demografía, edificios y registros públicos de empresas para ver en el mapa cada oportunidad sin atender.',
          stat: '412 plantas (+200 personas) mapeadas · 31% atendidas · 284 por ganar',
          pinLabel: 'Parada 1 · Score 94',
        },
        {
          id: 'routes',
          num: '02',
          title: 'Rutas diarias ordenadas por potencial',
          copy: 'Balancea zonas entre KAMs y Hunters. Cada mañana, los vendedores reciben paradas secuenciadas por potencial comercial y tiempo de viaje en Propin Campo o WhatsApp.',
          stat: '88% de los leads prioritarios califican · 90% menos tiempo de planificación',
          pinLabel: 'Parada 3 · 11 min de viaje',
        },
        {
          id: 'capture',
          num: '03',
          title: 'Captura sin tipeo y mapeo de espacios',
          copy: 'Notas de voz, audio wearable con permiso y recorridos con el celular mapean la capacidad del local, detectan equipos con fallas y actualizan tu CRM antes de salir.',
          stat: '24 mesas · 96 lugares · ~150 m² mapeados en un solo recorrido',
          pinLabel: 'Espacio mapeado · CRM al día',
        },
        {
          id: 'coaching',
          num: '04',
          title: 'Coaching con IA y memoria acumulativa',
          copy: 'Evalúa cada visita en 5 habilidades de venta, da seguimiento en tiempo real a pitches y negocios, y conserva todo el historial territorial cuando rotan los vendedores.',
          stat: 'Coaching IA 84/100 (+9 pts en 6 semanas) · Historial completo desde el día uno',
          pinLabel: 'Visita evaluada · 84/100',
        },
      ],
      builtFor:
        'Diseñado para Vending y Micro Markets · Adquisición de comercios · Consumo Masivo y Bebidas · Distribuidores y HoReCa.',
      routeImageAlt:
        'Ilustración risográfica arquitectónica minimalista de una ruta en campo optimizada con múltiples paradas',
      liveOsLabel: 'OS en vivo',
      walkthroughCta: 'Agendar recorrido →',
    },
    comparison: {
      eyebrow: '¿Por qué no solo un CRM?',
      headingPrefix: 'Tu CRM registra lo que ya pasó. ',
      headingHighlight: 'Propin le dice a tu equipo qué hacer hoy.',
      sub: 'Usa Propin de forma independiente como tu CRM de campo, o conéctalo directamente sobre Salesforce, SAP, Microsoft Dynamics o HubSpot. En producción en 2 semanas, sin reemplazos traumáticos.',
      stackLayers: [
        {
          num: '01',
          name: 'Propin',
          desc: 'Capa de ejecución · Qué hacer hoy',
          tier: 'top',
        },
        {
          num: '02',
          name: 'BI + Reportes',
          desc: 'Lo que ya ocurrió',
          tier: 'mid',
        },
        {
          num: '03',
          name: 'CRM + ERP',
          desc: 'Sistemas de registro',
          tier: 'base',
        },
      ],
      stackImageAlt:
        'Ilustración arquitectónica minimalista de tres planos superpuestos representando a Propin sobre BI y CRM',
      tabCrm: 'vs. CRM tradicional',
      tabSalesforce: 'vs. Salesforce',
      fullComparison: 'Comparación completa',
      colDimension: 'Dimensión',
      colCrm: 'CRM tradicional',
      colSalesforce: 'Salesforce',
      colPropin: 'Propin',
      vsCrm: [
        {
          id: 'purpose',
          topic: 'Propósito principal',
          other: 'Registra cuentas pasadas, pedidos y actividad.',
          propin:
            'Registra y prioriza, indicando a cada vendedor qué hacer hoy y por qué.',
        },
        {
          id: 'opportunities',
          topic: 'Nuevas oportunidades',
          other: 'Solo guarda leads que alguien cargó manualmente.',
          propin:
            'Encuentra comercios físicos a partir de tráfico peatonal, registros y sociodemografía.',
        },
        {
          id: 'routes',
          topic: 'Mapas y rutas diarias',
          other: 'Complemento pago configurado por separado.',
          propin:
            'Incluido y ordenado cada mañana por potencial comercial y tiempo de traslado.',
        },
        {
          id: 'feedback',
          topic: 'Ciclo de aprendizaje',
          other: 'Notas estáticas escritas después de la visita.',
          propin:
            'Cada visita afina las prioridades de mañana y entrena el próximo pitch.',
        },
        {
          id: 'implementation',
          topic: 'Implementación',
          other: 'Meses de configuración, migración y un administrador dedicado.',
          propin:
            'En marcha en 2 semanas, independiente o conectado a tu CRM/ERP actual.',
        },
      ],
      vsSalesforce: [
        {
          id: 'built-for',
          topic: 'Pensado para',
          other: 'CRM de propósito general para todo tipo de ventas.',
          propin:
            'Creado específicamente para ventas en campo, donde cada flujo corre sobre tu mapa territorial.',
        },
        {
          id: 'maps',
          topic: 'Mapas y rutas',
          other: 'Requiere Salesforce Maps (con licencia aparte).',
          propin:
            'Integrado de origen: ruta diaria por vendedor ordenada por potencial comercial.',
        },
        {
          id: 'market-data',
          topic: 'Datos externos del mercado',
          other: 'Requiere integraciones de datos de terceros.',
          propin:
            'Señales geoespaciales nativas: tráfico peatonal, entorno comercial, registros y permisos.',
        },
        {
          id: 'prioritization',
          topic: 'Priorización diaria',
          other: 'Reglas manuales o modelos a medida hechos por un partner.',
          propin:
            'IA explicable puntúa automáticamente cada cuenta y prospecto todos los días.',
        },
        {
          id: 'together',
          topic: 'Usando ambos juntos',
          other: 'Sigue siendo tu sistema principal de registro.',
          propin:
            'Propin lee cuentas desde Salesforce y devuelve cada visita en 2 semanas.',
        },
      ],
    },
    integrations: {
      eyebrow: 'Integraciones',
      heading: 'Funciona con los sistemas que ya usas.',
      cta: 'Consulta por tu integración →',
      groups: [
        {
          id: 'crm-erp',
          title: 'CRM y ERP',
          description:
            'Tus clientes, pedidos e historial de ventas ingresan. Los resultados de cada visita regresan.',
          extra: 'Otro CRM o ERP',
          itemNames: {
            salesforce: 'Salesforce',
            dynamics: 'Microsoft Dynamics',
            sap: 'SAP',
            hubspot: 'HubSpot',
          },
        },
        {
          id: 'data-reports',
          title: 'Datos y reportes',
          description:
            'Hojas de cálculo, BI y telemetría de equipos, para que las prioridades reflejen lo que realmente se vende.',
          extra: 'Otra fuente de datos',
          itemNames: {
            excel: 'Excel / CSV',
            powerbi: 'Power BI',
            tableau: 'Tableau',
            vending: 'Telemetría vending (VMS)',
          },
        },
        {
          id: 'rep-tools',
          title: 'Donde trabajan tus vendedores',
          description:
            'La app Propin Campo y el plan diario llegan a cada vendedor en las herramientas que ya abre.',
          extra: 'Otra aplicación',
          itemNames: {
            ios: 'iOS',
            android: 'Android',
            whatsapp: 'WhatsApp',
            teams: 'Microsoft Teams',
          },
        },
      ],
      trademarkNotice:
        'Salesforce, Microsoft Dynamics, SAP, HubSpot, Excel, Power BI, Tableau, WhatsApp, Microsoft Teams, iOS y Android son marcas registradas de sus respectivos propietarios. Propin no está afiliado a ellos.',
    },
    results: {
      eyebrow: 'Resultados',
      headingPrefix: 'El mismo equipo. ',
      headingHighlight: 'Más territorio',
      headingSuffix: ' cubierto.',
      evaluatedLabel: 'Ubicaciones evaluadas en 2026',
      regions: 'México · Perú · Brasil · Texas',
      stats: [
        {
          id: 'productivity',
          prefix: '',
          target: 2,
          suffix: '×',
          title: 'Productividad por vendedor',
          detail: 'Más visitas diarias con el mismo equipo.',
        },
        {
          id: 'conversion',
          prefix: '',
          target: 3,
          suffix: '×',
          title: 'Mayor conversión',
          detail: 'Aumento en territorios de alta prioridad.',
        },
        {
          id: 'opportunities',
          prefix: '+',
          target: 40,
          suffix: '%',
          title: 'Más oportunidades',
          detail: 'Cuentas calificadas descubiertas en el mapa.',
        },
        {
          id: 'planning',
          prefix: '',
          target: 90,
          suffix: '%',
          title: 'Menos tiempo planificando',
          detail: 'Rutas semanales ordenadas automáticamente.',
        },
      ],
      footnote:
        'Resultados de implementaciones seleccionadas con clientes. Los resultados reales varían según el mercado, el equipo y la implementación.',
      cta: 'Descubre qué encuentra Propin en tu territorio',
    },
    footer: {
      headingPrefix:
        'Cada equipo de ventas en campo funcionará sobre un sistema operativo. ',
      headingHighlight: 'Lo estamos construyendo.',
      bookDemo: 'Agendar demo',
      territoryReport: 'Pedir reporte territorial',
      colPlatform: 'Plataforma',
      colUseCases: 'Casos de uso',
      colResources: 'Recursos',
      colCampo: 'Propin Campo',
      useCases: {
        b2b: 'Ventas B2B en campo',
        vending: 'Vending y Micro Markets',
        horeca: 'HoReCa',
        merchant: 'Adquisición de comercios',
      },
      resources: {
        articles: 'Artículos',
        comparison: 'Propin + tu CRM',
        routePlanner: 'Planificador de rutas',
        linkedin: 'LinkedIn',
      },
      campoDesc: 'Web para gerentes. App móvil para vendedores en campo.',
      copyright: '© 2026 Propin · Worinco LTD',
      privacy: 'Política de Privacidad',
      terms: 'Términos y Condiciones',
    },
    demoModal: {
      closeAria: 'Cerrar',
      title: 'Agendar demo',
      subtitle:
        'Mira a Propin funcionando en tu territorio en un recorrido de 25 minutos.',
      namePlaceholder: 'Nombre completo',
      emailPlaceholder: 'Correo corporativo',
      companyPlaceholder: 'Empresa y región',
      submit: 'Solicitar recorrido',
      successTitle: 'Nos pondremos en contacto pronto.',
      successPrefix: 'Gracias, ',
      successMid: '. Escribiremos a ',
      successCompanyBridge: ' para coordinar un recorrido para ',
      successEnd: '.',
      done: 'Listo',
    },
  },

  PT: {
    meta: {
      htmlLang: 'pt',
      urlParam: 'pt',
      title: 'Propin | O AI CRM para equipes de vendas em campo',
      description:
        'Quem visitar, em qual ordem e o que oferecer. Todos os dias, para cada vendedor.',
    },
    nav: {
      how: 'Como funciona',
      product: 'Produto',
      comparison: 'Propin + CRM',
      integrations: 'Integrações',
      results: 'Resultados',
      articles: 'Artigos',
      book: 'Agendar demo',
      ariaPrimary: 'Navegação principal',
      ariaLanguage: 'Seletor de idioma',
      ariaToggleMenu: 'Abrir ou fechar menu',
    },
    hero: {
      pill: 'Mais de 500K locais avaliados na América Latina e Texas',
      prefix: 'O ',
      highlight: 'AI CRM',
      suffix: ' para equipes de vendas em campo',
      sub: 'Quem visitar, em qual ordem e o que oferecer. Todos os dias, para cada vendedor.',
      primary: 'Agendar demo',
      secondary: 'Ver o produto',
      imageAlt:
        'Ilustração arquitetônica minimalista em guache de um distrito comercial e industrial ensolarado',
      pin1Text: 'Área industrial · 6 fábricas não visitadas',
      pin2Text: 'Centro de distribuição · ≈ 320 funcionários',
      pin3Text: 'Visitar primeiro · Alto potencial',
    },
    marquee: {
      ariaLabel: 'Com a confiança de equipes líderes de vendas em campo',
    },
    workflow: {
      eyebrow: 'Como funciona',
      heading: 'Do mapa à visita, em quatro passos.',
      imageAlt:
        'Ilustração cartográfica minimalista estilo suíço destacando quadras prioritárias',
      cta: 'Ver o produto em ação',
      steps: [
        {
          id: 'identify',
          num: '01',
          eyebrow: 'IDENTIFICAR',
          question: 'Onde estão as minhas oportunidades?',
          description:
            'Combine dados do seu CRM e ERP com sinais geoespaciais externos — como número de funcionários, fluxo de pessoas e registros empresariais — para localizar cada conta de alto potencial no mapa.',
          stat: 'Mais de 500K locais avaliados na LATAM e no Texas',
          tag: 'Score 94 · Quadra não atendida',
        },
        {
          id: 'prioritize',
          num: '02',
          eyebrow: 'PRIORIZAR E PLANEJAR',
          question: 'Quais clientes minha equipe deve visitar?',
          description:
            'Equilibre territórios com clareza entre KAMs e Hunters. Todas as manhãs, o Propin ordena as paradas do dia por potencial comercial e tempo de deslocamento.',
          stat: '90% menos tempo planejando visitas semanais',
          tag: 'Zona B · 30 visitas ordenadas',
        },
        {
          id: 'execute',
          num: '03',
          eyebrow: 'EXECUTAR',
          question: 'O que meu vendedor deve fazer hoje?',
          description:
            'Os vendedores abrem o Propin Campo sabendo quem visitar e o que oferecer. Uma nota de voz curta ou um tour pelo local registra a visita e atualiza o CRM automaticamente.',
          stat: 'Zero preenchimento manual no CRM',
          tag: 'Nota de voz · CRM sincronizado',
        },
        {
          id: 'learn',
          num: '04',
          eyebrow: 'APRENDER',
          question: 'Como o sistema melhora?',
          description:
            'Cada visita refina as prioridades futuras, orienta o próximo pitch e mantém a memória territorial dentro da empresa mesmo quando vendedores saem ou mudam de rota.',
          stat: 'Cada visita torna toda a equipe mais inteligente',
          tag: 'Coaching IA · +9 pts em 6 sem',
        },
      ],
      bridge: {
        start: 'O Propin reúne ',
        highlight1: 'seus dados',
        mid1: ', ',
        highlight2: 'o mercado',
        mid2: ' e ',
        highlight3: 'o que acontece em campo',
        end: ' para dizer a cada vendedor o que fazer hoje.',
      },
    },
    platform: {
      eyebrow: 'Plataforma',
      heading: 'Um sistema operacional, do plano territorial ao negócio fechado.',
      productTour: 'Tour do produto',
      sampleReport: 'Relatório de amostra',
      freeRoutePlanner: 'Planejador de rotas grátis',
      capabilities: [
        {
          id: 'territory',
          num: '01',
          title: 'Inteligência territorial e espaços em branco',
          copy: 'Cruze seu CRM, ERP e BI com fluxo de pessoas, demografia, imóveis e registros públicos de empresas para enxergar no mapa cada oportunidade ainda não atendida.',
          stat: '412 plantas (+200 pessoas) mapeadas · 31% atendidas · 284 para conquistar',
          pinLabel: 'Parada 1 · Score 94',
        },
        {
          id: 'routes',
          num: '02',
          title: 'Rotas diárias ordenadas por potencial',
          copy: 'Equilibre zonas entre KAMs e Hunters. Todas as manhãs, os vendedores recebem paradas sequenciadas por potencial comercial e tempo de trajeto no Propin Campo ou WhatsApp.',
          stat: '88% dos leads prioritários são qualificados · 90% menos tempo planejando',
          pinLabel: 'Parada 3 · 11 min de trajeto',
        },
        {
          id: 'capture',
          num: '03',
          title: 'Captura sem digitação e mapeamento do local',
          copy: 'Notas de voz, áudio wearable com permissão e caminhadas com o celular mapeiam a capacidade do ponto, identificam máquinas paradas e atualizam seu CRM antes da saída.',
          stat: '24 mesas · 96 lugares · ~150 m² mapeados em uma única visita',
          pinLabel: 'Espaço mapeado · CRM atualizado',
        },
        {
          id: 'coaching',
          num: '04',
          title: 'Coaching com IA e memória acumulativa',
          copy: 'Avalie cada visita em 5 habilidades de venda, acompanhe pitches e negociações em tempo real e preserve todo o histórico territorial quando a equipe muda.',
          stat: 'Coaching IA 84/100 (+9 pts em 6 semanas) · Histórico completo desde o dia um',
          pinLabel: 'Visita avaliada · 84/100',
        },
      ],
      builtFor:
        'Feito para Vending e Micro Markets · Aquisição de estabelecimentos · Bens de Consumo e Bebidas · Distribuidores e HoReCa.',
      routeImageAlt:
        'Ilustração risográfica arquitetônica minimalista de uma rota em campo otimizada com várias paradas',
      liveOsLabel: 'OS ao vivo',
      walkthroughCta: 'Agendar apresentação →',
    },
    comparison: {
      eyebrow: 'Por que não apenas um CRM?',
      headingPrefix: 'Seu CRM registra o que já aconteceu. ',
      headingHighlight: 'O Propin diz à sua equipe o que fazer hoje.',
      sub: 'Use o Propin de forma independente como seu CRM de campo, ou conecte-o diretamente sobre Salesforce, SAP, Microsoft Dynamics ou HubSpot. No ar em 2 semanas, sem substituições complexas.',
      stackLayers: [
        {
          num: '01',
          name: 'Propin',
          desc: 'Camada de execução · O que fazer hoje',
          tier: 'top',
        },
        {
          num: '02',
          name: 'BI + Relatórios',
          desc: 'O que já aconteceu',
          tier: 'mid',
        },
        {
          num: '03',
          name: 'CRM + ERP',
          desc: 'Sistemas de registro',
          tier: 'base',
        },
      ],
      stackImageAlt:
        'Ilustração arquitetônica minimalista de três planos sobrepostos representando o Propin acima de BI e CRM',
      tabCrm: 'vs. CRM tradicional',
      tabSalesforce: 'vs. Salesforce',
      fullComparison: 'Comparação completa',
      colDimension: 'Dimensão',
      colCrm: 'CRM tradicional',
      colSalesforce: 'Salesforce',
      colPropin: 'Propin',
      vsCrm: [
        {
          id: 'purpose',
          topic: 'Propósito central',
          other: 'Registra contas passadas, pedidos e atividades.',
          propin:
            'Registra e prioriza, dizendo a cada vendedor o que fazer hoje e por quê.',
        },
        {
          id: 'opportunities',
          topic: 'Novas oportunidades',
          other: 'Mantém apenas leads que alguém cadastrou manualmente.',
          propin:
            'Descobre negócios físicos com base em fluxo de pessoas, registros e sociodemografia.',
        },
        {
          id: 'routes',
          topic: 'Mapas e rotas diárias',
          other: 'Complemento pago configurado à parte.',
          propin:
            'Incluído e ordenado todas as manhãs por potencial comercial e tempo de trajeto.',
        },
        {
          id: 'feedback',
          topic: 'Ciclo de aprendizado',
          other: 'Anotações estáticas digitadas após a visita.',
          propin:
            'Cada visita refina as prioridades de amanhã e orienta o próximo pitch.',
        },
        {
          id: 'implementation',
          topic: 'Implementação',
          other: 'Meses de configuração, migração e um administrador dedicado.',
          propin:
            'No ar em 2 semanas, independente ou integrado ao seu CRM/ERP atual.',
        },
      ],
      vsSalesforce: [
        {
          id: 'built-for',
          topic: 'Construído para',
          other: 'CRM de uso geral para todos os modelos de venda.',
          propin:
            'Projetado para vendas em campo, onde cada fluxo roda sobre o seu mapa territorial.',
        },
        {
          id: 'maps',
          topic: 'Mapas e rotas',
          other: 'Exige Salesforce Maps (licenciado separadamente).',
          propin:
            'Integrado de fábrica: rota diária por vendedor ordenada por potencial comercial.',
        },
        {
          id: 'market-data',
          topic: 'Dados externos de mercado',
          other: 'Exige integrações de dados de terceiros.',
          propin:
            'Sinais geoespaciais nativos: fluxo de pessoas, cenário varejista, registros e alvarás.',
        },
        {
          id: 'prioritization',
          topic: 'Priorização diária',
          other: 'Regras manuais ou modelos customizados feitos por um parceiro.',
          propin:
            'IA explicável pontua automaticamente cada conta e prospect todos os dias.',
        },
        {
          id: 'together',
          topic: 'Usando ambos juntos',
          other: 'Permanece como seu sistema principal de registro.',
          propin:
            'O Propin lê contas do Salesforce e grava de volta cada visita em 2 semanas.',
        },
      ],
    },
    integrations: {
      eyebrow: 'Integrações',
      heading: 'Funciona com os sistemas que você já usa.',
      cta: 'Pergunte sobre a sua integração →',
      groups: [
        {
          id: 'crm-erp',
          title: 'CRM e ERP',
          description:
            'Seus clientes, pedidos e histórico de vendas entram. Os resultados das visitas voltam.',
          extra: 'Outro CRM ou ERP',
          itemNames: {
            salesforce: 'Salesforce',
            dynamics: 'Microsoft Dynamics',
            sap: 'SAP',
            hubspot: 'HubSpot',
          },
        },
        {
          id: 'data-reports',
          title: 'Dados e relatórios',
          description:
            'Planilhas, BI e telemetria de máquinas, para que as prioridades reflitam o que realmente vende.',
          extra: 'Outra fonte de dados',
          itemNames: {
            excel: 'Excel / CSV',
            powerbi: 'Power BI',
            tableau: 'Tableau',
            vending: 'Telemetria vending (VMS)',
          },
        },
        {
          id: 'rep-tools',
          title: 'Onde seus vendedores trabalham',
          description:
            'O app Propin Campo e o plano diário chegam a cada vendedor nas ferramentas que ele já abre.',
          extra: 'Outro app',
          itemNames: {
            ios: 'iOS',
            android: 'Android',
            whatsapp: 'WhatsApp',
            teams: 'Microsoft Teams',
          },
        },
      ],
      trademarkNotice:
        'Salesforce, Microsoft Dynamics, SAP, HubSpot, Excel, Power BI, Tableau, WhatsApp, Microsoft Teams, iOS e Android são marcas registradas de seus respectivos proprietários. O Propin não é afiliado a eles.',
    },
    results: {
      eyebrow: 'Resultados',
      headingPrefix: 'A mesma equipe. ',
      headingHighlight: 'Mais território',
      headingSuffix: ' coberto.',
      evaluatedLabel: 'Locais avaliados em 2026',
      regions: 'México · Peru · Brasil · Texas',
      stats: [
        {
          id: 'productivity',
          prefix: '',
          target: 2,
          suffix: '×',
          title: 'Produtividade por vendedor',
          detail: 'Mais visitas diárias com a mesma equipe.',
        },
        {
          id: 'conversion',
          prefix: '',
          target: 3,
          suffix: '×',
          title: 'Maior conversão',
          detail: 'Ganho nos territórios de maior prioridade.',
        },
        {
          id: 'opportunities',
          prefix: '+',
          target: 40,
          suffix: '%',
          title: 'Mais oportunidades',
          detail: 'Contas qualificadas descobertas no mapa.',
        },
        {
          id: 'planning',
          prefix: '',
          target: 90,
          suffix: '%',
          title: 'Menos tempo planejando',
          detail: 'Rotas semanais ordenadas automaticamente.',
        },
      ],
      footnote:
        'Resultados de implantações selecionadas com clientes. Os resultados reais variam conforme mercado, equipe e implementação.',
      cta: 'Veja o que o Propin descobre no seu território',
    },
    footer: {
      headingPrefix:
        'Toda equipe de vendas em campo vai operar sobre um sistema operacional. ',
      headingHighlight: 'Estamos construindo isso.',
      bookDemo: 'Agendar demo',
      territoryReport: 'Receber relatório territorial',
      colPlatform: 'Plataforma',
      colUseCases: 'Casos de uso',
      colResources: 'Recursos',
      colCampo: 'Propin Campo',
      useCases: {
        b2b: 'Vendas B2B em campo',
        vending: 'Vending e Micro Markets',
        horeca: 'HoReCa',
        merchant: 'Aquisição de estabelecimentos',
      },
      resources: {
        articles: 'Artigos',
        comparison: 'Propin + seu CRM',
        routePlanner: 'Planejador de rotas',
        linkedin: 'LinkedIn',
      },
      campoDesc: 'Web para gestores. App móvel para vendedores em campo.',
      copyright: '© 2026 Propin · Worinco LTD',
      privacy: 'Política de Privacidade',
      terms: 'Termos e Condições',
    },
    demoModal: {
      closeAria: 'Fechar',
      title: 'Agendar demo',
      subtitle:
        'Veja o Propin rodando no seu território em uma apresentação de 25 minutos.',
      namePlaceholder: 'Nome completo',
      emailPlaceholder: 'E-mail corporativo',
      companyPlaceholder: 'Empresa e região',
      submit: 'Solicitar apresentação',
      successTitle: 'Entraremos em contato em breve.',
      successPrefix: 'Obrigado, ',
      successMid: '. Vamos escrever para ',
      successCompanyBridge: ' para agendar uma apresentação para ',
      successEnd: '.',
      done: 'Concluir',
    },
  },
}
