export const AUTHOR = 'Monika Kasperowicz-Biskupska'
export const EMAIL = ''
export const LINKEDIN_URL = ''
export const FIGMA_URL =
  'https://www.figma.com/design/jfdFFhtEQ8Ol23O2I1pR3x/Shachi-UI?node-id=0-1'
export const PROTOTYPE_EMBED_URL = ''

export const stats = [
  { value: '50', label: 'komponentów' },
  { value: '85', label: 'zmiennych (tokenów)' },
  { value: '59', label: 'ikon' },
  { value: '1055', label: 'wariantów' },
]

export const summary = [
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
]

export const pipeline = [
  'Figma Variables',
  'JSON',
  'Style Dictionary',
  'React (w trakcie)',
  'Storybook (w trakcie)',
]

export const codeSamples = [
  {
    file: 'tokens.json (przykład)',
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
    file: 'tokens.css (przykład)',
    code: `:root {
  --color-brand-sea-700: #0F5C73;
  --color-brand-eco-700: #2D6A4F;
  --color-text-primary: #0D1B1E;

  --spacing-md: 16px;
  --radius-md: 8px;
}`,
  },
  {
    file: 'RouteCard.tsx (przykład)',
    code: `<Card title="Orłowo – Sopot">
  <Badge color="success">
    Łatwe
  </Badge>

  <Button
    variant="primary"
    size="medium">
    Pokaż na mapie
  </Button>
</Card>`,
  },
]
