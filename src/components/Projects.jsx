import { useEffect, useRef, useState } from 'react'

function useVisible() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return [ref, visible]
}

const projects = [
  {
    title: 'PrimeCart',
    subtitle: 'Full Stack E-Commerce Platform',
    desc: 'A complete full-stack e-commerce application with Spring Boot backend and Angular frontend. Features full product management, cart system, order processing, user authentication, and secure RESTful APIs.',
    tags: ['Java', 'Spring Boot', 'Angular', 'MySQL', 'JPA/Hibernate', 'Bootstrap', 'TypeScript'],
    emoji: '🛒',
    gradient: 'linear-gradient(135deg, #f9731620, #f9731605)',
    color: '#f97316',
    demo: '#',
    code: '#',
    status: 'In Progress',
    highlights: [
      { icon: '☕', text: 'Spring Boot MVC — Controller, Service, Repository' },
      { icon: '🔐', text: 'Auth, Authorization & Secure APIs' },
      { icon: '🗄️', text: 'MySQL with JPA/Hibernate & CRUD ops' },
      { icon: '🅰️', text: 'Angular UI with TypeScript & Bootstrap' },
      { icon: '🔌', text: 'REST APIs — User, Product, Cart, Orders' },
      { icon: '📱', text: 'Fully Responsive UI Components' },
    ]
  },
  {
    title: 'ADS Mail',
    subtitle: 'Full Stack Web Application',
    desc: 'Built a complete mail web application from scratch with full frontend architecture. Features responsive UI, reusable Angular components, REST API integration, Reactive Forms with validation, authentication, and dynamic user interactions.',
    tags: ['Angular', 'TypeScript', 'REST API', 'SCSS', 'Bootstrap', 'RxJS'],
    emoji: '📧',
    gradient: 'linear-gradient(135deg, #a855f720, #a855f705)',
    color: '#a855f7',
    demo: 'https://adsmailpro.com/landing-page',
    code: '#',
    status: 'Completed',
    highlights: [
      { icon: '🔄', text: 'Reusable Angular Components & Services' },
      { icon: '🔌', text: 'REST API Integration with HTTP Client' },
      { icon: '🔐', text: 'Authentication & Route Guards' },
      { icon: '📋', text: 'Reactive Forms with Validation' },
      { icon: '📱', text: 'Responsive & Cross-Browser Compatible' },
      { icon: '🐙', text: 'Git & GitHub Version Control' },
    ]
  },
  {
    title: 'Expense Tracker',
    subtitle: 'Analytics Dashboard App',
    desc: 'A responsive single-page application featuring interactive expense analytics with Chart.js. Built with Angular 19 standalone components, dynamic data handling, Reactive Forms, and a clean modern UI optimized for all screen sizes.',
    tags: ['Angular 19', 'TypeScript', 'Chart.js', 'Bootstrap', 'CSS3'],
    emoji: '📊',
    gradient: 'linear-gradient(135deg, #ec489920, #ec489905)',
    color: '#ec4899',
    demo: '',
    code: '#',
    status: 'Completed',
    highlights: [
      { icon: '📈', text: 'Interactive Charts with Chart.js' },
      { icon: '🧩', text: 'Angular 19 Standalone Components' },
      { icon: '📋', text: 'Reactive Forms & Validation' },
      { icon: '📱', text: 'Mobile-First Responsive Design' },
      { icon: '⚡', text: 'Dynamic Data Handling & Analytics' },
      { icon: '🎨', text: 'Clean Modern UI Design' },
    ]
  },
]

const statusColors = {
  'In Progress': { bg: 'rgba(249,115,22,0.15)', color: '#f97316', border: 'rgba(249,115,22,0.4)', dot: '#f97316' },
  'Completed': { bg: 'rgba(34,197,94,0.15)', color: '#22c55e', border: 'rgba(34,197,94,0.4)', dot: '#22c55e' },
}

export default function Projects() {
  const [ref, visible] = useVisible()
  const [activeProject, setActiveProject] = useState(null)

  return (
    <section id="projects" ref={ref} style={{ padding: '100px 20px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(50px)', transition: 'all 0.8s ease' }}>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '8px' }}>
            <div style={{ width: '40px', height: '2px', background: 'linear-gradient(90deg, #a855f7, #ec4899)' }} />
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#fff' }}>
              My <span style={{ background: 'linear-gradient(135deg, #a855f7, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Projects</span>
            </h2>
          </div>
          <p style={{ color: '#666', marginBottom: '60px', fontSize: '0.95rem' }}>Things I've built — from frontend to full stack</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            {projects.map(({ title, subtitle, desc, tags, emoji, gradient, color, demo, code, status, highlights }, i) => {
              const sc = statusColors[status]
              const isActive = activeProject === i

              return (
                <div key={title} style={{
                  borderRadius: '24px', overflow: 'hidden',
                  border: `1px solid ${isActive ? color + '60' : color + '20'}`,
                  background: 'rgba(255,255,255,0.02)',
                  transition: 'all 0.4s ease',
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateX(0)' : `translateX(${i % 2 === 0 ? '-60px' : '60px'})`,
                  transitionDelay: `${i * 0.15}s`,
                  boxShadow: isActive ? `0 24px 60px ${color}20` : 'none'
                }}
                onMouseEnter={() => setActiveProject(i)}
                onMouseLeave={() => setActiveProject(null)}>

                  {/* top bar */}
                  <div style={{
                    height: '3px',
                    background: `linear-gradient(90deg, ${color}, ${i === 0 ? '#ec4899' : i === 1 ? '#ec4899' : '#a855f7'})`,
                    transition: 'all 0.3s'
                  }} />

                  <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', minHeight: '280px' }}>

                    {/* LEFT panel */}
                    <div style={{
                      background: gradient, padding: '32px 24px',
                      display: 'flex', flexDirection: 'column', alignItems: 'center',
                      justifyContent: 'center', gap: '12px',
                      borderRight: `1px solid ${color}15`
                    }}>
                      {/* emoji box */}
                      <div style={{
                        fontSize: '3.5rem', width: '90px', height: '90px', borderRadius: '20px',
                        background: color + '18', display: 'flex', alignItems: 'center',
                        justifyContent: 'center', border: `1px solid ${color}30`,
                        boxShadow: `0 0 30px ${color}20`,
                        transition: 'all 0.3s',
                        transform: isActive ? 'scale(1.1) rotate(5deg)' : 'scale(1)'
                      }}>{emoji}</div>

                      {/* status badge */}
                      <div style={{
                        display: 'flex', alignItems: 'center', gap: '6px',
                        background: sc.bg, color: sc.color,
                        padding: '5px 12px', borderRadius: '20px',
                        fontSize: '0.72rem', fontWeight: 700,
                        border: `1px solid ${sc.border}`
                      }}>
                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: sc.dot, display: 'inline-block', boxShadow: `0 0 6px ${sc.dot}`, animation: status === 'In Progress' ? 'pulse 2s infinite' : 'none' }} />
                        {status}
                      </div>

                      {/* subtitle */}
                      <div style={{ color: color, fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', textAlign: 'center' }}>{subtitle}</div>
                    </div>

                    {/* RIGHT panel */}
                    <div style={{ padding: '32px' }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
                        <h3 style={{ color: '#fff', fontSize: '1.5rem', fontWeight: 800 }}>{title}</h3>
                        <div style={{ display: 'flex', gap: '10px' }}>
                          <a href={demo} target="_blank" rel="noreferrer" style={{
                            background: `linear-gradient(135deg, ${color}, #ec4899)`,
                            color: '#fff', padding: '8px 18px', borderRadius: '10px',
                            fontSize: '0.82rem', fontWeight: 700, textDecoration: 'none',
                            transition: 'all 0.3s', boxShadow: `0 0 15px ${color}30`
                          }}
                          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 8px 25px ${color}50` }}
                          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = `0 0 15px ${color}30` }}>
                            ↗ Demo
                          </a>
                          <a href={code} target="_blank" rel="noreferrer" style={{
                            border: `1px solid ${color}50`, color, padding: '8px 18px',
                            borderRadius: '10px', fontSize: '0.82rem', fontWeight: 600,
                            textDecoration: 'none', transition: 'all 0.3s', background: color + '05'
                          }}
                          onMouseEnter={e => { e.currentTarget.style.background = color + '18'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                          onMouseLeave={e => { e.currentTarget.style.background = color + '05'; e.currentTarget.style.transform = 'translateY(0)' }}>
                            🐙 GitHub
                          </a>
                        </div>
                      </div>

                      <p style={{ color: '#888', lineHeight: 1.8, marginBottom: '16px', fontSize: '0.9rem' }}>{desc}</p>

                      {/* tags */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', marginBottom: '20px' }}>
                        {tags.map(tag => (
                          <span key={tag} style={{
                            background: color + '10', color,
                            fontSize: '0.72rem', padding: '4px 10px', borderRadius: '8px',
                            border: `1px solid ${color}30`, fontWeight: 600
                          }}>{tag}</span>
                        ))}
                      </div>

                      {/* highlights grid */}
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                        {highlights.map(({ icon, text }) => (
                          <div key={text} style={{
                            display: 'flex', alignItems: 'flex-start', gap: '8px',
                            background: color + '06', borderRadius: '8px', padding: '8px 10px',
                            border: `1px solid ${color}15`
                          }}>
                            <span style={{ fontSize: '0.9rem', flexShrink: 0 }}>{icon}</span>
                            <span style={{ color: '#999', fontSize: '0.75rem', lineHeight: 1.4 }}>{text}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* PrimeCart in progress note */}
          <div style={{
            marginTop: '32px', padding: '20px 28px', borderRadius: '16px',
            background: 'rgba(249,115,22,0.05)', border: '1px solid rgba(249,115,22,0.2)',
            display: 'flex', alignItems: 'center', gap: '16px'
          }}>
            <span style={{ fontSize: '1.5rem' }}>🚧</span>
            <div>
              <p style={{ color: '#f97316', fontWeight: 700, fontSize: '0.88rem', marginBottom: '4px' }}>PrimeCart is currently under active development</p>
              <p style={{ color: '#666', fontSize: '0.82rem' }}>Building the complete e-commerce platform with Java Spring Boot + Angular. Demo & GitHub links will be updated soon.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}