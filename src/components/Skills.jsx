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

const skillGroups = [
  {
    title: 'Frontend', icon: '🎨', color: '#a855f7',
    skills: [
      { name: 'Angular 16+', level: 90, icon: '🅰️' },
      { name: 'React.js', level: 82, icon: '⚛️' },
      { name: 'TypeScript', level: 85, icon: '📘' },
      { name: 'JavaScript ES6+', level: 88, icon: '⚡' },
    ]
  },
  {
    title: 'Styling & UI', icon: '✨', color: '#ec4899',
    skills: [
      { name: 'HTML5 / CSS3', level: 95, icon: '🌐' },
      { name: 'SCSS / Sass', level: 88, icon: '💅' },
      { name: 'Bootstrap', level: 85, icon: '🅱️' },
      { name: 'Responsive Design', level: 92, icon: '📱' },
    ]
  },
  {
    title: 'Tools & More', icon: '🛠️', color: '#f97316',
    skills: [
      { name: 'Git & GitHub', level: 85, icon: '🐙' },
      { name: 'REST APIs', level: 82, icon: '🔌' },
      { name: 'RxJS', level: 75, icon: '🔄' },
      { name: 'Figma', level: 70, icon: '🎭' },
    ]
  }
]

const techBadges = [
  { name: 'Angular', color: '#dd0031' },
  { name: 'React', color: '#61dafb' },
  { name: 'TypeScript', color: '#3178c6' },
  { name: 'JavaScript', color: '#f7df1e' },
  { name: 'HTML5', color: '#e34f26' },
  { name: 'CSS3', color: '#1572b6' },
  { name: 'SCSS', color: '#cc6699' },
  { name: 'Bootstrap', color: '#7952b3' },
  { name: 'RxJS', color: '#b7178c' },
  { name: 'Git', color: '#f05032' },
  { name: 'REST API', color: '#a855f7' },
  { name: 'Angular Material', color: '#dd0031' },
  { name: 'PrimeNG', color: '#41b883' },
  { name: 'Figma', color: '#f24e1e' },
]

function CircleSkill({ name, level, icon, color, visible, delay }) {
  const r = 28
  const circ = 2 * Math.PI * r
  const offset = circ - (visible ? level / 100 : 0) * circ

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
      opacity: visible ? 1 : 0, transform: visible ? 'scale(1)' : 'scale(0.7)',
      transition: `all 0.6s ease ${delay}s`
    }}>
      <div style={{ position: 'relative', width: '72px', height: '72px' }}>
        <svg width="72" height="72" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="36" cy="36" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="5" />
          <circle cx="36" cy="36" r={r} fill="none" stroke={color} strokeWidth="5"
            strokeDasharray={circ} strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: `stroke-dashoffset 1.2s ease ${delay}s`, filter: `drop-shadow(0 0 6px ${color})` }} />
        </svg>
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: '1.4rem'
        }}>{icon}</div>
      </div>
      <span style={{ color: '#ccc', fontSize: '0.72rem', textAlign: 'center', fontWeight: 500 }}>{name}</span>
      <span style={{ color, fontSize: '0.7rem', fontWeight: 700 }}>{level}%</span>
    </div>
  )
}

export default function Skills() {
  const [ref, visible] = useVisible()

  return (
    <section id="skills" ref={ref} style={{ maxWidth: '100%', padding: '100px 20px', background: 'rgba(168,85,247,0.02)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(50px)', transition: 'all 0.8s ease' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '8px' }}>
            <div style={{ width: '40px', height: '2px', background: 'linear-gradient(90deg, #a855f7, #ec4899)' }} />
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#fff' }}>
              My <span style={{ background: 'linear-gradient(135deg, #a855f7, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Skills</span>
            </h2>
          </div>
          <p style={{ color: '#666', marginBottom: '60px', fontSize: '0.95rem' }}>Technologies I work with</p>

          {/* Skill cards with circle indicators */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', marginBottom: '60px' }}>
            {skillGroups.map(({ title, icon, color, skills }, gi) => (
              <div key={title} style={{
                borderRadius: '20px', padding: '32px',
                background: `linear-gradient(135deg, ${color}08, ${color}03)`,
                border: `1px solid ${color}25`,
                opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.7s ease ${gi * 0.15}s`,
                position: 'relative', overflow: 'hidden'
              }}>
                {/* glow top corner */}
                <div style={{
                  position: 'absolute', top: '-30px', right: '-30px', width: '100px', height: '100px',
                  borderRadius: '50%', background: color, filter: 'blur(40px)', opacity: 0.15
                }} />

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '28px' }}>
                  <span style={{
                    fontSize: '1.2rem', width: '40px', height: '40px', borderRadius: '10px',
                    background: color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    border: `1px solid ${color}30`
                  }}>{icon}</span>
                  <h3 style={{ color: '#fff', fontWeight: 700, fontSize: '1.05rem' }}>{title}</h3>
                  <div style={{ marginLeft: 'auto', color: color, fontSize: '0.75rem', fontWeight: 600 }}>
                    {skills.length} skills
                  </div>
                </div>

                {/* circle skills row */}
                <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '28px' }}>
                  {skills.map((s, si) => (
                    <CircleSkill key={s.name} {...s} color={color} visible={visible} delay={gi * 0.15 + si * 0.1} />
                  ))}
                </div>

                {/* bar skills */}
                {skills.map(({ name, level }, si) => (
                  <div key={name} style={{ marginBottom: si < skills.length - 1 ? '14px' : 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ color: '#bbb', fontSize: '0.82rem' }}>{name}</span>
                      <span style={{ color, fontSize: '0.78rem', fontWeight: 700 }}>{level}%</span>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '10px', height: '5px', overflow: 'hidden' }}>
                      <div style={{
                        width: visible ? `${level}%` : '0%', height: '100%',
                        background: `linear-gradient(90deg, ${color}, ${color}aa)`,
                        borderRadius: '10px',
                        transition: `width 1.3s ease ${gi * 0.15 + si * 0.1 + 0.3}s`,
                        boxShadow: `0 0 8px ${color}80`
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* tech badges with individual colors */}
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <p style={{ color: '#555', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '24px' }}>Also familiar with</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
              {techBadges.map(({ name, color }, i) => (
                <span key={name} style={{
                  padding: '8px 18px', borderRadius: '20px', fontSize: '0.82rem', fontWeight: 600,
                  background: color + '15', color: color,
                  border: `1px solid ${color}40`,
                  transition: 'all 0.3s', cursor: 'default',
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(20px)',
                  transitionDelay: `${i * 0.04 + 0.5}s`
                }}
                onMouseEnter={e => { e.currentTarget.style.background = color + '30'; e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)'; e.currentTarget.style.boxShadow = `0 8px 20px ${color}30` }}
                onMouseLeave={e => { e.currentTarget.style.background = color + '15'; e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.boxShadow = 'none' }}>
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}