import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  BookOpen, Video, Share2, ChevronRight, Play,
  Zap, Clock, TrendingUp, Star, ArrowRight,
  CheckCircle, Menu, X, Sparkles, BarChart3, ChevronDown
} from 'lucide-react'
import './index.css'

gsap.registerPlugin(ScrollTrigger)

/* ═══════════════════════════════════════════════════════════
   NAVBAR
═══════════════════════════════════════════════════════════ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      id="navbar"
      ref={navRef}
      style={{
        position: 'fixed',
        top: '1.25rem',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1000,
        width: 'calc(100% - 3rem)',
        maxWidth: '1100px',
        borderRadius: '999px',
        padding: '0.75rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'all 0.4s cubic-bezier(0.25,0.46,0.45,0.94)',
        background: scrolled ? 'rgba(245,244,250,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        border: scrolled ? '1px solid rgba(123,63,228,0.12)' : '1px solid transparent',
        boxShadow: scrolled ? '0 8px 32px rgba(123,63,228,0.1)' : 'none',
      }}
    >
      {/* Logo */}
      <a href="#" id="nav-logo" style={{
        fontFamily: "'Sora', sans-serif",
        fontWeight: 800,
        fontSize: '1.375rem',
        background: 'linear-gradient(135deg,#7B3FE4,#F5591F)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        textDecoration: 'none',
        letterSpacing: '-0.02em',
      }}>
        SONDER
      </a>

      {/* Desktop Links */}
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}
           className="desktop-nav">
        {['Features','How It Works','Pricing','Academy'].map(link => (
          <a key={link} href={`#${link.toLowerCase().replace(/\s/g,'-')}`}
            style={{
              fontFamily: "'Sora', sans-serif",
              fontSize: '0.875rem',
              fontWeight: 500,
              color: scrolled ? '#1A1A2E' : '#fff',
              textDecoration: 'none',
              transition: 'color 0.3s ease, transform 0.3s ease',
              display: 'inline-block',
            }}
            onMouseEnter={e => e.target.style.transform = 'translateY(-1px)'}
            onMouseLeave={e => e.target.style.transform = 'translateY(0)'}
          >{link}</a>
        ))}
        <a href="#signup" id="nav-cta" className="btn btn-primary" style={{ padding:'0.625rem 1.5rem', fontSize:'0.875rem' }}>
          Sign Up <ChevronRight size={14} />
        </a>
      </div>

      {/* Mobile menu toggle */}
      <button
        id="mobile-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{ background:'none', border:'none', cursor:'pointer', color: scrolled ? '#1A1A2E' : '#fff', display:'none' }}
        className="mobile-menu-btn"
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{
          position: 'absolute',
          top: 'calc(100% + 0.75rem)',
          left: 0, right: 0,
          background: 'rgba(245,244,250,0.97)',
          backdropFilter: 'blur(20px)',
          borderRadius: '1.5rem',
          padding: '1.5rem',
          border: '1px solid rgba(123,63,228,0.12)',
          boxShadow: '0 16px 48px rgba(123,63,228,0.15)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}>
          {['Features','How It Works','Pricing','Academy'].map(link => (
            <a key={link} href={`#${link.toLowerCase().replace(/\s/g,'-')}`}
              onClick={() => setMenuOpen(false)}
              style={{ color:'#1A1A2E', textDecoration:'none', fontWeight:500, fontSize:'1rem' }}
            >{link}</a>
          ))}
          <a href="#signup" className="btn btn-primary" style={{ textAlign:'center', justifyContent:'center' }}>
            Sign Up
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  )
}

/* ═══════════════════════════════════════════════════════════
   HERO
═══════════════════════════════════════════════════════════ */
function Hero() {
  const heroRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro animation
      gsap.fromTo(
        '.hero-animate',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.08,
          delay: 0.2,
        }
      )

      // Scroll-triggered fade-out when scrolling down
      gsap.to(textRef.current, {
        opacity: 0,
        y: -30,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom 40%',
          scrub: true,
        }
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={heroRef}
      style={{
        minHeight: '100dvh',
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-end',
        overflow: 'hidden',
      }}
    >
      {/* Background image */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url('https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=1800&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center 30%',
      }} />
      {/* Gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, #0F0B1E 0%, rgba(15,11,30,0.85) 40%, rgba(123,63,228,0.4) 80%, transparent 100%)',
      }} />
      {/* Purple haze */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 80% 60% at 30% 60%, rgba(123,63,228,0.3) 0%, transparent 70%)',
      }} />

      {/* Content — bottom left */}
      <div ref={textRef} style={{
        position: 'relative',
        zIndex: 2,
        padding: 'clamp(2rem,6vw,5rem)',
        maxWidth: '820px',
        paddingBottom: 'clamp(4rem,10vh,7rem)',
      }}>
        <h1 className="hero-animate" style={{
          fontFamily: "'Sora', sans-serif",
          fontWeight: 800,
          fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
          lineHeight: 1.08,
          letterSpacing: '-0.03em',
          color: '#fff',
          marginBottom: '0.25rem',
        }}>
          Your book deserves to
        </h1>
        <h1 className="hero-animate font-serif" style={{
          fontFamily: "'Instrument Serif', serif",
          fontStyle: 'italic',
          fontSize: 'clamp(3rem, 9vw, 7.5rem)',
          lineHeight: 1.0,
          letterSpacing: '-0.02em',
          background: 'linear-gradient(135deg,#C084FC 0%,#F97316 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '1.5rem',
        }}>
          go viral.
        </h1>

        <p className="hero-animate" style={{
          fontSize: 'clamp(1rem,2vw,1.25rem)',
          color: 'rgba(255,255,255,0.72)',
          maxWidth: '520px',
          lineHeight: 1.7,
          marginBottom: '2.5rem',
          fontWeight: 300,
        }}>
          Upload your manuscript. Our AI reads it, finds the most powerful moments,
          and generates scroll-stopping short-form videos — ready to publish in minutes.
        </p>

        <div className="hero-animate" style={{ display:'flex', gap:'1rem', flexWrap:'wrap', alignItems:'center' }}>
          <a href="#signup" id="hero-cta" className="btn btn-primary" style={{ fontSize:'1rem', padding:'1rem 2.25rem' }}>
            Sign Up <ArrowRight size={18} />
          </a>
          <a href="#how-it-works" id="hero-watch" className="btn btn-ghost" style={{ fontSize:'1rem', padding:'1rem 2rem' }}>
            <Play size={16} fill="currentColor" /> See How It Works
          </a>
        </div>


      </div>

      {/* Scroll indicator */}
      <div style={{
        position:'absolute', bottom:'2rem', right:'2.5rem',
        display:'flex', flexDirection:'column', alignItems:'center', gap:'0.5rem',
        zIndex:2,
      }}>
        <span style={{ fontFamily:"'Fira Code',monospace", fontSize:'0.6875rem', color:'rgba(255,255,255,0.4)', letterSpacing:'0.1em', writingMode:'vertical-rl' }}>scroll</span>
        <div style={{ width:'1px', height:'60px', background:'linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)' }} />
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   FEATURES — 3 Interactive Cards
═══════════════════════════════════════════════════════════ */

/* Card 1 — Diagnostic Shuffler (Book → Video Pipeline) */
function ShufflerCard() {
  const [stack, setStack] = useState([
    { label: 'Character Reveal', emoji: '🎭', color: '#7B3FE4' },
    { label: 'Plot Twist Hook', emoji: '⚡', color: '#C044A0' },
    { label: 'Emotional Peak', emoji: '💎', color: '#F5591F' },
  ])

  useEffect(() => {
    const id = setInterval(() => {
      setStack(prev => {
        const next = [...prev]
        next.unshift(next.pop())
        return next
      })
    }, 2800)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="feature-card">
      <div className="label"><BookOpen size={11}/> AI Scene Detection</div>
      <div className="feature-card-title">Upload Your Book</div>
      <div className="feature-card-desc">AI reads every page and surfaces your most viral moments automatically.</div>
      <div style={{ flex:1, position:'relative', marginTop:'0.5rem' }}>
        {stack.map((item, i) => (
          <div key={item.label} style={{
            position: 'absolute',
            left: `${i * 12}px`,
            top: `${i * 14}px`,
            width: `calc(100% - ${i * 24}px)`,
            background: i === 0 ? item.color : '#F5F4FA',
            color: i === 0 ? '#fff' : '#1A1A2E',
            borderRadius: '1rem',
            padding: '1rem 1.25rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            fontWeight: 600,
            fontSize: '0.9375rem',
            boxShadow: i === 0 ? `0 8px 24px ${item.color}44` : '0 2px 8px rgba(0,0,0,0.06)',
            border: i === 0 ? 'none' : '1px solid rgba(123,63,228,0.08)',
            zIndex: 3 - i,
            transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}>
            <span style={{ fontSize:'1.25rem' }}>{item.emoji}</span>
            <span>{item.label}</span>
            {i === 0 && <span style={{ marginLeft:'auto', fontFamily:"'Fira Code',monospace", fontSize:'0.75rem', opacity:0.8 }}>SELECTED</span>}
          </div>
        ))}
      </div>
    </div>
  )
}

/* Card 2 — Typewriter (Script generation) */
const TYPEWRITER_MESSAGES = [
  "Analyzing chapter 3 for emotional hooks...",
  "Detected: high-tension scene at page 142",
  "Generating 60s TikTok script...",
  "Hook rate score: 94 / 100 🔥",
  "Optimizing for Reels algorithm...",
  "Script ready to export →",
]

function TypewriterCard() {
  const [lines, setLines] = useState([])
  const [currentLine, setCurrentLine] = useState('')
  const [msgIndex, setMsgIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const bottomRef = useRef(null)

  useEffect(() => {
    const msg = TYPEWRITER_MESSAGES[msgIndex]
    if (charIndex < msg.length) {
      const t = setTimeout(() => {
        setCurrentLine(msg.slice(0, charIndex + 1))
        setCharIndex(c => c + 1)
      }, 38)
      return () => clearTimeout(t)
    } else {
      const t = setTimeout(() => {
        setLines(prev => [...prev.slice(-5), msg])
        setCurrentLine('')
        setCharIndex(0)
        setMsgIndex(i => (i + 1) % TYPEWRITER_MESSAGES.length)
      }, 900)
      return () => clearTimeout(t)
    }
  }, [charIndex, msgIndex])

  useEffect(() => {
    if (bottomRef.current) {
      const el = bottomRef.current.parentElement
      if (el) el.scrollTop = el.scrollHeight
    }
  }, [lines, currentLine])

  return (
    <div className="feature-card">
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <div className="label"><Zap size={11}/> Script Engine</div>
        <div style={{ display:'flex', alignItems:'center', gap:'0.4rem', fontFamily:"'Fira Code',monospace", fontSize:'0.7rem', color:'#22c55e' }}>
          <span className="pulse-dot" /> LIVE
        </div>
      </div>
      <div className="feature-card-title">AI Script Generator</div>
      <div className="feature-card-desc">Precision-crafted hooks that stop the scroll in the first 3 seconds.</div>
      <div style={{
        flex:1,
        background: '#0F0B1E',
        borderRadius: '1rem',
        padding: '1rem',
        fontFamily: "'Fira Code',monospace",
        fontSize: '0.75rem',
        lineHeight: 1.8,
        overflowY: 'auto',
        color: '#C084FC',
      }}>
        {lines.map((line, i) => (
          <div key={i} style={{ color: i === lines.length - 1 ? '#A3E635' : 'rgba(192,132,252,0.5)' }}>
            <span style={{ color:'rgba(255,255,255,0.2)', marginRight:'0.5rem' }}>{'>'}</span>{line}
          </div>
        ))}
        {currentLine && (
          <div>
            <span style={{ color:'rgba(255,255,255,0.2)', marginRight:'0.5rem' }}>{'>'}</span>
            <span style={{ color:'#F0ABFC' }}>{currentLine}</span>
            <span style={{ animation:'typewriter-blink 0.8s infinite', color:'#7B3FE4', fontWeight:700 }}>|</span>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  )
}

/* Card 3 — Scheduler (Publish across platforms) */
const DAYS = ['S','M','T','W','T','F','S']
const PLATFORMS = ['TikTok','Reels','Shorts']
function SchedulerCard() {
  const [activeDay, setActiveDay] = useState(null)
  const [activePlatform, setActivePlatform] = useState(null)
  const [saved, setSaved] = useState(false)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const [cursorVisible, setCursorVisible] = useState(false)
  const cardRef = useRef(null)
  const stepRef = useRef(0)

  useEffect(() => {
    const sequence = async () => {
      setCursorVisible(true)
      await delay(400)

      // Move to Wednesday (index 3)
      const dayEl = cardRef.current?.querySelector(`[data-day="3"]`)
      if (dayEl) {
        const rect = dayEl.getBoundingClientRect()
        const cardRect = cardRef.current.getBoundingClientRect()
        setCursorPos({ x: rect.left - cardRect.left + rect.width/2, y: rect.top - cardRect.top + rect.height/2 })
        await delay(600)
        setActiveDay(3)
        await delay(400)
      }

      // Move to platform
      const platEl = cardRef.current?.querySelector(`[data-platform="Reels"]`)
      if (platEl) {
        const rect = platEl.getBoundingClientRect()
        const cardRect = cardRef.current.getBoundingClientRect()
        setCursorPos({ x: rect.left - cardRect.left + rect.width/2, y: rect.top - cardRect.top + rect.height/2 })
        await delay(600)
        setActivePlatform('Reels')
        await delay(400)
      }

      setSaved(true)
      await delay(2000)
      setActiveDay(null)
      setActivePlatform(null)
      setSaved(false)
      setCursorVisible(false)
      await delay(800)
    }

    const run = () => sequence().then(() => setTimeout(run, 600))
    const t = setTimeout(run, 1000)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="feature-card" ref={cardRef} style={{ position:'relative', overflow:'hidden' }}>
      {/* Animated cursor */}
      {cursorVisible && (
        <div style={{
          position:'absolute',
          left: cursorPos.x,
          top: cursorPos.y,
          transform: 'translate(-50%,-50%)',
          width:'20px', height:'20px',
          background: 'linear-gradient(135deg,#7B3FE4,#F5591F)',
          borderRadius:'50%',
          zIndex:10,
          pointerEvents:'none',
          boxShadow:'0 0 12px rgba(123,63,228,0.6)',
          transition:'left 0.5s cubic-bezier(0.25,0.46,0.45,0.94), top 0.5s cubic-bezier(0.25,0.46,0.45,0.94)',
        }} />
      )}

      <div className="label"><Share2 size={11}/> Auto Publish</div>
      <div className="feature-card-title">Schedule & Publish</div>
      <div className="feature-card-desc">One click to schedule across TikTok, Instagram Reels & YouTube Shorts.</div>

      {/* Day grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(7,1fr)', gap:'0.375rem' }}>
        {DAYS.map((d, i) => (
          <div key={i} data-day={i} style={{
            aspectRatio:'1',
            display:'flex', alignItems:'center', justifyContent:'center',
            borderRadius:'0.75rem',
            fontFamily:"'Fira Code',monospace",
            fontSize:'0.75rem',
            fontWeight: 500,
            background: activeDay === i ? 'linear-gradient(135deg,#7B3FE4,#F5591F)' : 'rgba(123,63,228,0.06)',
            color: activeDay === i ? '#fff' : '#6B6B8A',
            transform: activeDay === i ? 'scale(0.92)' : 'scale(1)',
            transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
            border: activeDay === i ? 'none' : '1px solid rgba(123,63,228,0.1)',
          }}>{d}</div>
        ))}
      </div>

      {/* Platform selector */}
      <div style={{ display:'flex', gap:'0.5rem', flexWrap:'wrap' }}>
        {PLATFORMS.map(p => (
          <div key={p} data-platform={p} style={{
            padding:'0.375rem 0.875rem',
            borderRadius:'999px',
            fontFamily:"'Fira Code',monospace",
            fontSize:'0.75rem',
            fontWeight:500,
            background: activePlatform === p ? 'linear-gradient(135deg,#7B3FE4,#F5591F)' : 'rgba(123,63,228,0.06)',
            color: activePlatform === p ? '#fff' : '#6B6B8A',
            border: activePlatform === p ? 'none' : '1px solid rgba(123,63,228,0.1)',
            transition: 'all 0.3s ease',
            transform: activePlatform === p ? 'scale(0.95)' : 'scale(1)',
          }}>{p}</div>
        ))}
      </div>

      {saved && (
        <div style={{
          display:'flex', alignItems:'center', gap:'0.5rem',
          padding:'0.75rem 1rem',
          borderRadius:'0.875rem',
          background: 'rgba(34,197,94,0.1)',
          border: '1px solid rgba(34,197,94,0.2)',
          color:'#16a34a',
          fontFamily:"'Fira Code',monospace",
          fontSize:'0.8125rem',
          fontWeight:500,
          animation:'fadeIn 0.3s ease',
        }}>
          <CheckCircle size={14}/> Schedule saved — publishing Wednesday
        </div>
      )}
    </div>
  )
}

function delay(ms) { return new Promise(r => setTimeout(r, ms)) }

function Features() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.feature-animate', {
        y: 50, opacity: 0,
      }, {
        y: 0, opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play reverse play reverse',
        }
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="features" ref={sectionRef} className="section">
      <div className="container">
        <div style={{ textAlign:'center', marginBottom:'4rem' }}>
          <div className="label feature-animate" style={{ marginBottom:'1.25rem' }}>
            <Sparkles size={11}/> What Sonder Does
          </div>
          <h2 className="feature-animate" style={{
            fontFamily:"'Sora',sans-serif", fontWeight:800,
            fontSize:'clamp(2rem,5vw,3.5rem)', letterSpacing:'-0.03em',
            color:'#1A1A2E', lineHeight:1.15, marginBottom:'1rem',
          }}>
            From manuscript to <span style={{ background:'linear-gradient(135deg,#7B3FE4,#F5591F)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>viral clip</span>
          </h2>
          <p className="feature-animate" style={{
            fontSize:'1.125rem', color:'#6B6B8A', maxWidth:'500px', margin:'0 auto', lineHeight:1.7,
          }}>
            Three powerful engines working together to turn your words into attention.
          </p>
        </div>

        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',
          gap:'1.5rem',
        }}>
          <div className="feature-animate"><ShufflerCard /></div>
          <div className="feature-animate"><TypewriterCard /></div>
          <div className="feature-animate"><SchedulerCard /></div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   PHILOSOPHY — Manifesto
═══════════════════════════════════════════════════════════ */
function Philosophy() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.manifesto-word', { y: 30, opacity: 0 }, {
        y: 0, opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.04,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'bottom 20%',
          toggleActions: 'play reverse play reverse',
        }
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const words1 = "Most book marketing focuses on: expensive ads, cold outreach, and hoping someone notices.".split(' ')
  const words2 = "We focus on: your".split(' ')

  return (
    <section ref={sectionRef} className="manifesto-section" style={{
      background: '#0F0B1E',
      padding: '10rem 2rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Texture image */}
      <div style={{
        position:'absolute', inset:0,
        backgroundImage:`url('https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1600&q=60')`,
        backgroundSize:'cover', backgroundPosition:'center',
        opacity:0.05,
      }}/>
      {/* Purple glow */}
      <div style={{
        position:'absolute', inset:0,
        background:'radial-gradient(ellipse 60% 80% at 80% 50%, rgba(123,63,228,0.2) 0%, transparent 70%)',
      }}/>

      <div className="container" style={{ position:'relative', zIndex:1 }}>
        <p style={{
          fontFamily:"'Sora',sans-serif", fontSize:'clamp(1rem,2vw,1.25rem)',
          color:'rgba(255,255,255,0.4)', lineHeight:1.8, maxWidth:'700px', marginBottom:'3rem',
        }}>
          {words1.map((w, i) => (
            <span key={i} className="manifesto-word" style={{ display:'inline-block', marginRight:'0.35em' }}>{w}</span>
          ))}
        </p>

        <h2 style={{
          fontFamily:"'Sora',sans-serif", fontWeight:800,
          fontSize:'clamp(2rem,5vw,4rem)', color:'#fff',
          letterSpacing:'-0.03em', lineHeight:1.15, marginBottom:'0.5rem',
        }}>
          {words2.map((w, i) => (
            <span key={i} className="manifesto-word" style={{ display:'inline-block', marginRight:'0.35em' }}>{w}</span>
          ))}
          <span className="manifesto-word font-serif" style={{
            fontFamily:"'Instrument Serif',serif",
            fontStyle:'italic',
            display:'inline-block',
            fontSize:'clamp(3rem,8vw,6rem)',
            background:'linear-gradient(135deg,#C084FC,#F97316)',
            WebkitBackgroundClip:'text',
            WebkitTextFillColor:'transparent',
            marginRight:'0.35em',
          }}>words.</span>
        </h2>
        <p className="manifesto-word" style={{
          fontFamily:"'Sora',sans-serif", fontSize:'1.25rem', fontWeight:300,
          color:'rgba(255,255,255,0.5)', maxWidth:'560px', lineHeight:1.7, marginTop:'1.5rem',
        }}>
          Your book already has everything it needs to go viral. We just help the world find it.
        </p>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   PROTOCOL — Sticky Stacking Steps
═══════════════════════════════════════════════════════════ */

/* Canvas animation 1: Book Upload & AI Scan */
function BookUploadCanvas() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let frame, t = 0
    const FORMATS = ['PDF', 'EPUB', 'DOCX']
    const LINE_WIDTHS = [56, 46, 34, 52, 38, 48, 28, 50]
    function rr(x, y, w, h, r) {
      ctx.beginPath()
      ctx.moveTo(x + r, y)
      ctx.arcTo(x + w, y, x + w, y + h, r)
      ctx.arcTo(x + w, y + h, x, y + h, r)
      ctx.arcTo(x, y + h, x, y, r)
      ctx.arcTo(x, y, x + w, y, r)
      ctx.closePath()
    }
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      t += 0.014
      const cx = canvas.width / 2
      const bw = 88, bh = 112
      const bx = cx - bw / 2, by = 14
      // Soft glow
      const glowGrd = ctx.createRadialGradient(cx, by + bh / 2, 0, cx, by + bh / 2, 75)
      glowGrd.addColorStop(0, 'rgba(123,63,228,0.13)')
      glowGrd.addColorStop(1, 'transparent')
      ctx.fillStyle = glowGrd
      ctx.fillRect(cx - 80, by - 20, 160, bh + 60)
      // Document body
      ctx.fillStyle = '#FAFAFA'
      rr(bx, by, bw, bh, 8)
      ctx.fill()
      ctx.strokeStyle = 'rgba(123,63,228,0.25)'
      ctx.lineWidth = 1.5
      rr(bx, by, bw, bh, 8)
      ctx.stroke()
      // Left spine accent
      ctx.fillStyle = 'rgba(123,63,228,0.18)'
      rr(bx, by, 10, bh, 4)
      ctx.fill()
      // Cycling format badge
      const fi = Math.floor(t * 0.55) % 3
      ctx.fillStyle = 'rgba(123,63,228,0.12)'
      rr(bx + bw - 34, by + 8, 28, 14, 4)
      ctx.fill()
      ctx.fillStyle = '#7B3FE4'
      ctx.font = "bold 7px 'Fira Code', monospace"
      ctx.textAlign = 'center'
      ctx.fillText(FORMATS[fi], bx + bw - 20, by + 18)
      // Scan progress (loops)
      const cycle = (t % (Math.PI * 2.4)) / (Math.PI * 2.4)
      const scanFrac = Math.min(cycle * 1.5, 1)
      // Text lines with scan highlight
      LINE_WIDTHS.forEach((lw, i) => {
        const ly = by + 30 + i * 10
        const lineActive = Math.max(0, Math.min((scanFrac - i * 0.1) * 9, 1))
        ctx.fillStyle = 'rgba(123,63,228,0.07)'
        rr(bx + 14, ly, lw, 5, 2)
        ctx.fill()
        if (lineActive > 0) {
          ctx.fillStyle = `rgba(123,63,228,${0.14 + lineActive * 0.42})`
          rr(bx + 14, ly, lw * lineActive, 5, 2)
          ctx.fill()
        }
      })
      // Laser scan line
      if (scanFrac < 1) {
        const scanY = by + 26 + scanFrac * (bh - 34)
        const laserGrd = ctx.createLinearGradient(bx, 0, bx + bw, 0)
        laserGrd.addColorStop(0, 'transparent')
        laserGrd.addColorStop(0.15, 'rgba(245,89,31,0.9)')
        laserGrd.addColorStop(0.85, 'rgba(123,63,228,0.9)')
        laserGrd.addColorStop(1, 'transparent')
        ctx.fillStyle = laserGrd
        ctx.fillRect(bx + 10, scanY - 1, bw - 10, 2)
        ctx.fillStyle = 'rgba(245,89,31,0.12)'
        ctx.fillRect(bx + 10, scanY - 4, bw - 10, 8)
      }
      // Upload arrow + progress bar
      const arrowY = by + bh + 18
      const uploadProg = Math.min(cycle * 2.2, 1)
      const bounce = Math.sin(t * 3) * 2.5
      if (uploadProg < 1) {
        ctx.strokeStyle = `rgba(123,63,228,${0.45 + uploadProg * 0.55})`
        ctx.lineWidth = 2
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        ctx.beginPath()
        ctx.moveTo(cx, arrowY + 14 + bounce)
        ctx.lineTo(cx, arrowY + 2 + bounce)
        ctx.moveTo(cx - 7, arrowY + 8 + bounce)
        ctx.lineTo(cx, arrowY + 2 + bounce)
        ctx.lineTo(cx + 7, arrowY + 8 + bounce)
        ctx.stroke()
        ctx.fillStyle = 'rgba(123,63,228,0.08)'
        rr(cx - 36, arrowY + 22, 72, 5, 2)
        ctx.fill()
        const pGrd = ctx.createLinearGradient(cx - 36, 0, cx + 36, 0)
        pGrd.addColorStop(0, '#7B3FE4')
        pGrd.addColorStop(1, '#F5591F')
        ctx.fillStyle = pGrd
        rr(cx - 36, arrowY + 22, 72 * uploadProg, 5, 2)
        ctx.fill()
      } else {
        ctx.strokeStyle = 'rgba(34,197,94,0.85)'
        ctx.lineWidth = 2.5
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        ctx.beginPath()
        ctx.moveTo(cx - 9, arrowY + 8)
        ctx.lineTo(cx - 2, arrowY + 15)
        ctx.lineTo(cx + 10, arrowY + 3)
        ctx.stroke()
      }
      frame = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(frame)
  }, [])
  return <canvas ref={canvasRef} width={220} height={220} style={{ opacity: 0.95 }} />
}

/* Canvas animation 2: AI Script Writer */
function ScriptWriterCanvas() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let frame, t = 0
    const SCRIPT = [
      { text: '> HOOK  (0-3s)', color: '#F97316', bold: true },
      { text: '"I read 400 books a year.', color: 'rgba(255,255,255,0.7)' },
      { text: ' This one broke me."', color: 'rgba(192,132,252,0.95)', bold: true },
      { text: '', color: '' },
      { text: '> MOMENT DETECT', color: '#F97316', bold: true },
      { text: 'Ch.12 — peak tension', color: 'rgba(255,255,255,0.45)' },
      { text: 'Hook score: 96/100  fire', color: '#A3E635', bold: true },
      { text: '', color: '' },
      { text: '> CTA  (8-10s)', color: '#F97316', bold: true },
      { text: 'Link in bio -> get the book', color: 'rgba(255,255,255,0.55)' },
    ]
    function rr(x, y, w, h, r) {
      ctx.beginPath()
      ctx.moveTo(x + r, y)
      ctx.arcTo(x + w, y, x + w, y + h, r)
      ctx.arcTo(x + w, y + h, x, y + h, r)
      ctx.arcTo(x, y + h, x, y, r)
      ctx.arcTo(x, y, x + w, y, r)
      ctx.closePath()
    }
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      t += 0.01
      // Dark terminal bg
      ctx.fillStyle = '#090716'
      rr(0, 0, canvas.width, canvas.height, 14)
      ctx.fill()
      // Top bar
      ctx.fillStyle = 'rgba(123,63,228,0.22)'
      ctx.fillRect(0, 0, canvas.width, 26)
      const lights = ['#FF5F57', '#FFBD2E', '#28C840']
      lights.forEach((c, i) => {
        ctx.fillStyle = c
        ctx.beginPath()
        ctx.arc(12 + i * 15, 13, 4, 0, Math.PI * 2)
        ctx.fill()
      })
      ctx.fillStyle = 'rgba(255,255,255,0.22)'
      ctx.font = "8px 'Fira Code', monospace"
      ctx.textAlign = 'center'
      ctx.fillText('script_engine.ai  TikTok 60s', canvas.width / 2, 17)
      // Typing reveal (loops)
      const totalChars = Math.floor(t * 45) % 320
      let charAccum = 0
      let lineY = 46
      for (let i = 0; i < SCRIPT.length; i++) {
        const line = SCRIPT[i]
        if (!line.text) { lineY += 7; continue }
        const charsForLine = Math.max(0, Math.min(line.text.length, totalChars - charAccum))
        const display = line.text.slice(0, charsForLine)
        charAccum += line.text.length + 1
        ctx.fillStyle = line.color || 'rgba(255,255,255,0.5)'
        ctx.font = `${line.bold ? 'bold ' : ''}10px 'Fira Code', monospace`
        ctx.textAlign = 'left'
        ctx.fillText(display, 14, lineY)
        // Blinking cursor
        if (charsForLine > 0 && charsForLine < line.text.length && Math.floor(t * 4) % 2 === 0) {
          const tw = ctx.measureText(display).width
          ctx.fillStyle = '#7B3FE4'
          ctx.fillRect(14 + tw + 1, lineY - 10, 2, 12)
        }
        lineY += 17
      }
      // Hook score bar
      const scoreP = Math.min(((t * 0.14) % 1.1), 1)
      const barW = canvas.width - 28
      const barY = canvas.height - 22
      ctx.fillStyle = 'rgba(255,255,255,0.05)'
      ctx.fillRect(14, barY, barW, 5)
      const sGrd = ctx.createLinearGradient(14, 0, 14 + barW, 0)
      sGrd.addColorStop(0, '#7B3FE4')
      sGrd.addColorStop(1, '#F5591F')
      ctx.fillStyle = sGrd
      ctx.fillRect(14, barY, barW * scoreP, 5)
      ctx.fillStyle = 'rgba(255,255,255,0.25)'
      ctx.font = "7px 'Fira Code', monospace"
      ctx.textAlign = 'left'
      ctx.fillText(`HOOK RATE: ${Math.round(scoreP * 96)}/100`, 14, barY - 5)
      frame = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(frame)
  }, [])
  return <canvas ref={canvasRef} width={220} height={220} style={{ opacity: 0.95 }} />
}

/* Canvas animation 3: Platform Growth */
function PublishGrowCanvas() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let frame, t = 0
    const PLATFORMS = [
      { name: 'TikTok',  color: '#7B3FE4', peak: 1.00, maxV: 28500 },
      { name: 'Reels',   color: '#C044A0', peak: 0.82, maxV: 19200 },
      { name: 'Shorts',  color: '#F5591F', peak: 0.91, maxV: 22800 },
    ]
    function rr(x, y, w, h, r) {
      ctx.beginPath()
      ctx.moveTo(x + r, y)
      ctx.arcTo(x + w, y, x + w, y + h, r)
      ctx.arcTo(x + w, y + h, x, y + h, r)
      ctx.arcTo(x, y + h, x, y, r)
      ctx.arcTo(x, y, x + w, y, r)
      ctx.closePath()
    }
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      t += 0.013
      const PAD = 16, BAR_W = 48, MAX_H = 118, BASE_Y = canvas.height - 44
      const GAP = (canvas.width - PAD * 2 - BAR_W * 3) / 2
      // Title
      ctx.fillStyle = 'rgba(255,255,255,0.45)'
      ctx.font = "bold 8px 'Fira Code', monospace"
      ctx.textAlign = 'left'
      ctx.fillText('REACH ACROSS PLATFORMS', PAD, 18)
      // Live pulse dot
      const pulse = (Math.sin(t * 3) + 1) / 2
      ctx.fillStyle = `rgba(34,197,94,${0.5 + pulse * 0.5})`
      ctx.beginPath()
      ctx.arc(canvas.width - PAD - 5, 13, 4, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = `rgba(34,197,94,${pulse * 0.25})`
      ctx.beginPath()
      ctx.arc(canvas.width - PAD - 5, 13, 4 + pulse * 5, 0, Math.PI * 2)
      ctx.fill()
      PLATFORMS.forEach((p, i) => {
        const x = PAD + i * (BAR_W + GAP)
        const wave = (Math.sin(t * 0.7 + i * 1.4) + 1) / 2
        const barH = MAX_H * p.peak * (0.48 + wave * 0.52)
        // Bar bg
        ctx.fillStyle = 'rgba(255,255,255,0.04)'
        rr(x, BASE_Y - MAX_H, BAR_W, MAX_H, 6)
        ctx.fill()
        // Bar fill
        const grd = ctx.createLinearGradient(0, BASE_Y - barH, 0, BASE_Y)
        grd.addColorStop(0, p.color + 'EE')
        grd.addColorStop(1, p.color + '22')
        ctx.fillStyle = grd
        rr(x, BASE_Y - barH, BAR_W, barH, 6)
        ctx.fill()
        // Upload pulse ring
        const pf = (Math.sin(t * 2.6 + i * 2.2) + 1) / 2
        if (pf > 0.55) {
          const alpha = (pf - 0.55) * 2.2
          const ringR = 6 + (1 - alpha) * 10
          ctx.strokeStyle = p.color + Math.round(alpha * 160).toString(16).padStart(2, '0')
          ctx.lineWidth = 1.5
          ctx.beginPath()
          ctx.arc(x + BAR_W / 2, BASE_Y - barH - 10, ringR, 0, Math.PI * 2)
          ctx.stroke()
        }
        // View count
        const viewCount = Math.round(p.maxV * p.peak * (0.48 + wave * 0.52))
        ctx.fillStyle = '#fff'
        ctx.font = "bold 9px 'Fira Code', monospace"
        ctx.textAlign = 'center'
        ctx.fillText(viewCount >= 1000 ? (viewCount / 1000).toFixed(0) + 'K' : viewCount, x + BAR_W / 2, BASE_Y - barH - 16)
        // Platform name
        ctx.fillStyle = p.color
        ctx.font = "bold 9px 'Sora', sans-serif"
        ctx.textAlign = 'center'
        ctx.fillText(p.name, x + BAR_W / 2, BASE_Y + 16)
      })
      // Total
      const total = PLATFORMS.reduce((sum, p, i) => {
        const wave = (Math.sin(t * 0.7 + i * 1.4) + 1) / 2
        return sum + p.maxV * p.peak * (0.48 + wave * 0.52)
      }, 0)
      ctx.fillStyle = 'rgba(255,255,255,0.28)'
      ctx.font = "7px 'Fira Code', monospace"
      ctx.textAlign = 'center'
      ctx.fillText(`${(total / 1000).toFixed(0)}K total views`, canvas.width / 2, canvas.height - 6)
      frame = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(frame)
  }, [])
  return <canvas ref={canvasRef} width={220} height={220} style={{ opacity: 0.95 }} />
}

const PROTOCOL_STEPS = [
  {
    num: '01',
    title: 'Upload your book',
    desc: 'Drop your manuscript (PDF, EPUB, or DOCX). Our AI ingests every word, every chapter, every emotional beat.',
    bg: '#F5F4FA',
    textColor: '#1A1A2E',
    Canvas: BookUploadCanvas,
  },
  {
    num: '02',
    title: 'AI generates your scripts',
    desc: 'Our model detects your highest-impact moments and writes scroll-stopping short-form scripts tuned for each platform.',
    bg: '#0F0B1E',
    textColor: '#fff',
    Canvas: ScriptWriterCanvas,
  },
  {
    num: '03',
    title: 'Publish and grow',
    desc: 'Render your videos, schedule across TikTok, Reels, and Shorts, and watch your audience find you.',
    bg: 'linear-gradient(135deg,#7B3FE4,#C044A0,#F5591F)',
    textColor: '#fff',
    Canvas: PublishGrowCanvas,
  },
]

function Protocol() {
  const containerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.proto-card', {
        y: 60,
        opacity: 0,
      }, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.18,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play reverse play reverse',
        }
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="how-it-works" style={{ padding:'7rem 2rem', background:'var(--bg)' }}>
      <div className="container">
        <div style={{ textAlign:'center', marginBottom:'4rem' }}>
          <div className="label" style={{ marginBottom:'1.25rem' }}>
            <BarChart3 size={11}/> The Process
          </div>
          <h2 style={{
            fontFamily:"'Sora',sans-serif", fontWeight:800,
            fontSize:'clamp(2rem,5vw,3.5rem)', letterSpacing:'-0.03em',
            color:'#1A1A2E', lineHeight:1.15,
          }}>
            Three steps to <span className="gradient-text">viral reach</span>
          </h2>
        </div>

        <div ref={containerRef} style={{ display:'flex', flexDirection:'column', gap:'1.5rem' }}>
          {PROTOCOL_STEPS.map((step, i) => {
            const Canvas = step.Canvas
            return (
              <div key={i} className="proto-card" style={{
                borderRadius:'2.5rem',
                padding:'clamp(2.5rem,5vw,4rem)',
                background: step.bg,
                display:'flex',
                alignItems:'center',
                justifyContent:'space-between',
                gap:'3rem',
                flexWrap:'wrap',
                minHeight:'280px',
                border: step.bg === '#F5F4FA' ? '1px solid rgba(123,63,228,0.08)' : 'none',
                boxShadow: '0 8px 40px rgba(0,0,0,0.08)',
              }}>
                <div>
                  <div style={{
                    fontFamily:"'Fira Code',monospace", fontSize:'0.875rem',
                    color: step.textColor === '#fff' ? 'rgba(255,255,255,0.4)' : '#9CA3AF',
                    marginBottom:'1rem',
                  }}>STEP {step.num}</div>
                  <h3 style={{
                    fontFamily:"'Sora',sans-serif", fontWeight:800,
                    fontSize:'clamp(1.75rem,4vw,3rem)', letterSpacing:'-0.02em',
                    color: step.textColor, lineHeight:1.15, marginBottom:'1rem',
                    maxWidth:'400px',
                  }}>{step.title}</h3>
                  <p style={{
                    color: step.textColor === '#fff' ? 'rgba(255,255,255,0.65)' : '#6B6B8A',
                    fontSize:'1.0625rem', lineHeight:1.7, maxWidth:'400px',
                  }}>{step.desc}</p>
                </div>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'center', minWidth:'200px' }}>
                  <Canvas />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   RESULTS / PROOF
   ═══════════════════════════════════════════════════════════ */
const METRICS_DATA = [
  {
    value: '48.2M',
    label: 'VIEWS GENERATED',
    desc: 'Total accumulated organic views across TikTok, Reels, and Shorts for Sonder-managed books.',
    badge: 'VIRAL REACH',
  },
  {
    value: '142K+',
    label: 'COPIES SOLD',
    desc: 'Directly attributed book sales from automated short-form visual campaigns and links in bio.',
    badge: 'CONVERSION',
  },
  {
    value: '92.4%',
    label: 'RETENTION SCORE',
    desc: 'AI hook optimization rates that outperform traditional book trailers by ten-fold in viewer retention.',
    badge: 'RETENTION',
  },
]

function ResultsProof() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.proof-animate', { y: 40, opacity: 0 }, {
        y: 0, opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play reverse play reverse',
        }
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="proof" ref={sectionRef} className="section" style={{ background: 'var(--bg)', position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&q=80')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        opacity: 0.02,
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="label proof-animate" style={{ marginBottom: '1.25rem' }}>
            <TrendingUp size={11}/> The Proof
          </div>
          <h2 className="proof-animate" style={{
            fontFamily: "'Sora',sans-serif", fontWeight: 800,
            fontSize: 'clamp(2rem,5vw,3.5rem)', letterSpacing: '-0.03em',
            color: '#1A1A2E', lineHeight: 1.15, marginBottom: '1rem',
          }}>
            The numbers speak <span className="gradient-text">for themselves</span>
          </h2>
          <p className="proof-animate" style={{
            fontSize: '1.125rem', color: '#6B6B8A', maxWidth: '500px', margin: '0 auto', lineHeight: 1.7,
          }}>
            Sonder transforms words into massive visual campaigns, bringing measurable impact to your sales.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}>
          {METRICS_DATA.map((metric, i) => (
            <div key={i} className="proof-animate feature-card" style={{ height: 'auto', padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="label" style={{ background: 'rgba(123,63,228,0.05)', fontSize: '0.6875rem' }}>
                  {metric.badge}
                </div>
                <div className="pulse-dot" />
              </div>
              <div>
                <div style={{
                  fontFamily: "'Sora', sans-serif",
                  fontWeight: 800,
                  fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                  background: 'linear-gradient(135deg,#7B3FE4,#F5591F)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  lineHeight: 1,
                  letterSpacing: '-0.02em',
                  marginBottom: '0.5rem',
                }}>
                  {metric.value}
                </div>
                <div style={{
                  fontFamily: "'Fira Code', monospace",
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: '#1A1A2E',
                  letterSpacing: '0.08em',
                  marginBottom: '1rem',
                }}>
                  {metric.label}
                </div>
                <p style={{
                  fontSize: '0.875rem',
                  color: '#6B6B8A',
                  lineHeight: 1.6,
                }}>
                  {metric.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   PRICING
═══════════════════════════════════════════════════════════ */
const PLANS = [
  {
    name: 'Starter',
    badge: null,
    originalPrice: '$49',
    price: '$39',
    period: '/mo',
    desc: 'Test the waters with a small batch each month.',
    perVideo: '$7.80 per video',
    annualSave: 'Save $84/year — switch to annual',
    features: [
      '5 videos per month',
      '1 book',
      '3 visual styles',
      '3 videos per day max',
      'Extra videos: $9 each',
    ],
    cta: 'Get Started',
    featured: false,
    dark: false,
  },
  {
    name: 'Author',
    badge: 'MOST POPULAR',
    originalPrice: '$99',
    price: '$89',
    period: '/mo',
    desc: 'Built for the typical 3-per-week posting cadence.',
    perVideo: '$7.42 per video',
    annualSave: 'Save $180/year — switch to annual',
    features: [
      '12 videos per month',
      '2 books',
      '6 visual styles',
      '5 videos per day max',
      'Priority video queue',
      'Extra videos: $7 each',
    ],
    cta: 'Start Free Trial',
    featured: true,
    dark: false,
  },
  {
    name: 'Studio',
    badge: null,
    originalPrice: '$209',
    price: '$199',
    period: '/mo',
    desc: 'For serious authors building a daily content engine.',
    perVideo: '$6.63 per video',
    annualSave: 'Save $408/year — switch to annual',
    features: [
      '30 videos per month',
      '3 books',
      '9 visual styles',
      '10 videos per day max',
      'Priority video queue',
      'Best per-video price',
      'Extra videos: $5 each',
    ],
    cta: 'Get Started',
    featured: false,
    dark: false,
  },
  {
    name: 'Agency',
    badge: '★ NEW · WHITE GLOVE',
    originalPrice: '$599',
    price: '$499',
    period: '/mo',
    desc: "For authors who'd rather write than edit. AI speed, human polish.",
    perVideo: '$11.09 per video',
    annualSave: 'Save $1,020/year — switch to annual',
    features: [
      '45 videos per month',
      'Dedicated editor — 1 round of polish per video',
      'Monthly 1-hour strategy call with a founder',
      '4 books · All visual styles',
      '15 videos per day max',
      'Priority editor queue',
      'Extra videos: $5 each',
    ],
    cta: 'Contact Us',
    featured: false,
    dark: true,
  },
]

function Pricing() {
  const sectionRef = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.pricing-animate', { y:40, opacity:0 }, {
        y:0, opacity:1, duration:0.8, ease:'power3.out', stagger:0.12,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play reverse play reverse',
        }
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="pricing" ref={sectionRef} className="section" style={{ background:'#0F0B1E' }}>
      <div className="container">
        <div style={{ textAlign:'center', marginBottom:'4rem' }}>
          <div className="label pricing-animate" style={{
            marginBottom:'1.25rem',
            background:'rgba(123,63,228,0.15)',
            borderColor:'rgba(123,63,228,0.25)',
            color:'#C084FC',
          }}>
            <Star size={11}/> Pricing
          </div>
          <h2 className="pricing-animate" style={{
            fontFamily:"'Sora',sans-serif", fontWeight:800,
            fontSize:'clamp(2rem,5vw,3.5rem)', letterSpacing:'-0.03em',
            color:'#fff', lineHeight:1.15, marginBottom:'1rem',
          }}>
            Invest in your <span style={{
              fontFamily:"'Instrument Serif',serif", fontStyle:'italic',
              background:'linear-gradient(135deg,#C084FC,#F97316)',
              WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
            }}>reach.</span>
          </h2>
          <p className="pricing-animate" style={{ color:'rgba(255,255,255,0.5)', fontSize:'1.125rem' }}>
            Billed monthly · cancel any time · no hidden fees.
          </p>
        </div>

        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(4,1fr)',
          gap:'1.25rem',
          alignItems:'start',
        }} className="pricing-grid">
          {PLANS.map((plan, i) => (
            <div key={i} className="pricing-animate" style={{ position:'relative' }}>
              {plan.badge && (
                <div style={{
                  position:'absolute',
                  top:'-1rem',
                  left:'50%',
                  transform:'translateX(-50%)',
                  whiteSpace:'nowrap',
                  background: plan.featured
                    ? 'linear-gradient(135deg,#7B3FE4,#C044A0)'
                    : 'rgba(255,255,255,0.1)',
                  color:'#fff',
                  borderRadius:'999px',
                  padding:'0.3rem 0.875rem',
                  fontFamily:"'Fira Code',monospace",
                  fontSize:'0.6875rem',
                  fontWeight:700,
                  letterSpacing:'0.06em',
                  zIndex:2,
                  border:'1px solid rgba(255,255,255,0.15)',
                }}>
                  {plan.badge}
                </div>
              )}

              <div style={{
                background: plan.dark
                  ? '#0D0920'
                  : plan.featured
                    ? '#fff'
                    : 'rgba(255,255,255,0.04)',
                border: plan.featured
                  ? '2px solid #7B3FE4'
                  : plan.dark
                    ? '1px solid rgba(255,255,255,0.1)'
                    : '1px solid rgba(255,255,255,0.08)',
                borderRadius:'1.75rem',
                padding:'2rem 1.75rem',
                display:'flex',
                flexDirection:'column',
                gap:'1.125rem',
                marginTop: plan.badge ? '0.75rem' : '0',
                boxShadow: plan.featured ? '0 0 0 1px rgba(123,63,228,0.3),0 24px 60px rgba(123,63,228,0.18)' : 'none',
              }}>
                <div style={{
                  fontFamily:"'Fira Code',monospace", fontSize:'0.7rem',
                  color: plan.dark ? 'rgba(255,255,255,0.45)' : plan.featured ? '#7B3FE4' : 'rgba(255,255,255,0.4)',
                  textTransform:'uppercase', letterSpacing:'0.12em',
                }}>{plan.name}</div>

                <div>
                  <div style={{
                    fontFamily:"'Fira Code',monospace", fontSize:'0.8125rem',
                    color: plan.dark ? 'rgba(255,255,255,0.3)' : plan.featured ? 'rgba(123,63,228,0.5)' : 'rgba(255,255,255,0.3)',
                    textDecoration:'line-through',
                    marginBottom:'0.125rem',
                  }}>{plan.originalPrice}/mo</div>
                  <div style={{ display:'flex', alignItems:'baseline', gap:'0.125rem', marginBottom:'0.25rem' }}>
                    <span style={{
                      fontFamily:"'Sora',sans-serif", fontWeight:800,
                      fontSize:'clamp(1.75rem,3vw,2.5rem)',
                      color: plan.dark ? '#fff' : plan.featured ? '#1A1A2E' : '#fff',
                      lineHeight:1,
                    }}>{plan.price}</span>
                    <span style={{
                      fontFamily:"'Sora',sans-serif", fontSize:'0.875rem', fontWeight:500,
                      color: plan.dark ? 'rgba(255,255,255,0.45)' : plan.featured ? '#6B6B8A' : 'rgba(255,255,255,0.4)',
                    }}>{plan.period}</span>
                  </div>
                  <div style={{
                    fontSize:'0.75rem',
                    color: plan.dark ? 'rgba(255,255,255,0.3)' : plan.featured ? '#9CA3AF' : 'rgba(255,255,255,0.3)',
                    marginBottom:'0.5rem',
                  }}>Billed monthly · cancel anytime</div>
                  <p style={{
                    fontSize:'0.8375rem', lineHeight:1.55,
                    color: plan.dark ? 'rgba(255,255,255,0.55)' : plan.featured ? '#4B4B6B' : 'rgba(255,255,255,0.45)',
                  }}>{plan.desc}</p>
                </div>

                <div style={{
                  fontFamily:"'Fira Code',monospace", fontSize:'0.75rem', fontWeight:600,
                  color: plan.featured ? '#7B3FE4' : 'rgba(123,63,228,0.7)',
                }}>{plan.perVideo}</div>

                <div style={{
                  background: plan.dark ? 'rgba(123,63,228,0.15)' : 'rgba(123,63,228,0.08)',
                  border:'1px solid rgba(123,63,228,0.2)',
                  borderRadius:'0.625rem',
                  padding:'0.45rem 0.75rem',
                  fontFamily:"'Fira Code',monospace", fontSize:'0.6875rem',
                  color: plan.featured ? '#7B3FE4' : '#C084FC',
                }}>{plan.annualSave}</div>

                <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:'0.6rem', flex:1 }}>
                  {plan.features.map((f, j) => (
                    <li key={j} style={{
                      display:'flex', alignItems:'flex-start', gap:'0.5rem',
                      fontSize:'0.8375rem', lineHeight:1.45,
                      color: plan.dark ? 'rgba(255,255,255,0.65)' : plan.featured ? '#2A2A4A' : 'rgba(255,255,255,0.6)',
                    }}>
                      <CheckCircle size={13} style={{
                        color: plan.featured ? '#7B3FE4' : plan.dark ? '#C084FC' : '#7B3FE4',
                        flexShrink:0, marginTop:'0.15rem',
                      }} />
                      {f}
                    </li>
                  ))}
                </ul>

                <a href="#signup"
                  style={{
                    display:'flex', alignItems:'center', justifyContent:'center', gap:'0.5rem',
                    padding:'0.8rem 1.5rem',
                    borderRadius:'999px',
                    fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:'0.875rem',
                    textDecoration:'none',
                    transition:'all 0.3s cubic-bezier(0.25,0.46,0.45,0.94)',
                    background: plan.featured
                      ? 'linear-gradient(135deg,#7B3FE4,#C044A0)'
                      : plan.dark
                        ? 'rgba(255,255,255,0.08)'
                        : 'rgba(255,255,255,0.06)',
                    color: plan.featured ? '#fff' : plan.dark ? '#fff' : '#C084FC',
                    border: plan.featured ? 'none' : '1px solid rgba(255,255,255,0.12)',
                    boxShadow: plan.featured ? '0 8px 24px rgba(123,63,228,0.35)' : 'none',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.03)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)' }}
                >
                  {plan.cta} <ArrowRight size={15}/>
                </a>
              </div>
            </div>
          ))}
        </div>

        <style>{`
          @media (max-width: 1100px) {
            .pricing-grid { grid-template-columns: repeat(2,1fr) !important; }
          }
          @media (max-width: 600px) {
            .pricing-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   TESTIMONIALS
   ═══════════════════════════════════════════════════════════ */
const TESTIMONIALS_DATA = [
  {
    quote: "I was highly skeptical of automated video editing, but Sonder turned my thriller novel into a 2 million view TikTok in 3 days. My Amazon sales shot up overnight.",
    author: "Elena Rostova",
    role: "Author of 'The Whispering Shadows'",
    metric: "+320% BOOK SALES",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80"
  },
  {
    quote: "Editing videos took me hours. Now, I just upload my chapter, pick my hooks, and schedule. Sonder does all the heavy lifting while I focus on writing my next book.",
    author: "Marcus Vance",
    role: "Sci-Fi Novelist",
    metric: "1.2M VIEWS IN 1 WEEK",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=80"
  },
  {
    quote: "Our publishing agency uses Sonder to manage short-form campaigns for 20+ authors. It cut our video production costs by 80% while doubling our total reach.",
    author: "Sarah Jenkins",
    role: "Founder, Zenith Publishing",
    metric: "12M+ COMBINED VIEWS",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&q=80"
  }
]

function Testimonials() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.test-animate', { y: 40, opacity: 0 }, {
        y: 0, opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play reverse play reverse',
        }
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="testimonials" ref={sectionRef} className="section" style={{ background: 'var(--bg)', position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="label test-animate" style={{ marginBottom: '1.25rem' }}>
            <Star size={11}/> Testimonials
          </div>
          <h2 className="test-animate" style={{
            fontFamily: "'Sora',sans-serif", fontWeight: 800,
            fontSize: 'clamp(2rem,5vw,3.5rem)', letterSpacing: '-0.03em',
            color: '#1A1A2E', lineHeight: 1.15, marginBottom: '1rem',
          }}>
            Loved by <span className="gradient-text">bestselling authors</span>
          </h2>
          <p className="test-animate" style={{
            fontSize: '1.125rem', color: '#6B6B8A', maxWidth: '500px', margin: '0 auto', lineHeight: 1.7,
          }}>
            See how novelists and publishers are using Sonder to build massive organic audiences.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}>
          {TESTIMONIALS_DATA.map((t, i) => (
            <div key={i} className="test-animate feature-card" style={{ height: 'auto', padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', gap: '0.125rem' }}>
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} size={14} fill="var(--accent)" stroke="none" />
                  ))}
                </div>
                <div className="label" style={{
                  background: 'rgba(245,89,31,0.08)',
                  color: 'var(--accent)',
                  borderColor: 'rgba(245,89,31,0.15)',
                  fontSize: '0.6875rem',
                }}>
                  {t.metric}
                </div>
              </div>

              <p style={{
                fontSize: '0.9375rem',
                lineHeight: 1.7,
                color: '#1A1A2E',
                fontStyle: 'italic',
                flex: 1,
              }}>
                "{t.quote}"
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderTop: '1px solid rgba(123,63,228,0.08)', paddingTop: '1.25rem' }}>
                <img
                  src={t.avatar}
                  alt={t.author}
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid rgba(123,63,228,0.15)',
                  }}
                />
                <div>
                  <div style={{
                    fontFamily: "'Sora', sans-serif",
                    fontWeight: 700,
                    fontSize: '0.9375rem',
                    color: '#1A1A2E',
                  }}>
                    {t.author}
                  </div>
                  <div style={{
                    fontFamily: "'Fira Code', monospace",
                    fontSize: '0.7rem',
                    color: '#6B6B8A',
                  }}>
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   FAQ
   ═══════════════════════════════════════════════════════════ */
const FAQ_DATA = [
  {
    question: "How does the AI find the best viral scenes in my book?",
    answer: "Our natural language processing model scans your entire manuscript, analyzing emotional arcs, plot twists, pacing, and dialogue tension. It scores each passage against high-engagement patterns to extract perfect 30-90 second micro-hooks."
  },
  {
    question: "Do I need any professional video editing experience?",
    answer: "None at all. Sonder handles the visual backing layouts, typography captions, atmospheric pacing, sound effects, and video transitions. You simply review the script, hit render, and schedule."
  },
  {
    question: "Which file formats and platforms are supported?",
    answer: "We support manuscript file uploads in PDF, EPUB, and DOCX formats. Sonder produces high-definition portrait (9:16) videos optimized for direct automated publishing to TikTok, Instagram Reels, and YouTube Shorts."
  },
  {
    question: "Is my manuscript safe, secure, and confidential?",
    answer: "Absolutely. We employ enterprise-grade SSL and data encryption. Your manuscripts are processed through isolated, secure GPU nodes and are immediately deleted after video rendering. We never share, sell, or train public models on your private intellectual property."
  }
]

function FAQItem({ item, isOpen, onClick }) {
  const answerRef = useRef(null)

  return (
    <div style={{ borderBottom: '1px solid rgba(123,63,228,0.1)', paddingBottom: '1.25rem', paddingTop: '1.25rem' }}>
      <button
        onClick={onClick}
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          padding: 0,
        }}
      >
        <span style={{
          fontFamily: "'Sora', sans-serif",
          fontWeight: 700,
          fontSize: '1.0625rem',
          color: '#1A1A2E',
          transition: 'color 0.3s ease',
        }}
          onMouseEnter={e => e.target.style.color = 'var(--primary)'}
          onMouseLeave={e => { if (!isOpen) e.target.style.color = '#1A1A2E' }}
        >
          {item.question}
        </span>
        <span style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '28px',
          height: '28px',
          borderRadius: '50%',
          background: isOpen ? 'linear-gradient(135deg,#7B3FE4,#F5591F)' : 'rgba(123,63,228,0.06)',
          color: isOpen ? '#fff' : 'var(--primary)',
          transition: 'all 0.3s ease',
          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          flexShrink: 0,
          marginLeft: '1rem',
        }}>
          <ChevronDown size={14} />
        </span>
      </button>
      <div
        ref={answerRef}
        style={{
          maxHeight: isOpen ? `${answerRef.current?.scrollHeight || 180}px` : '0px',
          overflow: 'hidden',
          transition: 'max-height 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.4s ease',
          opacity: isOpen ? 1 : 0,
        }}
      >
        <p style={{
          fontSize: '0.9375rem',
          lineHeight: 1.7,
          color: '#6B6B8A',
          marginTop: '1rem',
          paddingRight: '2rem',
        }}>
          {item.answer}
        </p>
      </div>
    </div>
  )
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.faq-animate', { y: 40, opacity: 0 }, {
        y: 0, opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play reverse play reverse',
        }
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="faq" ref={sectionRef} className="section" style={{ background: 'var(--bg)', borderTop: '1px solid rgba(123,63,228,0.05)' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.5fr',
          gap: '4rem',
        }} className="faq-grid">
          <div className="faq-animate">
            <div className="label" style={{ marginBottom: '1.25rem' }}>
              <BookOpen size={11}/> FAQ
            </div>
            <h2 style={{
              fontFamily: "'Sora',sans-serif", fontWeight: 800,
              fontSize: 'clamp(2rem,5vw,3.5rem)', letterSpacing: '-0.03em',
              color: '#1A1A2E', lineHeight: 1.15, marginBottom: '1rem',
            }}>
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
            <p style={{
              fontSize: '1.0625rem', color: '#6B6B8A', lineHeight: 1.7, maxWidth: '420px',
            }}>
              Have questions about Sonder? Here are answers to our most common inquiries. Can't find what you are looking for? Reach out to support.
            </p>
          </div>

          <div className="faq-animate" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {FAQ_DATA.map((item, i) => (
              <FAQItem
                key={i}
                item={item}
                isOpen={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .faq-grid {
              grid-template-columns: 1fr !important;
              gap: 2.5rem !important;
            }
          }
        `}</style>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   SIGNUP CTA
═══════════════════════════════════════════════════════════ */
function SignupCTA() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.signup-animate', { y: 50, opacity: 0 }, {
        y: 0, opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play reverse play reverse',
        }
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="signup" ref={sectionRef} className="section" style={{ background:'var(--bg)' }}>
      <div className="container">
        <div style={{
          background:'linear-gradient(135deg,#7B3FE4,#C044A0,#F5591F)',
          borderRadius:'3rem',
          padding:'clamp(3rem,7vw,6rem)',
          textAlign:'center',
          position:'relative',
          overflow:'hidden',
        }}>
          <div style={{
            position:'absolute', inset:0,
            backgroundImage:`url('https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&q=50')`,
            backgroundSize:'cover', backgroundPosition:'center',
            opacity:0.07,
          }}/>
          <div style={{ position:'relative', zIndex:1 }} className="signup-animate">
            <div className="label" style={{
              background:'rgba(255,255,255,0.15)',
              borderColor:'rgba(255,255,255,0.25)',
              color:'#fff',
              margin:'0 auto 1.5rem',
              display:'inline-flex',
            }}>
              <Sparkles size={11}/> Early Access Open
            </div>
            <h2 style={{
              fontFamily:"'Sora',sans-serif", fontWeight:800,
              fontSize:'clamp(2rem,6vw,4.5rem)', letterSpacing:'-0.03em',
              color:'#fff', lineHeight:1.1, marginBottom:'1.25rem',
            }}>
              Your readers are on<br/>
              <span style={{ fontFamily:"'Instrument Serif',serif", fontStyle:'italic' }}>short-form video.</span>
            </h2>
            <p style={{ color:'rgba(255,255,255,0.75)', fontSize:'1.125rem', maxWidth:'480px', margin:'0 auto 2.5rem', lineHeight:1.7 }}>
              Join 2,400+ authors already using Sonder to turn their books into audiences.
            </p>
            <div style={{ display:'flex', gap:'1rem', justifyContent:'center', flexWrap:'wrap' }}>
              <a href="#" id="cta-signup-primary" className="btn" style={{
                background:'#fff',
                color:'#7B3FE4',
                fontSize:'1rem',
                padding:'1rem 2.25rem',
                fontWeight:700,
              }}>
                Sign Up <ArrowRight size={18}/>
              </a>
              <a href="#pricing" className="btn btn-ghost" style={{ fontSize:'1rem', padding:'1rem 2rem' }}>
                View Pricing
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   FOOTER
═══════════════════════════════════════════════════════════ */
function Footer() {
  const footerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.footer-animate', { y: 30, opacity: 0 }, {
        y: 0, opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',
          end: 'bottom bottom',
          toggleActions: 'play reverse play reverse',
        }
      })
    }, footerRef)
    return () => ctx.revert()
  }, [])

  return (
    <footer ref={footerRef} style={{
      background:'#0F0B1E',
      borderRadius:'4rem 4rem 0 0',
      padding:'5rem 2rem 3rem',
      marginTop:'-2rem',
    }}>
      <div className="container">
        <div style={{
          display:'grid',
          gridTemplateColumns:'2fr 1fr 1fr 1fr',
          gap:'3rem',
          marginBottom:'4rem',
          flexWrap:'wrap',
        }}>
          {/* Brand */}
          <div className="footer-animate">
            <div style={{
              fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:'1.5rem',
              background:'linear-gradient(135deg,#7B3FE4,#F5591F)',
              WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
              marginBottom:'1rem',
            }}>SONDER</div>
            <p style={{ color:'rgba(255,255,255,0.4)', fontSize:'0.9rem', lineHeight:1.8, maxWidth:'280px' }}>
              The AI-powered platform that transforms your book into viral short-form videos. Go from manuscript to millions.
            </p>
            <div style={{ display:'flex', alignItems:'center', gap:'0.5rem', marginTop:'1.5rem' }}>
              <span className="pulse-dot" />
              <span style={{ fontFamily:"'Fira Code',monospace", fontSize:'0.75rem', color:'rgba(255,255,255,0.4)', letterSpacing:'0.06em' }}>
                SYSTEM OPERATIONAL
              </span>
            </div>
          </div>

          {/* Links */}
          {[
            { title:'Product', links:['Features','How It Works','Pricing','Academy','Changelog'] },
            { title:'Company', links:['About','Blog','Careers','Press','Contact'] },
            { title:'Legal', links:['Privacy Policy','Terms of Service','Cookie Policy','GDPR'] },
          ].map(col => (
            <div key={col.title} className="footer-animate">
              <div style={{
                fontFamily:"'Fira Code',monospace", fontSize:'0.7rem',
                color:'rgba(255,255,255,0.3)', textTransform:'uppercase',
                letterSpacing:'0.1em', marginBottom:'1.25rem',
              }}>{col.title}</div>
              <div style={{ display:'flex', flexDirection:'column', gap:'0.75rem' }}>
                {col.links.map(link => (
                  <a key={link} href="#" style={{
                    color:'rgba(255,255,255,0.5)', textDecoration:'none',
                    fontSize:'0.9rem', transition:'color 0.2s ease, transform 0.2s ease',
                    display:'inline-block',
                  }}
                    onMouseEnter={e => { e.target.style.color='#C084FC'; e.target.style.transform='translateY(-1px)' }}
                    onMouseLeave={e => { e.target.style.color='rgba(255,255,255,0.5)'; e.target.style.transform='translateY(0)' }}
                  >{link}</a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{
          borderTop:'1px solid rgba(255,255,255,0.06)',
          paddingTop:'2rem',
          display:'flex',
          justifyContent:'space-between',
          alignItems:'center',
          flexWrap:'wrap',
          gap:'1rem',
        }} className="footer-animate">
          <p style={{ fontFamily:"'Fira Code',monospace", fontSize:'0.75rem', color:'rgba(255,255,255,0.25)' }}>
            © 2026 Sonder Technologies, Inc. All rights reserved.
          </p>
          <p style={{ fontFamily:"'Fira Code',monospace", fontSize:'0.75rem', color:'rgba(255,255,255,0.2)' }}>
            Built for authors. Powered by AI.
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > div > div:first-child {
            grid-template-columns: 1fr 1fr !important;
          }
          footer > div > div:first-child > div:first-child {
            grid-column: 1 / -1;
          }
        }
      `}</style>
    </footer>
  )
}

/* ═══════════════════════════════════════════════════════════
   APP ROOT
═══════════════════════════════════════════════════════════ */
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Philosophy />
        <Protocol />
        <ResultsProof />
        <Pricing />
        <Testimonials />
        <FAQ />
        <SignupCTA />
      </main>
      <Footer />
    </>
  )
}
