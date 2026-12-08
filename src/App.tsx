import { useEffect, useState, type ReactNode } from 'react'
import komponenty from './assets/komponenty.webp'
import fundamenty from './assets/fundamenty.webp'
import okladka from './assets/okladka-telefony.webp'
import ekranMapa from './assets/ekran-mapa.webp'
import ekranPlaze from './assets/ekran-plaze.webp'
import ekranTrasy from './assets/ekran-trasy.webp'
import {
  AUTHOR,
  codeSamples,
  content,
  EMAIL,
  FIGMA_URL,
  LANGS,
  LINKEDIN_URL,
  PROTOTYPE_EMBED_URL,
  type Lang,
} from './content'

const screenImages = [ekranMapa, ekranTrasy, ekranPlaze]

const isLang = (value: string | null): value is Lang => LANGS.includes(value as Lang)

function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (isLang(fromUrl)) return fromUrl
  const stored = localStorage.getItem('lang')
  if (isLang(stored)) return stored
  return navigator.language.toLowerCase().startsWith('pl') ? 'pl' : 'en'
}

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

function Board({ src, alt, hint }: { src: string; alt: string; hint: string }) {
  return (
    <figure className="board">
      <a href={src} target="_blank" rel="noreferrer">
        <img src={src} alt={alt} width={1360} height={680} loading="lazy" />
      </a>
      <figcaption>{hint}</figcaption>
    </figure>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang)
  const t = content[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
    localStorage.setItem('lang', lang)
    const url = new URL(window.location.href)
    url.searchParams.delete('lang')
    window.history.replaceState(null, '', url)
  }, [lang, t])

  return (
    <>
      <header className="hero">
        <div className="wrap topbar">
          <nav className="toplinks" aria-label={t.topLinks.label}>
            <a href={FIGMA_URL} target="_blank" rel="noreferrer">
              Figma
            </a>
            <a aria-disabled="true" title={t.topLinks.soon}>
              GitHub Shachi UI
            </a>
            <a aria-disabled="true" title={t.topLinks.soon}>
              {t.topLinks.appRepo}
            </a>
          </nav>
          <div className="lang" role="group" aria-label={t.langSwitch}>
            {LANGS.map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        <div className="wrap hero__grid">
          <div className="hero__text">
            <p className="eyebrow">{t.hero.eyebrow}</p>
            <h1>
              {t.hero.title[0]}
              <br />
              {t.hero.title[1]}
            </h1>
            <svg className="tide" viewBox="0 0 320 24" aria-hidden="true">
              <path d="M0 8q10-9 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0" />
              <path d="M0 17q10-9 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0" />
            </svg>
            <p className="hero__lead">{t.hero.lead}</p>
            <dl className="meta">
              <div>
                <dt>{t.hero.author}</dt>
                <dd>{AUTHOR}</dd>
              </div>
              <div>
                <dt>{t.hero.scope}</dt>
                <dd>{t.hero.scopeValue}</dd>
              </div>
              <div>
                <dt>{t.hero.tools}</dt>
                <dd>Figma, React, TypeScript</dd>
              </div>
            </dl>
          </div>
          <img
            className="hero__image"
            src={okladka}
            alt={t.hero.imageAlt}
            width={663}
            height={812}
          />
        </div>
      </header>

      <main>
        <ul className="stats">
          {t.stats.map((s) => (
            <li key={s.value}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>

        <div className="wrap summary">
          {t.summary.map((item) => (
            <article key={item.title}>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <Section
          id="fundamenty"
          eyebrow={t.foundations.eyebrow}
          title={t.foundations.title}
          lead={t.foundations.lead}
        >
          <Board src={fundamenty} alt={t.foundations.alt} hint={t.boardHint} />
        </Section>

        <Section
          id="komponenty"
          eyebrow={t.components.eyebrow}
          title={t.components.title}
          lead={t.components.lead}
        >
          <Board src={komponenty} alt={t.components.alt} hint={t.boardHint} />
        </Section>

        <Section
          id="produkt"
          eyebrow={t.product.eyebrow}
          title={t.product.title}
          lead={t.product.lead}
          tone="sea"
        >
          <div className="screens">
            {t.product.screens.map((s, i) => (
              <figure key={screenImages[i]}>
                <img src={screenImages[i]} alt={`${t.product.screenAlt}: ${s.title}`} width={379} height={691} loading="lazy" />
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
              title={t.product.prototypeTitle}
              allowFullScreen
              loading="lazy"
            />
          )}
        </Section>

        <Section
          id="kod"
          eyebrow={t.code.eyebrow}
          title={t.code.title}
          lead={t.code.lead}
          tone="dark"
        >
          <ol className="pipeline">
            {t.code.pipeline.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
          <div className="code">
            {codeSamples(t).map((sample) => (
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
          <span>{t.footer.role}</span>
        </p>
        <nav aria-label={t.footer.links}>
          {FIGMA_URL && (
            <a className="button" href={FIGMA_URL} target="_blank" rel="noreferrer">
              {t.footer.figma}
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
