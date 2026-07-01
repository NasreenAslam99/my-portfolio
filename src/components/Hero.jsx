import { useEffect, useState, useRef } from 'react'
import photo from "../photo/photo.jpg";

const roles = ['Full Stack Developer', 'Java & Spring Boot Dev', 'Angular & React Expert', 'UI/UX Engineer']
function Particles() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.5, dx: (Math.random() - 0.5) * 0.4, dy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.5 + 0.1, color: Math.random() > 0.5 ? '#a855f7' : '#ec4899'
    }))
    let animId
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.x += p.dx; p.y += p.dy
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.color + Math.floor(p.alpha * 255).toString(16).padStart(2, '0')
        ctx.fill()
      })
      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const d = Math.hypot(p.x - p2.x, p.y - p2.y)
          if (d < 120) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(168,85,247,${0.1 * (1 - d / 120)})`
            ctx.lineWidth = 0.5; ctx.stroke()
          }
        })
      })
      animId = requestAnimationFrame(animate)
    }
    animate()
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={canvasRef} style={{ position: 'absolute', top: 0, left: 0, zIndex: 0, pointerEvents: 'none' }} />
}

export default function Hero() {
  const [index, setIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)
  const [visible, setVisible] = useState(false)

  useEffect(() => { setTimeout(() => setVisible(true), 100) }, [])

  useEffect(() => {
    const current = roles[index]
    let timeout
    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
      } else { timeout = setTimeout(() => setTyping(false), 1800) }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
      } else { setIndex((index + 1) % roles.length); setTyping(true) }
    }
    return () => clearTimeout(timeout)
  }, [displayed, typing, index])

  return (
    <section id="hero" style={{
      minHeight: '100vh', position: 'relative', overflow: 'hidden',
      maxWidth: '100%', padding: '0 60px', display: 'flex', alignItems: 'center'
    }}>
      <Particles />

      {/* background glows */}
      <div style={{ position: 'absolute', top: '20%', right: '15%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(168,85,247,0.12) 0%, transparent 70%)', borderRadius: '50%', filter: 'blur(40px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '20%', left: '5%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(236,72,153,0.08) 0%, transparent 70%)', borderRadius: '50%', filter: 'blur(40px)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1100px', margin: '0 auto', width: '100%', paddingTop: '80px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>

        {/* LEFT — text */}
        <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateX(0)' : 'translateX(-50px)', transition: 'all 0.9s ease 0.2s' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <div style={{ width: '40px', height: '2px', background: 'linear-gradient(90deg, #a855f7, #ec4899)' }} />
            <span style={{ color: '#a855f7', fontSize: '0.85rem', fontWeight: 500, letterSpacing: '2px', textTransform: 'uppercase' }}>Welcome to my portfolio</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: '8px', color: '#fff' }}>Hi, I'm</h1>
          <h1 style={{
            fontSize: 'clamp(2.2rem, 5vw, 4rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: '24px',
            background: 'linear-gradient(135deg, #a855f7, #ec4899, #f97316)',
            backgroundSize: '200% 200%', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            animation: 'gradientShift 3s ease infinite'
          }}>Nasreen Aslam</h1>

          <div style={{ fontSize: 'clamp(1rem, 2vw, 1.4rem)', marginBottom: '24px', minHeight: '2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: '#666' }}>I'm a </span>
            <span style={{ fontFamily: "'Fira Code', monospace", fontWeight: 600, background: 'linear-gradient(135deg, #a855f7, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{displayed}</span>
            <span style={{ color: '#a855f7', animation: 'blink 1s infinite', fontWeight: 300 }}>|</span>
          </div>

          <p style={{ color: '#888', lineHeight: 1.9, marginBottom: '40px', fontSize: '0.98rem' }}>
            Full Stack Developer with <span style={{ color: '#a855f7', fontWeight: 600 }}>1+ years of experience</span> building
            end-to-end web applications using <span style={{ color: '#ec4899', fontWeight: 600 }}>Java, Spring Boot, Angular & React</span>.
            Passionate about clean architecture and seamless user experiences.
          </p>

          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '48px' }}>
            <a href="#projects" style={{
              background: 'linear-gradient(135deg, #a855f7, #ec4899)', color: '#fff',
              padding: '13px 28px', borderRadius: '30px', fontWeight: 700, textDecoration: 'none',
              fontSize: '0.92rem', transition: 'all 0.3s', boxShadow: '0 0 30px rgba(168,85,247,0.4)'
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 10px 40px rgba(168,85,247,0.6)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 0 30px rgba(168,85,247,0.4)' }}>
              View My Work ↓
            </a>
            <a href="#contact" style={{
              border: '1px solid rgba(168,85,247,0.5)', color: '#a855f7', padding: '13px 28px',
              borderRadius: '30px', fontWeight: 600, textDecoration: 'none', fontSize: '0.92rem',
              transition: 'all 0.3s', background: 'rgba(168,85,247,0.05)'
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(168,85,247,0.15)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(168,85,247,0.05)'; e.currentTarget.style.transform = 'translateY(0)' }}>
              Get In Touch →
            </a>
          </div>

          <div style={{ display: 'flex', gap: '36px' }}>
           {[['1+', 'Year Experience'], ['5+', 'Projects Built'], ['15+', 'Technologies']].map(([num, label]) => (  <div key={label}>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, background: 'linear-gradient(135deg, #a855f7, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{num}</div>
                <div style={{ color: '#555', fontSize: '0.72rem', letterSpacing: '1px', textTransform: 'uppercase' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — photo */}
        <div style={{
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          opacity: visible ? 1 : 0, transform: visible ? 'translateX(0)' : 'translateX(50px)',
          transition: 'all 0.9s ease 0.4s', position: 'relative'
        }}>
          {/* outer spinning ring */}
          <div style={{
            position: 'absolute', width: '380px', height: '380px', borderRadius: '50%',
            border: '1px dashed rgba(168,85,247,0.3)',
            animation: 'rotate 15s linear infinite'
          }}>
            {/* dots on ring */}
            {[0, 90, 180, 270].map(deg => (
              <div key={deg} style={{
                position: 'absolute', width: '10px', height: '10px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #a855f7, #ec4899)',
                top: '50%', left: '50%',
                transform: `rotate(${deg}deg) translateX(190px) translate(-50%,-50%)`,
                boxShadow: '0 0 10px #a855f7'
              }} />
            ))}
          </div>

          {/* middle ring */}
          <div style={{
            position: 'absolute', width: '310px', height: '310px', borderRadius: '50%',
            border: '1px solid rgba(236,72,153,0.2)',
            animation: 'rotate 10s linear infinite reverse'
          }} />

          {/* glow */}
          <div style={{
            position: 'absolute', width: '260px', height: '260px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(168,85,247,0.25) 0%, transparent 70%)',
            filter: 'blur(20px)'
          }} />

          {/* photo circle */}
          <div style={{
            width: '260px', height: '260px', borderRadius: '50%', overflow: 'hidden',
            border: '3px solid transparent', position: 'relative', zIndex: 2,
            background: 'linear-gradient(#050508,#050508) padding-box, linear-gradient(135deg,#a855f7,#ec4899) border-box',
            boxShadow: '0 0 50px rgba(168,85,247,0.4), 0 0 100px rgba(168,85,247,0.15)',
            animation: 'float 4s ease-in-out infinite'
          }}>
            <img src={photo} alt="Nasreen Aslam" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
          </div>

          {/* floating badge */}
          <div style={{
            position: 'absolute', bottom: '30px', right: '20px', zIndex: 3,
            background: 'linear-gradient(135deg, #a855f7, #ec4899)',
            padding: '10px 18px', borderRadius: '20px', fontSize: '0.72rem',
            fontWeight: 700, color: '#fff', letterSpacing: '1px',
            boxShadow: '0 0 20px rgba(168,85,247,0.6)',
            animation: 'float 3s ease-in-out infinite 1s'
          }}>✦ Full Stack Dev</div>

          {/* floating tech pills */}
         {/* floating tech pills */}
          <div style={{
            position: 'absolute', top: '40px', right: '-10px', zIndex: 3,
            background: 'rgba(10,10,20,0.9)', border: '1px solid rgba(168,85,247,0.4)',
            padding: '8px 14px', borderRadius: '12px', fontSize: '0.75rem',
            color: '#a855f7', fontWeight: 600, boxShadow: '0 0 15px rgba(168,85,247,0.3)',
            animation: 'float 3.5s ease-in-out infinite 0.5s'
          }}>☕ Java & Spring Boot</div>

          <div style={{
            position: 'absolute', top: '120px', left: '-20px', zIndex: 3,
            background: 'rgba(10,10,20,0.9)', border: '1px solid rgba(236,72,153,0.4)',
            padding: '8px 14px', borderRadius: '12px', fontSize: '0.75rem',
            color: '#ec4899', fontWeight: 600, boxShadow: '0 0 15px rgba(236,72,153,0.3)',
            animation: 'float 4s ease-in-out infinite 1.5s'
          }}>🅰️ Angular & React</div>
        </div>
      </div>
    </section>
  )
}