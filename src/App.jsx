import { useRef, useState } from 'react'
import {
  CalendarDays, CodeXml, Github, Instagram, Layers3, MapPin, Menu, Minus, Plus, Ticket, X,
} from 'lucide-react'
import { coaches, faqs, tracks } from './content.js'
import Registration from './Registration.jsx'

const images = `${import.meta.env.BASE_URL}images/`
const sections = [
  ['tracks', 'Tracks'],
  ['coaches', 'Coaches'],
  ['faq', 'FAQ'],
]

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="TechCamp 2026 home">
      <span className="brand-icon"><CodeXml size={21} strokeWidth={2.2} aria-hidden="true" /></span>
      TechCamp<span className="brand-year">’26</span>
    </a>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef(null)

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <span className="header-location"><MapPin size={15} aria-hidden="true" /> Brussels, Belgium</span>
        <button
          ref={menuButton}
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav
          id="mobile-nav"
          className="mobile-nav"
          aria-label="Mobile navigation"
          hidden={!menuOpen}
          onKeyDown={event => {
            if (event.key === 'Escape') {
              setMenuOpen(false)
              menuButton.current?.focus()
            }
          }}
        >
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Hero({ onRegister }) {
  return (
    <section className="hero" aria-labelledby="event-title">
      <div className="shell">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span aria-hidden="true" /> TechCamp 2026 · Coding bootcamp</p>
            <h1 id="event-title">Build what’s<br /><em>next.</em></h1>
            <p className="hero-date"><CalendarDays size={18} aria-hidden="true" /> March 14–16, 2026 · Brussels</p>
            <p className="hero-intro">Three days of hands-on workshops, expert coaching, and a project to take home.</p>
            <button className="action" type="button" onClick={() => onRegister()}>Register now</button>
          </div>
          <figure className="hero-visual">
            <img
              src={`${images}hero.webp`}
              alt="A group of learners working together on laptops at a coding workshop"
              width="1280"
              height="960"
              fetchPriority="high"
            />
            <div className="hero-corner" aria-hidden="true"><CodeXml strokeWidth={1.5} /></div>
          </figure>
        </div>
        <dl className="event-details">
          <div>
            <MapPin aria-hidden="true" />
            <div><dt>Venue</dt><dd>Tour &amp; Taxis, Brussels</dd></div>
          </div>
          <div>
            <Layers3 aria-hidden="true" />
            <div><dt>Format</dt><dd>3 hands-on tracks</dd></div>
          </div>
          <div>
            <Ticket aria-hidden="true" />
            <div><dt>Admission</dt><dd>Free to attend</dd></div>
          </div>
        </dl>
      </div>
    </section>
  )
}

function Tracks({ onRegister }) {
  return (
    <section id="tracks" className="section shell" aria-labelledby="tracks-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">The workshops</p>
          <h2 id="tracks-title">Pick your track.</h2>
        </div>
        <p>Spend three days building one project with a coach and a small group.</p>
      </div>
      <div className="track-grid">
        {tracks.map(({ id, title, description, icon: Icon, topics }) => (
          <article key={id} className={`track-card track-${id}`}>
            <div className="track-icon"><Icon size={26} strokeWidth={1.65} aria-hidden="true" /></div>
            <h3>{title}</h3>
            <p>{description}</p>
            <ul aria-label="Topics">
              {topics.map(topic => <li key={topic}>{topic}</li>)}
            </ul>
            <button
              className="track-action"
              type="button"
              aria-label={`Choose ${title}`}
              onClick={() => onRegister(id)}
            >
              Choose track
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}

function Coaches() {
  return (
    <section id="coaches" className="section coach-section" aria-labelledby="coaches-title">
      <div className="shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Your mentors</p>
            <h2 id="coaches-title">Meet the coaches.</h2>
          </div>
          <p>Get hands-on guidance from people who build and teach for a living.</p>
        </div>
        <div className="coach-grid">
          {coaches.map(({ name, role, bio, image }) => (
            <article className="coach-card" key={name}>
              <img src={`${images}${image}`} alt="" width="560" height="560" loading="lazy" />
              <div className="coach-copy">
                <h3>{name}</h3>
                <p className="coach-role">{role}</p>
                <p className="coach-bio">{bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="section shell faq-section" aria-labelledby="faq-title">
      <div>
        <p className="eyebrow">Before you go</p>
        <h2 id="faq-title">FAQ.</h2>
        <p className="faq-intro">Still have a question? <a href="mailto:hello@techcamp.example">Email us</a>.</p>
      </div>
      <div className="faq-list">
        {faqs.map(({ question, answer }, index) => {
          const open = index === openIndex
          return (
            <div className="faq-item" key={question}>
              <h3>
                <button
                  id={`faq-question-${index}`}
                  type="button"
                  aria-expanded={open}
                  aria-controls={`faq-answer-${index}`}
                  onClick={() => setOpenIndex(open ? -1 : index)}
                >
                  {question}
                  <span>{open ? <Minus aria-hidden="true" /> : <Plus aria-hidden="true" />}</span>
                </button>
              </h3>
              <div id={`faq-answer-${index}`} hidden={!open}>
                <p>{answer}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <div>
            <Brand />
            <p>A three-day coding bootcamp in Brussels.</p>
          </div>
          <div className="footer-links">
            <a href="mailto:hello@techcamp.example">hello@techcamp.example</a>
            <div className="socials" aria-label="Social links">
              <a href="https://github.com/ahmed200-em/techcamp-2026" aria-label="TechCamp project on GitHub"><Github aria-hidden="true" /></a>
              <a href="https://www.instagram.com/explore/tags/techcamp/" aria-label="TechCamp hashtag on Instagram"><Instagram aria-hidden="true" /></a>
            </div>
          </div>
        </div>
        <p className="footer-note">TechCamp 2026 is a fictional event for the UI/UX master class.</p>
      </div>
    </footer>
  )
}

export default function App() {
  const [registration, setRegistration] = useState(null)

  function openRegistration(track) {
    setRegistration({ track })
  }

  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero onRegister={openRegistration} />
        <Tracks onRegister={openRegistration} />
        <Coaches />
        <FAQ />
      </main>
      <Footer />
      {registration && (
        <Registration track={registration.track} tracks={tracks} onClose={() => setRegistration(null)} />
      )}
    </div>
  )
}
