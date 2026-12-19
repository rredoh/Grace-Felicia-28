import { useEffect } from 'react'
import { Link } from 'react-router'
import { memories, person, scrapbook, timeline } from '../data/siteData'
import '../Scrapbook.css'

/* --------------------------------------------------------------------------
 * Fixed artwork + copy. Personal content lives in src/data/siteData.js.
 * ------------------------------------------------------------------------ */

const TAPE = [
  '/stickers/tape-1.webp',
  '/stickers/tape-2.webp',
  '/stickers/tape-3.webp',
  '/stickers/tape-4.webp',
  '/stickers/tape-5.webp',
  '/stickers/tape-6.webp',
  '/stickers/tape-7.webp',
]

const MEMORY_STICKERS = [
  '/stickers/cinnamoroll.png',
  '/stickers/pompompurin.png',
  '/stickers/dog-sleeping.png',
  '/stickers/dog-lying.png',
  '/stickers/dog-rolling.png',
  '/stickers/dog-sitting.png',
  '/stickers/dog-ball.png',
  '/stickers/dog-hug-girl.png',
]

const TIMELINE_STICKERS = [
  '/stickers/dog-lying.png',
  '/stickers/dog-rolling.png',
  '/stickers/dog-hug-man.png',
  '/stickers/dog-standing.png',
  '/stickers/dog-sleeping.png',
  '/stickers/dog-sitting.png',
  '/stickers/dog-hug-girl.png',
  '/stickers/dog-ball.png',
  '/stickers/dog-lying.png',
]

const MEMORY_ROTATIONS = [-3, 2.4, -1.6, 3, -2.2, 1.8]

const NAV_ITEMS = [
  { id: 'memories', label: 'Memories' },
  { id: 'timeline', label: 'Timeline' },
]

const SECTIONS = {
  memories: {
    kicker: '01 — The archive',
    title: 'Memories worth keeping',
    subtitle: 'Pinned crooked on purpose, because perfect is boring.',
  },
  timeline: {
    kicker: '02 — How we got here',
    title: 'A timeline of little miracles',
    subtitle: 'One line, a thousand tiny moments that led to today.',
  },
}

const HEART_PATH = 'M12 21s-7.2-4.6-9.4-9C.9 8.2 3 4 7 4c2 0 3.4 1.1 5 3 1.6-1.9 3-3 5-3 4 0 6.1 4.2 4.4 8-2.2 4.4-9.4 9-9.4 9z'

const SectionHeading = ({ id, kicker, title, subtitle }) => (
  <header className="scrapbook-heading" data-reveal>
    <p className="scrapbook-kicker">{kicker}</p>
    <h2 id={id}>{title}</h2>
    <p className="scrapbook-subtitle">{subtitle}</p>
  </header>
)

const Scrapbook = () => {

  useEffect(() => {
    const revealNodes = Array.from(document.querySelectorAll('.scrapbook [data-reveal]'))

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' })

    revealNodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <main className="scrapbook">
      <div className="scrapbook-grain" aria-hidden="true"></div>

      <div className="scrapbook-bar">
        <Link className="scrapbook-back" to="/">
          <span aria-hidden="true">←</span> Back home
        </Link>
        <span className="scrapbook-bar__note">For {person.name} · {person.birthday}</span>
      </div>

      <header className="scrapbook-hero">
        <div className="scrapbook-hero__copy">
          <p className="scrapbook-eyebrow">A little archive of us</p>
          <h1 className="scrapbook-title">
            <span>Our</span>
            <em>Scrapbook</em>
            <svg className="scrapbook-title__underline" viewBox="0 0 420 26" preserveAspectRatio="none" aria-hidden="true">
              <path d="M4 17C88 5 176 25 416 10" pathLength="1" />
            </svg>
          </h1>
          <p className="scrapbook-intro">{scrapbook.intro}</p>

          <nav className="scrapbook-nav" aria-label="Scrapbook sections">
            {NAV_ITEMS.map((item) => (
              <a key={item.id} className="scrapbook-nav__link" href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="scrapbook-hero__collage" aria-hidden="true">
          <svg className="hero-heart" viewBox="0 0 320 280">
            <path
              d="M160 252C96 204 24 146 24 86 24 46 55 18 92 18c28 0 51 15 68 42 17-27 40-42 68-42 37 0 68 28 68 68 0 60-72 118-136 166z"
              pathLength="1"
            />
          </svg>
          <div className="hero-photo">
            <img src={person.photo} alt="" />
          </div>
          <img className="hero-tape" src={TAPE[0]} alt="" />
          <img className="hero-sticker hero-sticker--dog-sleep" src="/stickers/dog-sleeping.png" alt="" />
          <img className="hero-sticker hero-sticker--dog" src="/stickers/dog-ball.png" alt="" />
          <img className="hero-sticker hero-sticker--dog-stand" src="/stickers/dog-standing.png" alt="" />
          <span className="hero-scribble">for you, always</span>
        </div>
      </header>

      <section className="scrapbook-section" aria-labelledby="memories-title">
        <span id="memories" className="scrapbook-anchor" aria-hidden="true"></span>
        <SectionHeading id="memories-title" {...SECTIONS.memories} />

        <div className="memory-grid">
          {memories.map((memory, index) => (
            <div
              className="memory-cell"
              key={`${memory.title}-${index}`}
              data-reveal
              style={{ '--delay': `${index * 70}ms` }}
            >
              <figure
                className="memory-card"
                style={{ '--rotate': `${MEMORY_ROTATIONS[index % MEMORY_ROTATIONS.length]}deg` }}
              >
                <img className="memory-tape" src={TAPE[index % TAPE.length]} alt="" aria-hidden="true" />
                <img
                  className="memory-sticker"
                  src={MEMORY_STICKERS[index % MEMORY_STICKERS.length]}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                />
                <div className="memory-photo">
                  <img
                    src={memory.image}
                    alt={memory.imageAlt}
                    style={{ objectFit: memory.imageFit, objectPosition: memory.imagePosition ?? 'center' }}
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <span className="memory-date">{memory.date}</span>
                  <h3>{memory.title}</h3>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </section>

      <section className="scrapbook-section scrapbook-section--timeline" aria-labelledby="timeline-title">
        <span id="timeline" className="scrapbook-anchor" aria-hidden="true"></span>
        <SectionHeading id="timeline-title" {...SECTIONS.timeline} />

        <div className="timeline" data-reveal>
          <svg className="timeline-spine" viewBox="0 0 40 1000" preserveAspectRatio="none" aria-hidden="true">
            <path className="timeline-spine__path" d="M20 0C8 170 32 330 20 500s12 330 0 500" pathLength="1" />
          </svg>

          <ol className="timeline-list">
            {timeline.map((item, index) => (
              <li
                className={`timeline-item${item.highlight ? ' is-highlight' : ''}`}
                key={`${item.title}-${index}`}
                style={{ '--delay': `${index * 90}ms` }}
                data-reveal
              >
                <span className="timeline-node" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d={HEART_PATH} />
                  </svg>
                </span>
                <div className="timeline-card">
                  {item.image && (
                    <figure className="timeline-photo">
                      <img src={item.image} alt={item.imageAlt || item.title} loading="lazy" decoding="async" />
                    </figure>
                  )}
                  <span className="timeline-date">{item.date}</span>
                  <h3>{item.title}</h3>
                </div>
                <img
                  className="timeline-sticker"
                  src={TIMELINE_STICKERS[index % TIMELINE_STICKERS.length]}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <footer className="scrapbook-footer">
        <p>{scrapbook.footer}</p>
        <Link to="/" className="scrapbook-footer__link">Back home <span aria-hidden="true">→</span></Link>
      </footer>
    </main>
  )
}

export default Scrapbook
