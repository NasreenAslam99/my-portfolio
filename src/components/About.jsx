import { useEffect, useRef, useState } from 'react'

function useVisible(threshold = 0.2) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setVisible(true)
    }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return [ref, visible]
}

const stats = [
  { num: '1+', label: 'Year Experience', icon: '💼' },
  { num: '5+', label: 'Projects Built', icon: '🚀' },
  { num: '15+', label: 'Technologies', icon: '⚡' },
  { num: '100%', label: 'Dedication', icon: '🎯' }
]

export default function About() {
  const [ref, visible] = useVisible()

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="about" ref={ref} style={{ position: 'relative', overflow: 'hidden', zIndex: 1, padding: '80px 20px' }}>

      <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '350px', height: '350px', background: 'radial-gradient(circle,#a855f755,transparent)', borderRadius: '50%', animation: 'float 6s infinite', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '0', left: '-100px', width: '300px', height: '300px', background: 'radial-gradient(circle,#ec489955,transparent)', borderRadius: '50%', animation: 'float 8s infinite reverse', pointerEvents: 'none' }} />

      <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(50px)', transition: '1s' }}>

        {/* TITLE */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '50px' }}>
          <div style={{ width: '45px', height: '3px', background: 'linear-gradient(90deg,#a855f7,#ec4899)' }} />
          <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: '#fff' }}>
            About <span style={{ background: 'linear-gradient(90deg,#a855f7,#ec4899)', WebkitBackgroundClip: 'text', color: 'transparent' }}>Me</span>
          </h2>
        </div>

        {/* GRID */}
        <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px' }}>

          {/* LEFT */}
          <div>
            <div style={{ display: 'inline-flex', gap: '10px', padding: '10px 18px', borderRadius: '30px', background: 'rgba(168,85,247,.15)', border: '1px solid #a855f755', marginBottom: '25px', alignItems: 'center' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e', flexShrink: 0 }} />
              <span style={{ color: '#a855f7', fontSize: '0.85rem', fontWeight: 600 }}>Available for opportunities</span>
            </div>

            <p style={{ color: '#aaa', fontSize: '1rem', lineHeight: 2, marginBottom: '16px' }}>
              I'm <span style={{ color: '#a855f7', fontWeight: 800 }}>Nasreen Aslam</span>, a passionate{' '}
              <span style={{ color: '#ec4899', fontWeight: 700 }}>Full Stack Developer</span> from{' '}
              <span style={{ color: '#f97316', fontWeight: 600 }}>Chennai, Tamil Nadu</span> with 1+ years of experience building complete web applications from frontend to backend.
            </p>

            <p style={{ color: '#aaa', lineHeight: 2, marginBottom: '30px' }}>
              I build end-to-end applications using{' '}
              <span style={{ color: '#f97316', fontWeight: 600 }}>Java & Spring Boot</span> on the backend and{' '}
              <span style={{ color: '#a855f7', fontWeight: 600 }}>Angular & React.js</span> on the frontend — delivering scalable, production-ready solutions with clean architecture and best practices.
            </p>

            {/* INFO */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '30px' }}>
              {[
                ['🧑‍💻', 'Name', 'Nasreen Aslam'],
                ['📍', 'Location', 'Chennai, Tamil Nadu'],
                ['📧', 'Email', 'nasreenaslamji@gmail.com'],
                ['📱', 'Phone', '+91 8668065615'],
                ['🎓', 'Degree', 'M.Sc Mathematics'],
                ['✅', 'Status', 'Open to Work'],
              ].map(([icon, label, value]) => (
                <div key={label} style={{ background: 'rgba(255,255,255,.05)', borderRadius: '12px', padding: '12px 14px', border: '1px solid rgba(168,85,247,0.2)', transition: 'all 0.3s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(168,85,247,0.5)'; e.currentTarget.style.background = 'rgba(168,85,247,0.08)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(168,85,247,0.2)'; e.currentTarget.style.background = 'rgba(255,255,255,.05)' }}>
                  <div style={{ color: '#a855f7', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{icon} {label}</div>
                  <div style={{ color: '#ccc', fontSize: '0.82rem', marginTop: '3px', wordBreak: 'break-all' }}>{value}</div>
                </div>
              ))}
            </div>

            {/* BUTTONS */}
            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
              <a href="/Nasreen_A_Frontend_Developer_Resume.pdf" download style={{
                background: 'linear-gradient(90deg,#a855f7,#ec4899)', padding: '13px 28px',
                borderRadius: '30px', color: '#fff', textDecoration: 'none', fontWeight: 700,
                fontSize: '0.9rem', transition: 'all 0.3s', boxShadow: '0 0 20px rgba(168,85,247,0.4)'
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(168,85,247,0.6)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 0 20px rgba(168,85,247,0.4)' }}>
                ↓ Resume
              </a>
              <button onClick={scrollToContact} style={{
                border: '1px solid #a855f7', padding: '13px 28px', borderRadius: '30px',
                color: '#a855f7', background: 'rgba(168,85,247,.1)', cursor: 'pointer',
                fontWeight: 700, fontSize: '0.9rem', transition: 'all 0.3s', fontFamily: 'Inter, sans-serif'
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(168,85,247,0.2)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(168,85,247,0.1)'; e.currentTarget.style.transform = 'translateY(0)' }}>
                ✉ Hire Me
              </button>
            </div>
          </div>

          {/* RIGHT */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

            {/* code card */}
            <div style={{ background: 'rgba(10,10,20,0.8)', border: '1px solid rgba(168,85,247,0.3)', borderRadius: '20px', padding: '24px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'radial-gradient(circle, rgba(168,85,247,0.3), transparent)', filter: 'blur(20px)' }} />

              {/* window dots */}
              <div style={{ display: 'flex', gap: '6px', marginBottom: '16px', alignItems: 'center' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }} />
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b' }} />
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22c55e' }} />
                <span style={{ fontFamily: 'monospace', fontSize: '0.72rem', color: '#555', marginLeft: '8px' }}>developer.js</span>
              </div>

              <div style={{ fontFamily: 'monospace', fontSize: '0.82rem', color: '#666', marginBottom: '6px' }}>const developer = {'{'}</div>
              {[
                { key: 'name', value: '"Nasreen Aslam"', color: '#f97316' },
                { key: 'role', value: '"Full Stack Developer"', color: '#a855f7' },
                { key: 'backend', value: '"Java, Spring Boot, REST"', color: '#ec4899' },
                { key: 'frontend', value: '"Angular, React, TS"', color: '#22c55e' },
                { key: 'experience', value: '"1+ Years"', color: '#f97316' },
                { key: 'status', value: '"Open to Work 🚀"', color: '#22c55e' },
              ].map(({ key, value, color }, i) => (
                <div key={key} style={{ fontFamily: 'monospace', fontSize: '0.82rem', marginBottom: '6px', paddingLeft: '16px', opacity: visible ? 1 : 0, transform: visible ? 'translateX(0)' : 'translateX(20px)', transition: `all 0.5s ease ${i * 0.1}s` }}>
                  <span style={{ color: '#c084fc' }}>{key}</span>
                  <span style={{ color: '#666' }}>: </span>
                  <span style={{ color }}>{value}</span>
                  <span style={{ color: '#666' }}>,</span>
                </div>
              ))}
              <div style={{ fontFamily: 'monospace', fontSize: '0.82rem', color: '#666', marginTop: '4px' }}>{'}'}</div>
            </div>

            {/* STATS */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {stats.map(({ num, label, icon }, i) => (
                <div key={label} style={{
                  textAlign: 'center', background: 'rgba(255,255,255,.03)', padding: '20px',
                  borderRadius: '16px', border: '1px solid rgba(168,85,247,0.2)', transition: 'all 0.3s',
                  opacity: visible ? 1 : 0, transform: visible ? 'scale(1)' : 'scale(0.8)',
                  transitionDelay: `${i * 0.1 + 0.3}s`
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(168,85,247,0.5)'; e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.background = 'rgba(168,85,247,0.08)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(168,85,247,0.2)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = 'rgba(255,255,255,.03)' }}>
                  <div style={{ fontSize: '1.5rem', marginBottom: '6px' }}>{icon}</div>
                  <div style={{ color: '#a855f7', fontWeight: 800, fontSize: '1.5rem', background: 'linear-gradient(135deg,#a855f7,#ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{num}</div>
                  <div style={{ color: '#aaa', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</div>
                </div>
              ))}
            </div>

            {/* WHAT I DO */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {[
                { icon: '☕', title: 'Java & Spring Boot', desc: 'REST APIs & Microservices' },
                { icon: '🅰️', title: 'Angular & React', desc: 'Modern UI frameworks' },
                { icon: '🗄️', title: 'Database', desc: 'MySQL & MongoDB' },
                { icon: '📱', title: 'Responsive UI', desc: 'Mobile-first design' },
              ].map(({ icon, title, desc }) => (
                <div key={title} style={{
                  background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(168,85,247,0.15)',
                  borderRadius: '14px', padding: '16px', transition: 'all 0.3s', cursor: 'default'
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(168,85,247,0.4)'; e.currentTarget.style.background = 'rgba(168,85,247,0.07)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(168,85,247,0.15)'; e.currentTarget.style.background = 'rgba(255,255,255,0.02)' }}>
                  <span style={{ fontSize: '1.4rem' }}>{icon}</span>
                  <p style={{ color: '#ddd', fontSize: '0.82rem', fontWeight: 700, marginTop: '8px' }}>{title}</p>
                  <p style={{ color: '#666', fontSize: '0.72rem', marginTop: '2px' }}>{desc}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 25px !important; }
        }
        @keyframes float {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
      `}</style>

    </section>
  )
}