export const AUTHOR = 'Monika Kasperowicz-Biskupska'
export const EMAIL = ''
export const LINKEDIN_URL = ''
export const FIGMA_URL =
  'https://www.figma.com/design/jfdFFhtEQ8Ol23O2I1pR3x/Shachi-UI?node-id=0-1'
export const PROTOTYPE_EMBED_URL = ''

export const LANGS = ['pl', 'en'] as const
export type Lang = (typeof LANGS)[number]

const pl = {
  meta: {
    description: 'Case study: design system Shachi UI i aplikacja mapowa „Nad morze bez auta”.',
  },
  langSwitch: 'Wybór języka',
  topLinks: { label: 'Linki do projektu', appRepo: 'Repo aplikacji', soon: 'Wkrótce' },
  hero: {
    eyebrow: 'Case study | Shachi UI',
    title: ['Od tokenu', 'do ekranu'],
    lead: 'Design system o nadmorskim charakterze, zastosowany w aplikacji „Nad morze bez auta”.',
    author: 'Autorka',
    scope: 'Zakres',
    scopeValue: 'UI/UX, design system',
    tools: 'Narzędzia',
    imageAlt: 'Dwa ekrany aplikacji: mapa Trójmiasta i lista tras rowerowych',
  },
  stats: [
    { value: '50', label: 'komponentów' },
    { value: '85', label: 'zmiennych (tokenów)' },
    { value: '59', label: 'ikon' },
    { value: '1055', label: 'wariantów' },
  ],
  summary: [
    {
      title: 'Wyzwanie',
      text: 'Spójny interfejs dla mapy na małym ekranie: wiele kategorii miejsc, stanów i warstw.',
    },
    {
      title: 'Rozwiązanie',
      text: 'Tokeny w Figma Variables i komponenty z pełnym zestawem stanów w motywie Harbor.',
    },
    {
      title: 'Efekt',
      text: 'Ekrany aplikacji (mapa, trasy, plaże, wyszukiwanie) złożone z komponentów systemu.',
    },
  ],
  boardHint: 'Kliknij planszę, aby ją powiększyć.',
  foundations: {
    eyebrow: '01 | Fundamenty',
    title: 'Jedna decyzja, jeden token',
    lead: '85 zmiennych w nazewnictwie kategoria/grupa/skala: kolor, odstępy, promienie, typografia, breakpointy.',
    alt: 'Palety sea, eco, neutral i feedback, przykłady kontrastu WCAG, skala odstępów, promienie i typografia',
  },
  components: {
    eyebrow: '02 | Komponenty',
    title: 'Zaprojektowane także na trudne przypadki',
    lead: '50 komponentów i 1055 wariantów: hover, focus, błąd, ostrzeżenie, sukces, tylko do odczytu, disabled.',
    alt: 'Stany pola tekstowego, warianty przycisku, kontrolki wyboru i komunikaty zwrotne',
  },
  product: {
    eyebrow: '03 | W produkcie',
    title: 'Nad morze bez auta',
    lead: 'Plaże, parki, place zabaw i trasy rowerowe Trójmiasta na jednej mapie.',
    screenAlt: 'Ekran aplikacji',
    prototypeTitle: 'Klikalny prototyp aplikacji',
    screens: [
      { title: 'Mapa', text: 'Menu mapy, markery miejsc' },
      { title: 'Trasy rowerowe', text: 'Drawer, Card, Badge, ulubione' },
      { title: 'Plaże', text: 'Rozwijana Card + Button' },
    ],
  },
  code: {
    eyebrow: '04 | Design & code',
    title: 'Tokeny jako wspólne źródło prawdy',
    lead: 'Zaprojektowany pipeline, który przenosi decyzje z Figmy do komponentów w React.',
    pipeline: [
      'Figma Variables',
      'JSON',
      'Style Dictionary',
      'React (w trakcie)',
      'Storybook (w trakcie)',
    ],
    example: 'przykład',
    routeCard: { badge: 'Łatwe', button: 'Pokaż na mapie' },
  },
  footer: {
    role: 'UI/UX Design, React, TypeScript',
    links: 'Linki',
    figma: 'Zobacz plik w Figmie',
  },
}

export type Content = typeof pl

const en: Content = {
  meta: {
    description: 'Case study: the Shachi UI design system and the map app “To the Seaside Without a Car”.',
  },
  langSwitch: 'Language',
  topLinks: { label: 'Project links', appRepo: 'App repo', soon: 'Coming soon' },
  hero: {
    eyebrow: 'Case study | Shachi UI',
    title: ['From token', 'to screen'],
    lead: 'A seaside-inspired design system, applied in the app “To the Seaside Without a Car”.',
    author: 'Author',
    scope: 'Scope',
    scopeValue: 'UI/UX, design system',
    tools: 'Tools',
    imageAlt: 'Two app screens: a map of the Tricity and a list of cycling routes',
  },
  stats: [
    { value: '50', label: 'components' },
    { value: '85', label: 'variables (tokens)' },
    { value: '59', label: 'icons' },
    { value: '1055', label: 'variants' },
  ],
  summary: [
    {
      title: 'Challenge',
      text: 'A consistent interface for a map on a small screen: many place categories, states and layers.',
    },
    {
      title: 'Solution',
      text: 'Tokens in Figma Variables and components with a full set of states in the Harbor theme.',
    },
    {
      title: 'Outcome',
      text: 'App screens (map, routes, beaches, search) built entirely from system components.',
    },
  ],
  boardHint: 'Click the board to enlarge it.',
  foundations: {
    eyebrow: '01 | Foundations',
    title: 'One decision, one token',
    lead: '85 variables named category/group/scale: color, spacing, radii, typography, breakpoints.',
    alt: 'Sea, eco, neutral and feedback palettes, WCAG contrast examples, spacing scale, radii and typography',
  },
  components: {
    eyebrow: '02 | Components',
    title: 'Designed for the edge cases too',
    lead: '50 components and 1055 variants: hover, focus, error, warning, success, read-only, disabled.',
    alt: 'Text field states, button variants, selection controls and feedback messages',
  },
  product: {
    eyebrow: '03 | In the product',
    title: 'To the Seaside Without a Car',
    lead: 'Beaches, parks, playgrounds and cycling routes of the Tricity on a single map.',
    screenAlt: 'App screen',
    prototypeTitle: 'Clickable app prototype',
    screens: [
      { title: 'Map', text: 'Map menu, place markers' },
      { title: 'Cycling routes', text: 'Drawer, Card, Badge, favorites' },
      { title: 'Beaches', text: 'Expandable Card + Button' },
    ],
  },
  code: {
    eyebrow: '04 | Design & code',
    title: 'Tokens as a single source of truth',
    lead: 'A designed pipeline that carries decisions from Figma into React components.',
    pipeline: [
      'Figma Variables',
      'JSON',
      'Style Dictionary',
      'React (in progress)',
      'Storybook (in progress)',
    ],
    example: 'example',
    routeCard: { badge: 'Easy', button: 'Show on map' },
  },
  footer: {
    role: 'UI/UX Design, React, TypeScript',
    links: 'Links',
    figma: 'View the Figma file',
  },
}

export const content: Record<Lang, Content> = { pl, en }

export function codeSamples(t: Content) {
  return [
    {
      file: `tokens.json (${t.code.example})`,
      code: `{
  "color": {
    "brand": {
      "sea": { "700": { "value": "#0F5C73" } },
      "eco": { "700": { "value": "#2D6A4F" } }
    }
  },
  "radius": { "md": { "value": "8px" } }
}`,
    },
    {
      file: `tokens.css (${t.code.example})`,
      code: `:root {
  --color-brand-sea-700: #0F5C73;
  --color-brand-eco-700: #2D6A4F;
  --color-text-primary: #0D1B1E;

  --spacing-md: 16px;
  --radius-md: 8px;
}`,
    },
    {
      file: `RouteCard.tsx (${t.code.example})`,
      code: `<Card title="Orłowo – Sopot">
  <Badge color="success">
    ${t.code.routeCard.badge}
  </Badge>

  <Button
    variant="primary"
    size="medium">
    ${t.code.routeCard.button}
  </Button>
</Card>`,
    },
  ]
}
