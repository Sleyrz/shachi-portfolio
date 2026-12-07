import type { ReactNode } from 'react'
import komponenty from './assets/komponenty.webp'
import fundamenty from './assets/fundamenty.webp'
import okladka from './assets/okladka-telefony.webp'
import ekranMapa from './assets/ekran-mapa.webp'
import ekranPlaze from './assets/ekran-plaze.webp'
import ekranTrasy from './assets/ekran-trasy.webp'
import {
  AUTHOR,
  codeSamples,
  EMAIL,
  FIGMA_URL,
  LINKEDIN_URL,
  pipeline,
  PROTOTYPE_EMBED_URL,
  stats,
  summary,
} from './content'

const screens = [
  { src: ekranMapa, title: 'Mapa', text: 'Menu mapy, markery miejsc' },
  { src: ekranTrasy, title: 'Trasy rowerowe', text: 'Drawer, Card, Badge, ulubione' },
  { src: ekranPlaze, title: 'Plaże', text: 'Rozwijana Card + Button' },
]

type SectionProps = {
  id: string
  eyebrow: string
  title: string
  lead: string
  tone?: 'white' | 'sea' | 'dark'
  children: ReactNode
}

function Section({ id, eyebrow, title, lead, tone = 'white', children }: SectionProps) {
  return (
    <section className={`section section--${tone}`} aria-labelledby={id}>
      <div className="wrap">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id}>{title}</h2>
        <p className="lead">{lead}</p>
        {children}
      </div>
    </section>
  )
}

function Board({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="board">
      <a href={src} target="_blank" rel="noreferrer">
        <img src={src} alt={alt} width={1360} height={680} loading="lazy" />
      </a>
      <figcaption>Kliknij planszę, aby ją powiększyć.</figcaption>
    </figure>
  )
}

export default function App() {
  return (
    <>
      <header className="hero">
        <div className="wrap hero__grid">
          <div className="hero__text">
            <p className="eyebrow">Case study | Shachi UI</p>
            <h1>
              Od tokenu
              <br />
              do ekranu
            </h1>
            <svg className="tide" viewBox="0 0 320 24" aria-hidden="true">
              <path d="M0 8q10-9 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0" />
              <path d="M0 17q10-9 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0" />
            </svg>
            <p className="hero__lead">
              Design system o nadmorskim charakterze, zastosowany w aplikacji „Nad morze bez
              auta”.
            </p>
            <dl className="meta">
              <div>
                <dt>Autorka</dt>
                <dd>{AUTHOR}</dd>
              </div>
              <div>
                <dt>Zakres</dt>
                <dd>UI/UX, design system</dd>
              </div>
              <div>
                <dt>Narzędzia</dt>
                <dd>Figma, React, TypeScript</dd>
              </div>
            </dl>
          </div>
          <img
            className="hero__image"
            src={okladka}
            alt="Dwa ekrany aplikacji: mapa Trójmiasta i lista tras rowerowych"
            width={663}
            height={812}
          />
        </div>
      </header>

      <main>
        <ul className="stats">
          {stats.map((s) => (
            <li key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>

        <div className="wrap summary">
          {summary.map((item) => (
            <article key={item.title}>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <Section
          id="fundamenty"
          eyebrow="01 | Fundamenty"
          title="Jedna decyzja, jeden token"
          lead="85 zmiennych w nazewnictwie kategoria/grupa/skala: kolor, odstępy, promienie, typografia, breakpointy."
        >
          <Board
            src={fundamenty}
            alt="Palety sea, eco, neutral i feedback, przykłady kontrastu WCAG, skala odstępów, promienie i typografia"
          />
        </Section>

        <Section
          id="komponenty"
          eyebrow="02 | Komponenty"
          title="Zaprojektowane także na trudne przypadki"
          lead="50 komponentów i 1055 wariantów: hover, focus, błąd, ostrzeżenie, sukces, tylko do odczytu, disabled."
        >
          <Board
            src={komponenty}
            alt="Stany pola tekstowego, warianty przycisku, kontrolki wyboru i komunikaty zwrotne"
          />
        </Section>

        <Section
          id="produkt"
          eyebrow="03 | W produkcie"
          title="Nad morze bez auta"
          lead="Plaże, parki, place zabaw i trasy rowerowe Trójmiasta na jednej mapie."
          tone="sea"
        >
          <div className="screens">
            {screens.map((s) => (
              <figure key={s.title}>
                <img src={s.src} alt={`Ekran aplikacji: ${s.title}`} width={379} height={691} loading="lazy" />
                <figcaption>
                  <strong>{s.title}</strong>
                  <span>{s.text}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          {PROTOTYPE_EMBED_URL && (
            <iframe
              className="prototype"
              src={PROTOTYPE_EMBED_URL}
              title="Klikalny prototyp aplikacji"
              allowFullScreen
              loading="lazy"
            />
          )}
        </Section>

        <Section
          id="kod"
          eyebrow="04 | Design → code"
          title="Tokeny jako wspólne źródło prawdy"
          lead="Zaprojektowany pipeline, który przenosi decyzje z Figmy do komponentów w React."
          tone="dark"
        >
          <ol className="pipeline">
            {pipeline.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <div className="code">
            {codeSamples.map((sample) => (
              <figure key={sample.file}>
                <figcaption>{sample.file}</figcaption>
                <pre tabIndex={0}>
                  <code>{sample.code}</code>
                </pre>
              </figure>
            ))}
          </div>
        </Section>
      </main>

      <footer className="wrap footer">
        <p>
          <strong>{AUTHOR}</strong>
          <span>UI/UX Design, React, TypeScript</span>
        </p>
        <nav aria-label="Linki">
          {FIGMA_URL && (
            <a className="button" href={FIGMA_URL} target="_blank" rel="noreferrer">
              Zobacz plik w Figmie
            </a>
          )}
          {EMAIL && <a href={`mailto:${EMAIL}`}>{EMAIL}</a>}
          {LINKEDIN_URL && (
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          )}
        </nav>
      </footer>
    </>
  )
}
