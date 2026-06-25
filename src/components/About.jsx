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
  { num: '2+', label: 'Projects Built', icon: '🚀' },
  { num: '10+', label: 'Technologies', icon: '⚡' },
  { num: '100%', label: 'Dedication', icon: '🎯' }
]

export default function About() {

  const [ref, visible] = useVisible()

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth"
    })
  }

  return (
    <section
      id="about"
      ref={ref}
      style={{
        position: 'relative',
        overflow: 'hidden',
        zIndex: 1,
        padding: '40px 20px'
      }}
    >

      {/* glow */}
      <div style={{
        position: 'absolute',
        top: '-100px',
        right: '-100px',
        width: '350px',
        height: '350px',
        background: 'radial-gradient(circle,#a855f755,transparent)',
        borderRadius: '50%',
        animation: 'float 6s infinite'
      }} />

      <div style={{
        position: 'absolute',
        bottom: '0',
        left: '-100px',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle,#ec489955,transparent)',
        borderRadius: '50%',
        animation: 'float 8s infinite reverse'
      }} />

      <div style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(50px)',
        transition: '1s'
      }}>

        {/* TITLE */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '15px',
          marginBottom: '40px'
        }}>
          <div style={{
            width: '45px',
            height: '3px',
            background: 'linear-gradient(90deg,#a855f7,#ec4899)'
          }} />

          <h2 style={{
            fontSize: '2.4rem',
            fontWeight: 900,
            color: '#fff'
          }}>
            About <span style={{
              background: 'linear-gradient(90deg,#a855f7,#ec4899)',
              WebkitBackgroundClip: 'text',
              color: 'transparent'
            }}>Me</span>
          </h2>
        </div>

        {/* GRID */}
        <div className="about-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '50px'
        }}>

          {/* LEFT */}
          <div>

            <div style={{
              display: 'inline-flex',
              gap: '10px',
              padding: '10px 18px',
              borderRadius: '30px',
              background: 'rgba(168,85,247,.15)',
              border: '1px solid #a855f755',
              marginBottom: '25px'
            }}>
              <span style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: '#22c55e'
              }} />
              <span style={{ color: '#a855f7' }}>
                Available for opportunities
              </span>
            </div>

            <p style={{
              color: '#aaa',
              fontSize: '1rem',
              lineHeight: 2
            }}>
              I'm <span style={{ color: '#a855f7', fontWeight: 800 }}>
                Nasreen Aslam
              </span>, Frontend Developer with experience in
              <span style={{ color: '#ec4899' }}>
                {' '}Angular, React.js and TypeScript
              </span>.
            </p>

            <p style={{
              color: '#aaa',
              lineHeight: 2,
              marginBottom: '30px'
            }}>
              I love creating clean UI, reusable components and responsive applications.
            </p>

            {/* INFO */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '15px'
            }}>
              {[
                ['🧑‍💻', 'Name', 'Nasreen Aslam'],
                ['📍', 'Location', 'Chennai'],
                ['📧', 'Email', 'nasreenaslamji@gmail.com'],
                ['🎓', 'Degree', 'M.Sc Mathematics']
              ].map(([icon, label, value]) => (
                <div key={label} style={{
                  background: 'rgba(255,255,255,.05)',
                  borderRadius: '15px',
                  padding: '15px',
                  border: '1px solid #a855f733'
                }}>
                  <div style={{ color: '#a855f7' }}>{icon} {label}</div>
                  <div style={{ color: '#ccc', fontSize: '.85rem' }}>{value}</div>
                </div>
              ))}
            </div>

            {/* BUTTONS */}
            <div style={{
              display: 'flex',
              gap: '15px',
              marginTop: '30px',
              flexWrap: 'wrap'
            }}>

              <a
                href="/Nasreen_A_Frontend_Developer_Resume.pdf"
                download
                style={{
                  background: 'linear-gradient(90deg,#a855f7,#ec4899)',
                  padding: '14px 28px',
                  borderRadius: '30px',
                  color: '#fff',
                  textDecoration: 'none',
                  fontWeight: 700
                }}
              >
                ↓ Resume
              </a>

              <button
                onClick={scrollToContact}
                style={{
                  border: '1px solid #a855f7',
                  padding: '14px 28px',
                  borderRadius: '30px',
                  color: '#a855f7',
                  background: 'rgba(168,85,247,.1)',
                  cursor: 'pointer',
                  fontWeight: 700
                }}
              >
                ✉ Hire Me
              </button>

            </div>
          </div>

          {/* RIGHT */}
          <div>

            <div style={{
              background: 'rgba(20,20,30,.7)',
              border: '1px solid #a855f755',
              borderRadius: '20px',
              padding: '25px'
            }}>
              <h3 style={{ color: '#a855f7' }}>const developer = {"{"}</h3>

              {[
                ['name', '"Nasreen Aslam"'],
                ['role', '"Frontend Developer"'],
                ['skills', '"Angular + React"'],
                ['status', '"Open To Work 🚀"']
              ].map(([k, v], i) => (
                <p key={k} style={{
                  color: '#ddd',
                  fontFamily: 'monospace',
                  marginLeft: '10px'
                }}>
                  <span style={{ color: '#ec4899' }}>{k}</span>: {v}
                </p>
              ))}

              <h3 style={{ color: '#a855f7' }}>{'}'}</h3>
            </div>

            {/* STATS */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '15px',
              marginTop: '20px'
            }}>
              {stats.map(s => (
                <div key={s.label} style={{
                  textAlign: 'center',
                  background: 'rgba(255,255,255,.05)',
                  padding: '20px',
                  borderRadius: '15px',
                  border: '1px solid #a855f733'
                }}>
                  <div style={{ fontSize: '24px' }}>{s.icon}</div>
                  <div style={{ color: '#a855f7', fontWeight: 800 }}>{s.num}</div>
                  <div style={{ color: '#aaa' }}>{s.label}</div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>

      {/* RESPONSIVE CSS */}
      <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 25px !important;
          }
        }

        @keyframes float {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
      `}</style>

    </section>
  )
}