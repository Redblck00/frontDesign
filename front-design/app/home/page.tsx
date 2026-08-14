import { useState, useEffect, useRef, useCallback } from 'react'

// ── Images ──────────────────────────────────────────────────────────────────
const IMG = {
  hero:    'https://images.unsplash.com/photo-1596457221755-b96bc3a6df18?w=1800&h=1100&fit=crop&auto=format',
  couple1: 'https://images.unsplash.com/photo-1621621668101-d5c8329b3784?w=900&h=1200&fit=crop&auto=format',
  couple2: 'https://images.unsplash.com/photo-1519741196428-6a2175fa2557?w=1200&h=900&fit=crop&auto=format',
  couple3: 'https://images.unsplash.com/photo-1537633468298-d86f0c2d4173?w=800&h=1100&fit=crop&auto=format',
  couple4: 'https://images.unsplash.com/photo-1655901856612-a7f76949fb80?w=1100&h=800&fit=crop&auto=format',
  couple5: 'https://images.unsplash.com/photo-1606216794079-73f85bbd57d5?w=800&h=1200&fit=crop&auto=format',
  couple6: 'https://images.unsplash.com/photo-1591604442449-ecc9943efabf?w=900&h=1200&fit=crop&auto=format',
  venue:   'https://images.unsplash.com/photo-1769812343890-4e406a33cfbe?w=1800&h=1000&fit=crop&auto=format',
  venue2:  'https://images.unsplash.com/photo-1524777313293-86d2ab467344?w=1200&h=800&fit=crop&auto=format',
  final:   'https://images.unsplash.com/photo-1731566971965-acfb1151fc34?w=1800&h=1100&fit=crop&auto=format',
}

// ── Countdown ─────────────────────────────────────────────────────────────────
const WEDDING = new Date('2026-09-20T16:00:00')

function useCountdown() {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 })
  useEffect(() => {
    const tick = () => {
      const diff = WEDDING.getTime() - Date.now()
      if (diff <= 0) { setT({ d: 0, h: 0, m: 0, s: 0 }); return }
      setT({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return t
}

// ── useScrollProgress: returns 0–1 within an element ─────────────────────────
function useScrollProgress(ref: React.RefObject<HTMLElement | null>) {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const handler = () => {
      const el = ref.current
      if (!el) return
      const { top, height } = el.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when top enters viewport, 1 when bottom leaves
      const denom = height - vh
      const p = denom <= 0 ? 0 : Math.min(1, Math.max(0, (-top) / denom))
      setProgress(p)
    }
    window.addEventListener('scroll', handler, { passive: true })
    handler()
    return () => window.removeEventListener('scroll', handler)
  }, [])
  return progress
}

// ── AnimatedNumber ────────────────────────────────────────────────────────────
function AnimatedNumber({ value }: { value: number }) {
  const [cur, setCur] = useState(value)
  const [key, setKey] = useState(0)
  useEffect(() => {
    if (value !== cur) {
      setKey(k => k + 1)
      const t = setTimeout(() => setCur(value), 250)
      return () => clearTimeout(t)
    }
  }, [value])
  return (
    <span
      key={key}
      style={{ display: 'inline-block', animation: 'numIn 0.45s cubic-bezier(0.25,0.46,0.45,0.94) forwards' }}
    >
      {String(cur).padStart(2, '0')}
    </span>
  )
}

// ── Envelope ──────────────────────────────────────────────────────────────────
function EnvelopeScreen({ onOpen }: { onOpen: () => void }) {
  const [phase, setPhase] = useState<'idle' | 'opening' | 'done'>('idle')

  const handleOpen = () => {
    if (phase !== 'idle') return
    setPhase('opening')
    setTimeout(() => {
      setPhase('done')
      setTimeout(onOpen, 600)
    }, 2200)
  }

  const flapStyle = {
    position: 'absolute' as const,
    top: 0, left: 0, right: 0,
    height: '52%',
    transformOrigin: 'top center',
    transform: phase !== 'idle' ? 'rotateX(-180deg)' : 'rotateX(0deg)',
    transition: 'transform 1.1s cubic-bezier(0.25,0.46,0.45,0.94)',
    zIndex: 6,
  }

  const cardStyle = {
    position: 'absolute' as const,
    left: 12, right: 12, bottom: 12,
    background: '#faf8f5',
    border: '1px solid rgba(139,26,46,0.18)',
    padding: '1.6rem 1.4rem',
    textAlign: 'center' as const,
    zIndex: 5,
    transform: phase === 'opening' ? 'translateY(-88px)' : 'translateY(10px)',
    opacity: phase === 'opening' ? 1 : 0,
    transition: 'transform 1.3s 0.8s cubic-bezier(0.25,0.46,0.45,0.94), opacity 0.6s 0.7s ease',
    boxShadow: '0 -8px 40px rgba(0,0,0,0.12)',
  }

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{
        background: '#e35b74',
        opacity: phase === 'done' ? 0 : 1,
        transition: 'opacity 0.6s ease',
        pointerEvents: phase === 'done' ? 'none' : 'auto',
      }}
    >
      {/* Subtle diagonal texture */}
      <div className="absolute inset-0 opacity-[0.07]" style={{
        backgroundImage: 'repeating-linear-gradient(45deg,#fff 0,#fff 1px,transparent 0,transparent 50%)',
        backgroundSize: '18px 18px',
      }} />

      {/* Top label */}
      <p
        className="absolute top-12 left-1/2 -translate-x-1/2 font-serif-light italic text-white text-sm tracking-[0.35em] opacity-60"
        style={{ whiteSpace: 'nowrap' }}
      >
        THE BEGINNING OF FOREVER
      </p>

      {/* Floating envelope */}
      <div
        style={{
          width: 'min(460px, 88vw)',
          animation: phase === 'idle' ? 'floatEnv 3s ease-in-out infinite' : 'none',
          perspective: 1000,
        }}
      >
        {/* Envelope body */}
        <div style={{ position: 'relative', paddingBottom: '65%' }}>
          <div
            style={{
              position: 'absolute', inset: 0,
              background: '#f8f3ec',
              borderRadius: 3,
              boxShadow: '0 40px 100px rgba(0,0,0,0.4), 0 8px 32px rgba(0,0,0,0.2)',
              overflow: 'visible',
            }}
          >
            {/* V-fold bottom */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0, height: '50%',
              background: 'linear-gradient(135deg, #f0e8dc 50%, transparent 50%)',
            }} />
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0, height: '50%',
              background: 'linear-gradient(225deg, #f0e8dc 50%, transparent 50%)',
            }} />
            {/* Wax seal */}
            <div style={{
              position: 'absolute', left: '50%', bottom: '16%',
              transform: 'translateX(-50%)',
              width: 44, height: 44, borderRadius: '50%',
              background: '#8b1a2e',
              zIndex: 7,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 2px 12px rgba(139,26,46,0.4)',
              opacity: phase !== 'idle' ? 0 : 1,
              transition: 'opacity 0.4s ease',
            }}>
              <span style={{ color: '#f8f3ec', fontSize: 16 }}>❧</span>
            </div>
            {/* Flap */}
            <div style={{ ...flapStyle, perspective: 1000 }}>
              <div style={{
                width: '100%', height: '100%',
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                background: '#ede5d8',
                borderBottom: '1px solid rgba(139,26,46,0.08)',
              }} />
            </div>
            {/* Sliding card */}
            <div style={cardStyle}>
              <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', color: '#8b1a2e', fontSize: '0.65rem', letterSpacing: '0.3em', marginBottom: 6 }}>
                YOU ARE INVITED
              </p>
              <p style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.3rem', color: '#1a0a10', letterSpacing: '0.06em' }}>
                Amara &amp; Ethan
              </p>
              <div style={{ width: 36, height: 1, background: '#8b1a2e', margin: '8px auto' }} />
              <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '0.65rem', letterSpacing: '0.25em', color: '#8b1a2e' }}>
                20 · 09 · 2026
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Name + CTA */}
      <div className="mt-10 text-center" style={{ animation: 'fadeUp 1s ease forwards' }}>
        <p className="font-display text-white mb-1" style={{ fontSize: 'clamp(1.8rem, 5vw, 3rem)', letterSpacing: '0.12em' }}>
          Amara &amp; Ethan
        </p>
        <p className="font-serif-light italic text-white opacity-50 text-xs tracking-[0.3em] mb-8">
          request the pleasure of your company
        </p>
        <button
          onClick={handleOpen}
          className="font-serif-light text-sm tracking-[0.35em] uppercase border border-white text-white px-10 py-3 transition-all duration-500"
          style={{ animation: 'pulseBorder 2.5s ease-in-out infinite' }}
          onMouseEnter={e => { const el = e.currentTarget; el.style.background = '#fff'; el.style.color = '#8b1a2e' }}
          onMouseLeave={e => { const el = e.currentTarget; el.style.background = 'transparent'; el.style.color = '#fff' }}
        >
          Open Invitation
        </button>
      </div>
    </div>
  )
}

// ── HeroScene — scroll-driven zoom + text reveal ──────────────────────────────
function HeroScene() {
  const ref = useRef<HTMLDivElement>(null)
  const p = useScrollProgress(ref)
  // p=0 → zoomed in, p=1 → zoomed out
  const scale = 1.18 - p * 0.14
  const textOpacity = Math.min(1, p * 3)
  const textY = (1 - Math.min(1, p * 3)) * 40

  return (
    <div ref={ref} style={{ height: '220vh', position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <img
            src={IMG.hero}
            alt="Amara and Ethan"
            style={{
              width: '100%', height: '100%', objectFit: 'cover',
              transform: `scale(${scale})`,
              transition: 'transform 0.05s linear',
              willChange: 'transform',
            }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(26,10,16,0.2), rgba(26,10,16,0.65))' }} />
        </div>
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          textAlign: 'center', padding: '0 1.5rem',
          opacity: textOpacity,
          transform: `translateY(${textY}px)`,
          transition: 'transform 0.05s linear',
        }}>
          <p className="font-serif-light italic text-white tracking-[0.4em] text-xs mb-4" style={{ opacity: 0.65 }}>
            WE'RE GETTING MARRIED
          </p>
          <h1 className="font-display text-white" style={{
            fontSize: 'clamp(2.8rem, 9vw, 7rem)',
            letterSpacing: '0.1em', lineHeight: 1,
            textShadow: '0 2px 50px rgba(0,0,0,0.25)',
          }}>
            Amara &amp; Ethan
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, margin: '1.5rem 0' }}>
            <div style={{ width: 50, height: 1, background: 'rgba(255,255,255,0.35)' }} />
            <p className="font-serif-light text-white text-sm tracking-[0.45em] opacity-70">20 · 09 · 2026</p>
            <div style={{ width: 50, height: 1, background: 'rgba(255,255,255,0.35)' }} />
          </div>
          <p className="font-serif-light italic text-white opacity-50 text-xs tracking-widest">
            invite you to celebrate their wedding
          </p>
        </div>
        {/* Scroll hint */}
        <div style={{
          position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
          opacity: 1 - p * 4,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
        }}>
          <p className="font-serif-light text-white text-xs tracking-[0.3em] opacity-50">SCROLL</p>
          <div style={{ width: 1, height: 40, background: 'rgba(255,255,255,0.3)', animation: 'pulseV 2s ease-in-out infinite' }} />
        </div>
      </div>
    </div>
  )
}

// ── CinemaScene — each cinematic photo section ────────────────────────────────
type SceneProps = {
  img: string
  alt: string
  label: string
  title: string
  subtitle: string
  reverse?: boolean
  dark?: boolean
}

function CinemaScene({ img, alt, label, title, subtitle, reverse, dark }: SceneProps) {
  const ref = useRef<HTMLDivElement>(null)
  const p = useScrollProgress(ref)
  const imgScale = 1.08 - p * 0.06
  const textX = reverse
    ? (1 - Math.min(1, p * 2.5)) * -60
    : (1 - Math.min(1, p * 2.5)) * 60
  const textOp = Math.min(1, p * 2.5)

  return (
    <div ref={ref} style={{ height: '180vh', position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', background: dark ? '#1a0a10' : '#faf8f5' }}>
        <div style={{
          position: 'absolute', inset: 0,
          display: 'grid', gridTemplateColumns: reverse ? '1fr 1fr' : '1fr 1fr',
        }}>
          {/* Image side */}
          <div style={{
            order: reverse ? 2 : 1,
            overflow: 'hidden', background: '#e0d8ce',
          }}>
            <img
              src={img} alt={alt}
              style={{
                width: '100%', height: '100%', objectFit: 'cover',
                transform: `scale(${imgScale})`,
                transition: 'transform 0.05s linear',
                willChange: 'transform',
              }}
            />
          </div>
          {/* Text side */}
          <div style={{
            order: reverse ? 1 : 2,
            display: 'flex', flexDirection: 'column', justifyContent: 'center',
            padding: 'clamp(2rem,6vw,6rem)',
            background: dark ? '#1a0a10' : '#faf8f5',
            transform: `translateX(${textX}px)`,
            opacity: textOp,
            transition: 'transform 0.05s linear',
            willChange: 'transform, opacity',
          }}>
            <p className="font-serif-light text-xs tracking-[0.45em] mb-4" style={{ color: '#8b1a2e' }}>{label}</p>
            <h2 className="font-display" style={{
              fontSize: 'clamp(2rem, 4.5vw, 4rem)',
              color: dark ? '#f8f3ec' : '#1a0a10',
              letterSpacing: '0.04em', lineHeight: 1.1,
              marginBottom: '1.5rem',
            }}>
              {title}
            </h2>
            <div style={{ width: 36, height: 1, background: '#8b1a2e', marginBottom: '1.5rem' }} />
            <p className="font-serif-light italic" style={{ color: dark ? 'rgba(248,243,236,0.55)' : '#6b4455', fontSize: '1rem', lineHeight: 1.7 }}>
              {subtitle}
            </p>
          </div>
        </div>
        {/* Mobile: stack */}
      </div>
    </div>
  )
}

// ── QuoteSection ──────────────────────────────────────────────────────────────
function QuoteSection() {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <section ref={ref} className="py-40 px-6 text-center" style={{ background: '#faf8f5' }}>
      <div className="max-w-3xl mx-auto reveal">
        <div style={{ width: 1, height: 56, background: '#8b1a2e', opacity: 0.35, margin: '0 auto 3rem' }} />
        <blockquote className="font-display italic" style={{
          fontSize: 'clamp(1.8rem, 4vw, 3.2rem)', color: '#1a0a10',
          lineHeight: 1.45, letterSpacing: '0.02em',
        }}>
          "Two hearts, one story,<br />forever together."
        </blockquote>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginTop: '2.5rem' }}>
          <div style={{ width: 36, height: 1, background: '#8b1a2e' }} />
          <span className="font-serif-light text-xs tracking-[0.4em] uppercase" style={{ color: '#8b1a2e' }}>Amara &amp; Ethan</span>
          <div style={{ width: 36, height: 1, background: '#8b1a2e' }} />
        </div>
      </div>
    </section>
  )
}

// ── HorizontalGallery ─────────────────────────────────────────────────────────
const GALLERY = [
  { src: IMG.couple1, w: 340, h: 480, label: '01', caption: 'THE LITTLE THINGS' },
  { src: IMG.couple2, w: 560, h: 380, label: '02', caption: 'JUST US' },
  { src: IMG.couple3, w: 300, h: 460, label: '03', caption: 'ALWAYS' },
  { src: IMG.couple4, w: 580, h: 400, label: '04', caption: 'FOREVER' },
  { src: IMG.couple5, w: 320, h: 480, label: '05', caption: 'OUR LIGHT' },
  { src: IMG.couple6, w: 420, h: 540, label: '06', caption: 'LOVE STORY' },
]

function HorizontalGallery() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return
    const handler = () => {
      const rect = section.getBoundingClientRect()
      const sH = section.offsetHeight
      const maxX = track.scrollWidth - window.innerWidth
      if (rect.top <= 0 && rect.top > -(sH - window.innerHeight)) {
        const prog = Math.abs(rect.top) / (sH - window.innerHeight)
        track.style.transform = `translateX(-${prog * maxX}px)`
      }
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <div ref={sectionRef} style={{ height: '280vh', position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', background: '#faf8f5' }}>
        {/* Label */}
        <div style={{ position: 'absolute', top: 40, left: 48, zIndex: 10 }}>
          <p className="font-serif-light text-xs tracking-[0.45em] mb-1" style={{ color: '#8b1a2e' }}>Gallery</p>
          <p className="font-display italic" style={{ fontSize: '1.4rem', color: '#1a0a10' }}>Our Moments</p>
        </div>
        <div
          ref={trackRef}
          style={{
            position: 'absolute', top: 0, left: 0, height: '100%',
            display: 'flex', alignItems: 'center',
            gap: '2.5rem', paddingLeft: '10rem', paddingRight: '6rem',
            willChange: 'transform',
          }}
        >
          {GALLERY.map(g => (
            <div key={g.label} style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ width: g.w, height: g.h, overflow: 'hidden', background: '#ddd5c8' }}>
                <img
                  src={g.src} alt={g.caption}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
                  onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
                  onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className="font-serif-light text-xs tracking-[0.3em]" style={{ color: '#8b1a2e' }}>{g.label}</span>
                <div style={{ width: 20, height: 1, background: '#8b1a2e', opacity: 0.35 }} />
                <span className="font-serif-light text-xs tracking-[0.2em]" style={{ color: '#8b1a2e' }}>{g.caption}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── StorySection ──────────────────────────────────────────────────────────────
const MILESTONES = [
  { year: '2019', title: 'The First Meeting', desc: 'Two strangers became friends at a gallery opening in the city. Neither knew what was beginning.' },
  { year: '2021', title: 'Our First Adventure', desc: 'A spontaneous road trip became our most cherished memory — just us, the open road, and possibility.' },
  { year: '2024', title: 'The Proposal', desc: 'Under a canopy of stars, with trembling hands and a heart full of love, he asked.' },
  { year: '2026', title: 'Our Forever Begins', desc: 'September 20 — the day our story becomes our forever.' },
]

function StorySection() {
  const ref = useRef<HTMLDivElement>(null)
  const p = useScrollProgress(ref)
  const envY = -p * 30
  const envRot = p * 4

  return (
    <div ref={ref} style={{ height: '200vh', position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', background: '#faf8f5' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', height: '100%',
          maxWidth: 1200, margin: '0 auto', padding: 'clamp(2rem,5vw,5rem)',
          gap: 'clamp(2rem, 6vw, 6rem)', alignItems: 'center',
        }}>
          {/* Left — envelope letter */}
          <div style={{
            display: 'flex', justifyContent: 'center', alignItems: 'center',
            transform: `translateY(${envY}px) rotate(${envRot}deg)`,
            transition: 'transform 0.05s linear',
            willChange: 'transform',
          }}>
            <div style={{
              width: 260, background: '#f5f0e8',
              border: '1px solid rgba(139,26,46,0.14)',
              boxShadow: '14px 24px 70px rgba(139,26,46,0.1)',
              borderRadius: 2, padding: '2.5rem 2rem 3rem',
              textAlign: 'center', position: 'relative',
            }}>
              {/* envelope illus */}
              <div style={{ marginBottom: '1.5rem', position: 'relative' }}>
                <div style={{
                  width: 140, height: 95, background: '#fff', margin: '0 auto',
                  border: '1px solid rgba(139,26,46,0.15)', borderRadius: 2,
                  position: 'relative', boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
                }}>
                  {/* flap shape */}
                  <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0,
                    borderTop: '48px solid transparent',
                    borderLeft: '70px solid rgba(139,26,46,0.05)',
                    borderRight: '70px solid rgba(139,26,46,0.05)',
                  }} />
                  <div style={{
                    position: 'absolute', inset: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#8b1a2e', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ color: '#f8f3ec', fontSize: 12 }}>❧</span>
                    </div>
                  </div>
                </div>
              </div>
              <p className="font-display italic" style={{ fontSize: '1.25rem', color: '#8b1a2e', marginBottom: 8 }}>Our Story</p>
              <div style={{ width: 32, height: 1, background: '#8b1a2e', margin: '0 auto 1rem' }} />
              <p className="font-serif-light text-sm leading-relaxed" style={{ color: '#7a5060' }}>
                We met when the world was still ordinary — before it became extraordinary because of each other.
              </p>
            </div>
          </div>

          {/* Right — timeline */}
          <div>
            <p className="font-serif-light text-xs tracking-[0.45em] uppercase mb-2" style={{ color: '#8b1a2e' }}>The Journey</p>
            <h2 className="font-display mb-10" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', color: '#1a0a10' }}>
              How It All Began
            </h2>
            <div style={{ position: 'relative', paddingLeft: 28 }}>
              {/* vertical line */}
              <div style={{
                position: 'absolute', left: 0, top: 0,
                width: 1, background: 'linear-gradient(to bottom, transparent, #8b1a2e 20%, #8b1a2e 80%, transparent)',
                height: `${Math.min(100, p * 280)}%`,
                transition: 'height 0.1s linear',
              }} />
              {MILESTONES.map((m, i) => {
                const visible = p > i * 0.22
                return (
                  <div key={i} style={{
                    paddingBottom: i < MILESTONES.length - 1 ? '2.5rem' : 0,
                    opacity: visible ? 1 : 0.2,
                    transform: `translateY(${visible ? 0 : 10}px)`,
                    transition: 'opacity 0.6s ease, transform 0.6s ease',
                  }}>
                    <div style={{
                      position: 'absolute', left: -1, top: i === 0 ? 4 : undefined,
                      width: 7, height: 7, borderRadius: '50%', background: '#8b1a2e',
                      marginTop: i > 0 ? `calc(${i * 100}% / ${MILESTONES.length})` : undefined,
                    }} />
                    <p className="font-serif-light text-xs tracking-[0.3em] mb-1" style={{ color: '#8b1a2e' }}>{m.year}</p>
                    <h3 className="font-display mb-1" style={{ fontSize: '1.1rem', color: '#1a0a10' }}>{m.title}</h3>
                    <p className="font-serif-light text-sm leading-relaxed" style={{ color: '#7a5060' }}>{m.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── CountdownSection ──────────────────────────────────────────────────────────
function CountdownSection() {
  const t = useCountdown()
  const units = [
    { v: t.d, l: 'DAYS' }, { v: t.h, l: 'HOURS' },
    { v: t.m, l: 'MINUTES' }, { v: t.s, l: 'SECONDS' },
  ]
  return (
    <section className="py-32 px-6 text-center" style={{ background: '#8b1a2e' }}>
      <div className="max-w-4xl mx-auto" style={{ border: '1px solid rgba(255,255,255,0.16)', padding: 'clamp(2rem,5vw,5rem)', position: 'relative' }}>
        <div style={{
          position: 'absolute', top: 10, left: 10, right: 10, bottom: 10,
          border: '1px solid rgba(255,255,255,0.07)', pointerEvents: 'none',
        }} />
        <p className="font-serif-light text-xs tracking-[0.5em] uppercase reveal" style={{ color: 'rgba(255,255,255,0.45)', marginBottom: 12 }}>
          The Countdown
        </p>
        <h2 className="font-display italic reveal delay-200" style={{ fontSize: 'clamp(1.6rem,3vw,2.6rem)', color: '#fff', marginBottom: '4rem' }}>
          Until We Say I Do
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 'clamp(1rem,3vw,3rem)' }} className="reveal delay-400">
          {units.map(u => (
            <div key={u.l} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
              <div className="font-display" style={{ fontSize: 'clamp(2.8rem,7vw,6rem)', lineHeight: 1, color: '#fff', letterSpacing: '-0.02em', overflow: 'hidden' }}>
                <AnimatedNumber value={u.v} />
              </div>
              <p className="font-serif-light" style={{ fontSize: '0.6rem', letterSpacing: '0.4em', color: 'rgba(255,255,255,0.45)' }}>{u.l}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '4rem' }} className="reveal delay-600">
          <div style={{ width: 1, height: 40, background: 'rgba(255,255,255,0.25)', margin: '0 auto 1rem' }} />
          <p className="font-serif-light italic text-sm" style={{ color: 'rgba(255,255,255,0.4)', letterSpacing: '0.2em' }}>
            20 September 2026
          </p>
        </div>
      </div>
    </section>
  )
}

// ── WeddingDetails ─────────────────────────────────────────────────────────────
function WeddingDetails() {
  return (
    <section className="py-28 px-6" style={{ background: '#faf8f5' }}>
      <div className="max-w-5xl mx-auto text-center">
        <p className="font-serif-light text-xs tracking-[0.45em] uppercase reveal" style={{ color: '#8b1a2e', marginBottom: 10 }}>Save the Date</p>
        <h2 className="font-display reveal delay-200" style={{ fontSize: 'clamp(2rem,4vw,3.5rem)', color: '#1a0a10', marginBottom: '4rem' }}>
          The Day
        </h2>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3,1fr)',
          border: '1px solid rgba(139,26,46,0.14)',
          background: 'rgba(139,26,46,0.1)',
          gap: 1,
        }} className="reveal delay-400">
          {[
            { icon: '◆', label: 'Ceremony', line1: '20 September 2026', line2: '4:00 PM' },
            { icon: '◇', label: 'Reception', line1: '20 September 2026', line2: '6:00 PM' },
            { icon: '◉', label: 'Location', line1: 'Beautiful Garden Venue', line2: 'Ulaanbaatar, Mongolia' },
          ].map(b => (
            <div key={b.label} style={{ background: '#faf8f5', padding: 'clamp(2rem,4vw,3.5rem) 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
              <span style={{ color: '#8b1a2e', fontSize: '0.6rem', letterSpacing: '0.3em' }}>{b.icon}</span>
              <p className="font-serif-light text-xs tracking-[0.4em] uppercase" style={{ color: '#8b1a2e' }}>{b.label}</p>
              <div style={{ width: 20, height: 1, background: '#8b1a2e', opacity: 0.3 }} />
              <p className="font-display" style={{ fontSize: '1rem', color: '#1a0a10' }}>{b.line1}</p>
              <p className="font-serif-light" style={{ color: '#7a5060', letterSpacing: '0.1em', fontSize: '0.9rem' }}>{b.line2}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── VenueSection ──────────────────────────────────────────────────────────────
function VenueSection() {
  const ref = useRef<HTMLDivElement>(null)
  const p = useScrollProgress(ref)

  return (
    <section ref={ref} style={{ position: 'relative', minHeight: '70vh', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        <img
          src={IMG.venue} alt="Garden venue"
          style={{
            width: '100%', height: '115%', objectFit: 'cover',
            transform: `translateY(${p * -8}%)`,
            transition: 'transform 0.05s linear',
            willChange: 'transform',
          }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(26,10,16,0.7) 0%, rgba(26,10,16,0.3) 100%)' }} />
      </div>
      <div style={{
        position: 'relative', zIndex: 2, minHeight: '70vh',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: 'clamp(4rem,8vw,8rem) clamp(2rem,8vw,8rem)',
      }}>
        <p className="font-serif-light text-xs tracking-[0.45em] uppercase reveal" style={{ color: 'rgba(255,255,255,0.45)', marginBottom: 10 }}>The Venue</p>
        <h2 className="font-display text-white reveal delay-200" style={{ fontSize: 'clamp(2rem,5vw,4rem)', lineHeight: 1.15, marginBottom: '1.5rem' }}>
          WHERE WE<br />CELEBRATE
        </h2>
        <div style={{ width: 36, height: 1, background: 'rgba(255,255,255,0.35)', marginBottom: '1.5rem' }} className="reveal delay-400" />
        <p className="font-serif-light reveal delay-400" style={{ color: 'rgba(255,255,255,0.65)', letterSpacing: '0.12em', marginBottom: 6 }}>
          Beautiful Garden Venue
        </p>
        <p className="font-serif-light italic text-sm reveal delay-400" style={{ color: 'rgba(255,255,255,0.4)', marginBottom: '2.5rem' }}>
          Ulaanbaatar, Mongolia
        </p>
        <button
          className="font-serif-light text-sm tracking-[0.35em] uppercase transition-all duration-400 reveal delay-600"
          style={{
            alignSelf: 'flex-start',
            border: '1px solid rgba(255,255,255,0.45)', color: '#fff',
            padding: '0.75rem 2.5rem', background: 'transparent',
          }}
          onMouseEnter={e => { const el = e.currentTarget; el.style.background = 'rgba(255,255,255,0.12)' }}
          onMouseLeave={e => { const el = e.currentTarget; el.style.background = 'transparent' }}
        >
          View Location
        </button>
      </div>
    </section>
  )
}

// ── DressCode ─────────────────────────────────────────────────────────────────
function DressCode() {
  return (
    <section className="py-28 px-6 text-center" style={{ background: '#f0ece4' }}>
      <div className="max-w-xl mx-auto">
        <p className="font-serif-light text-xs tracking-[0.45em] uppercase reveal" style={{ color: '#8b1a2e', marginBottom: 10 }}>Attire</p>
        <h2 className="font-display reveal delay-200" style={{ fontSize: 'clamp(2rem,4vw,3rem)', color: '#1a0a10', marginBottom: 16 }}>Dress Code</h2>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginBottom: '2rem' }} className="reveal delay-400">
          <div style={{ width: 36, height: 1, background: '#8b1a2e' }} />
          <p className="font-serif-light italic text-sm tracking-widest" style={{ color: '#8b1a2e' }}>Formal · Garden Elegant</p>
          <div style={{ width: 36, height: 1, background: '#8b1a2e' }} />
        </div>
        <p className="font-serif-light leading-relaxed reveal delay-600" style={{ color: '#7a5060', lineHeight: 1.85 }}>
          We invite you to dress elegantly for our garden celebration.<br />
          Think flowing dresses, tailored suits, and soft romantic tones.<br />
          <em style={{ opacity: 0.6 }}>Please avoid white.</em>
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', marginTop: '3rem' }} className="reveal delay-800">
          {[['#c9b99a', 'Champagne'], ['#d4a5a0', 'Blush'], ['#2a3a5c', 'Navy']].map(([color, name]) => (
            <div key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: color, border: '1px solid rgba(139,26,46,0.1)' }} />
              <p className="font-serif-light text-xs tracking-widest uppercase" style={{ color: '#7a5060' }}>{name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── RSVP ──────────────────────────────────────────────────────────────────────
function RSVP() {
  const [form, setForm] = useState({ name: '', guests: '1', attendance: 'attending', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const inputBase: React.CSSProperties = {
    width: '100%', background: 'transparent',
    border: 'none', borderBottom: '1px solid rgba(255,255,255,0.2)',
    padding: '0.75rem 0', color: '#fff',
    fontFamily: "'Jost',sans-serif", fontSize: '0.9rem', letterSpacing: '0.05em',
    outline: 'none',
  }
  const labelBase: React.CSSProperties = {
    display: 'block', color: 'rgba(255,255,255,0.4)',
    fontSize: '0.62rem', letterSpacing: '0.38em',
    textTransform: 'uppercase', marginBottom: '0.5rem',
    fontFamily: "'Cormorant Garamond',serif",
  }

  return (
    <section className="py-28 px-6" style={{ background: '#6b1322' }}>
      <div className="max-w-xl mx-auto">
        {!submitted ? (
          <>
            <div className="text-center mb-14">
              <p className="font-serif-light text-xs tracking-[0.45em] uppercase reveal" style={{ color: 'rgba(255,255,255,0.4)', marginBottom: 10 }}>RSVP</p>
              <h2 className="font-display italic text-white reveal delay-200" style={{ fontSize: 'clamp(1.6rem,4vw,2.8rem)' }}>
                We'd Love to Celebrate<br />With You
              </h2>
              <div style={{ width: 36, height: 1, background: 'rgba(255,255,255,0.25)', margin: '1.5rem auto 0' }} />
            </div>
            <form onSubmit={e => { e.preventDefault(); setSubmitted(true) }} style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }} className="reveal delay-400">
              <div><label style={labelBase}>Full Name</label><input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} style={inputBase} placeholder="Your full name" /></div>
              <div><label style={labelBase}>Number of Guests</label><input type="number" min="1" max="10" value={form.guests} onChange={e => setForm(f => ({ ...f, guests: e.target.value }))} style={inputBase} /></div>
              <div>
                <label style={labelBase}>Attendance</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8 }}>
                  {[{ v: 'attending', l: 'Joyfully Attending' }, { v: 'declining', l: 'Regretfully Declining' }].map(o => (
                    <label key={o.v} style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
                      <div
                        onClick={() => setForm(f => ({ ...f, attendance: o.v }))}
                        style={{
                          width: 16, height: 16, borderRadius: '50%',
                          border: '1px solid rgba(255,255,255,0.35)',
                          background: form.attendance === o.v ? '#fff' : 'transparent',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          transition: 'background 0.25s ease', cursor: 'pointer',
                        }}
                      >
                        {form.attendance === o.v && <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#8b1a2e' }} />}
                      </div>
                      <span className="font-serif-light text-sm" style={{ color: 'rgba(255,255,255,0.75)', letterSpacing: '0.1em' }}>{o.l}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div><label style={labelBase}>Message for the Couple</label><textarea rows={3} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} style={{ ...inputBase, resize: 'none' }} placeholder="Your heartfelt wishes…" /></div>
              <div style={{ textAlign: 'center', marginTop: 8 }}>
                <button
                  type="submit"
                  className="font-serif-light text-sm tracking-[0.4em] uppercase transition-all duration-400"
                  style={{ background: '#fff', color: '#8b1a2e', padding: '1rem 4rem' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#f5f0e8' }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#fff' }}
                >
                  RSVP
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="text-center py-16" style={{ animation: 'fadeUp 1s ease forwards' }}>
            <div style={{ width: 60, height: 60, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.25)', margin: '0 auto 2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#fff', fontSize: '1.4rem' }}>♡</span>
            </div>
            <h3 className="font-display italic text-white" style={{ fontSize: '2rem', marginBottom: 12 }}>Thank You</h3>
            <p className="font-serif-light" style={{ color: 'rgba(255,255,255,0.55)', letterSpacing: '0.15em' }}>We cannot wait to celebrate with you.</p>
            <p className="font-serif-light italic mt-2 text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>— Amara &amp; Ethan</p>
          </div>
        )}
      </div>
    </section>
  )
}

// ── FinalScene ─────────────────────────────────────────────────────────────────
function FinalScene() {
  const ref = useRef<HTMLDivElement>(null)
  const p = useScrollProgress(ref)
  const clipH = 20 + p * 80 // clip-path height %
  const textOp = Math.max(0, (p - 0.5) * 2)

  return (
    <div ref={ref} style={{ height: '200vh', position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', background: '#8b1a2e' }}>
        {/* Expanding image */}
        <div style={{
          position: 'absolute', inset: 0,
          clipPath: `inset(${(100 - clipH) / 2}% ${(100 - clipH * 1.78) / 2}% ${(100 - clipH) / 2}% ${(100 - clipH * 1.78) / 2}%)`,
          transition: 'clip-path 0.05s linear',
          willChange: 'clip-path',
        }}>
          <img
            src={IMG.final} alt="Forever starts here"
            style={{
              width: '100%', height: '100%', objectFit: 'cover',
              transform: `scale(${1.1 - p * 0.08})`,
              transition: 'transform 0.05s linear',
            }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(26,10,16,0.1), rgba(139,26,46,0.6))' }} />
        </div>
        {/* Text */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 2,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end',
          paddingBottom: '8rem', textAlign: 'center',
          opacity: textOp,
          transition: 'opacity 0.1s linear',
        }}>
          <p className="font-serif-light italic text-white text-sm tracking-[0.35em] mb-5" style={{ opacity: 0.65 }}>
            Forever Starts Here
          </p>
          <h2 className="font-display text-white" style={{ fontSize: 'clamp(2.5rem,7vw,5.5rem)', letterSpacing: '0.12em', lineHeight: 1 }}>
            Amara &amp; Ethan
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: '1.5rem' }}>
            <div style={{ width: 44, height: 1, background: 'rgba(255,255,255,0.3)' }} />
            <p className="font-serif-light text-white text-sm tracking-[0.45em] opacity-60">20 · 09 · 2026</p>
            <div style={{ width: 44, height: 1, background: 'rgba(255,255,255,0.3)' }} />
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="py-16 px-6 text-center" style={{ background: '#1a0a10' }}>
      <span className="font-display italic" style={{ fontSize: '1.2rem', color: '#8b1a2e' }}>❧</span>
      <p className="font-serif-light mt-4 tracking-[0.22em] text-sm" style={{ color: 'rgba(255,255,255,0.3)' }}>
        With love, Amara &amp; Ethan
      </p>
      <p className="font-serif-light mt-2 text-xs tracking-widest" style={{ color: 'rgba(255,255,255,0.15)' }}>
        20 · 09 · 2026
      </p>
    </footer>
  )
}

// ── MusicBtn ──────────────────────────────────────────────────────────────────
function MusicBtn() {
  const [on, setOn] = useState(false)
  return (
    <button
      onClick={() => setOn(v => !v)}
      style={{
        position: 'fixed', bottom: 28, right: 28, zIndex: 40,
        display: 'flex', alignItems: 'center', gap: 8,
        background: 'rgba(139,26,46,0.88)', border: '1px solid rgba(255,255,255,0.18)',
        backdropFilter: 'blur(12px)', color: '#fff',
        padding: '0.45rem 1rem', borderRadius: 20,
        fontFamily: "'Jost',sans-serif", fontSize: '0.6rem', letterSpacing: '0.28em',
        cursor: 'pointer',
      }}
    >
      <span>{on ? '♪' : '♩'}</span>
      <span>{on ? 'MUSIC ON' : 'MUSIC OFF'}</span>
    </button>
  )
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [open, setOpen] = useState(true)
  const [visible, setVisible] = useState(false)

  const handleOpen = useCallback(() => {
    setOpen(false)
    setVisible(true)
  }, [])

  // Scroll reveal
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    const timer = setInterval(() => {
      document.querySelectorAll('.reveal:not(.visible), .reveal-left:not(.visible), .reveal-right:not(.visible)')
        .forEach(el => obs.observe(el))
    }, 300)
    return () => { clearInterval(timer); obs.disconnect() }
  }, [visible])

  return (
    <>
      {open && <EnvelopeScreen onOpen={handleOpen} />}
      <div style={{ opacity: visible ? 1 : 0, transition: 'opacity 1s ease', pointerEvents: visible ? 'auto' : 'none' }}>
        <HeroScene />
        <QuoteSection />
        <CinemaScene
          img={IMG.couple1} alt="The beginning"
          label="SCENE 01" title="The Beginning"
          subtitle="Every love story starts with a moment — a glance, a word, a heartbeat that changes everything."
        />
        <CinemaScene
          img={IMG.couple2} alt="The little moments"
          label="SCENE 02" title="The Little Moments"
          subtitle="It's not the grand gestures. It's the quiet mornings, the shared silences, the ordinary days made extraordinary."
          reverse dark
        />
        <CinemaScene
          img={IMG.couple4} alt="The adventures"
          label="SCENE 03" title="The Adventures"
          subtitle="Every road trip, every detour, every place we discovered — all of them led us here."
        />
        <CinemaScene
          img={IMG.couple3} alt="And then"
          label="SCENE 04" title="And Then…"
          subtitle="The moment we realised this was it. This was the love we had been looking for."
          reverse dark
        />
        <CinemaScene
          img={IMG.couple6} alt="We said yes"
          label="SCENE 05" title="We Said Yes."
          subtitle="With trembling hands and full hearts, we chose each other. Forever."
        />
        <StorySection />
        <HorizontalGallery />
        <CountdownSection />
        <WeddingDetails />
        <VenueSection />
        <DressCode />
        <RSVP />
        <FinalScene />
        <Footer />
        {visible && <MusicBtn />}
      </div>
    </>
  )
}
