import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

const FEATURES = [
  { icon: '🔮', title: 'Future Self Chat', desc: 'Converse with the AI version of who you will become.' },
  { icon: '⚡', title: 'Decision Simulator', desc: 'See the ripple effects of every choice before you make it.' },
  { icon: '🧠', title: 'Behavioral Memory', desc: 'Your AI remembers your patterns, habits, and growth over time.' },
  { icon: '📡', title: 'Reality Gap Detection', desc: 'Bridge the gap between who you are and who you want to be.' },
  { icon: '⏳', title: 'Time Travel Mode', desc: 'Interact with your self days, weeks, or years into the future.' },
  { icon: '🎙️', title: 'Voice Interaction', desc: 'Speak naturally and receive intelligent spoken responses.' },
]

const STATS = [
  { value: '10x', label: 'Better Decisions' },
  { value: '∞', label: 'Memory Depth' },
  { value: 'AI', label: 'Future Self' },
  { value: '24/7', label: 'Always Listening' },
]

function TypewriterText({ texts }) {
  const [displayText, setDisplayText] = useState('')
  const [textIndex, setTextIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = texts[textIndex]
    const speed = deleting ? 40 : 80

    const timer = setTimeout(() => {
      if (!deleting) {
        if (charIndex < current.length) {
          setDisplayText(current.slice(0, charIndex + 1))
          setCharIndex(c => c + 1)
        } else {
          setTimeout(() => setDeleting(true), 1800)
        }
      } else {
        if (charIndex > 0) {
          setDisplayText(current.slice(0, charIndex - 1))
          setCharIndex(c => c - 1)
        } else {
          setDeleting(false)
          setTextIndex(i => (i + 1) % texts.length)
        }
      }
    }, speed)

    return () => clearTimeout(timer)
  }, [charIndex, deleting, textIndex, texts])

  return (
    <span className="typewriter">
      {displayText}
      <span className="cursor">|</span>
    </span>
  )
}

function ParticleOrb() {
  return (
    <div className="orb-container" aria-hidden="true">
      <div className="orb orb-main" />
      <div className="orb orb-ring1" />
      <div className="orb orb-ring2" />
      <div className="orb orb-ring3" />
      {[...Array(12)].map((_, i) => (
        <div key={i} className="particle" style={{ '--angle': `${i * 30}deg`, '--delay': `${i * 0.3}s`, '--radius': `${90 + (i % 3) * 20}px` }} />
      ))}
    </div>
  )
}

function StatusBadge() {
  const [status, setStatus] = useState('connecting')
  useEffect(() => {
    const timer = setTimeout(() => setStatus('online'), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className={`status-badge ${status}`}>
      <span className="status-dot" />
      {status === 'connecting' ? 'Connecting to LifeOS...' : 'LifeOS System Online'}
    </div>
  )
}

export default function LandingPage() {
  const [hovered, setHovered] = useState(null)

  return (
    <div className="lifeos-root">
      {/* Ambient background */}
      <div className="bg-ambient" aria-hidden="true">
        <div className="bg-blob blob1" />
        <div className="bg-blob blob2" />
        <div className="bg-blob blob3" />
        <div className="grid-overlay" />
      </div>

      <nav className="navbar">
        <div className="nav-logo">
          <span className="logo-icon">◈</span>
          <span className="logo-text">LifeOS</span>
          <span className="logo-version">v1.0</span>
        </div>
        <div className="nav-links">
          <a href="#features" className="nav-link">Features</a>
          <a href="#about" className="nav-link">About</a>
          <Link to="/onboarding" style={{ textDecoration: 'none' }}>
            <button className="nav-cta">Get Started</button>
          </Link>
        </div>
      </nav>

      <main>
        <section className="hero-section" id="hero">
          <StatusBadge />

          <div className="hero-content">
            <div className="hero-text">
              <div className="hero-eyebrow">
                <span className="eyebrow-tag">AI · IDENTITY · FUTURE</span>
              </div>
              <h1 className="hero-title">
                Talk to Your<br />
                <TypewriterText texts={['Future Self.', 'Best Version.', 'Unstoppable You.', 'AI Companion.']} />
              </h1>
              <p className="hero-subtitle">
                LifeOS is a human-centered AI platform that simulates your future self — 
                learning from your habits, decisions, and goals to guide you toward 
                the life you're meant to live.
              </p>

              <div className="hero-actions">
                <Link to="/onboarding" style={{ textDecoration: 'none' }}>
                  <button id="btn-get-started" className="btn-primary">
                    <span>Begin Your Journey</span>
                    <span className="btn-arrow">→</span>
                  </button>
                </Link>
              </div>
            </div>

            <div className="hero-visual">
              <ParticleOrb />
            </div>
          </div>

          <div className="stats-row">
            {STATS.map((s, i) => (
              <div key={i} className="stat-card">
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-header">
            <span className="section-tag">CAPABILITIES</span>
            <h2 className="section-title">Everything Your Future Self Knows</h2>
            <p className="section-subtitle">
              Six powerful systems working together to transform how you make decisions, 
              build habits, and understand yourself.
            </p>
          </div>
          <div className="features-grid">
            {FEATURES.map((f, i) => (
              <div key={i} className={`feature-card ${hovered === i ? 'hovered' : ''}`} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)} >
                <div className="feature-icon">{f.icon}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
                <div className="feature-glow" />
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer" style={{ marginTop: '4rem', paddingBottom: '2rem', textAlign: 'center', opacity: 0.6 }}>
        <p><span className="logo-icon">◈</span> LifeOS – Future Self AI System</p>
      </footer>
    </div>
  )
}
