import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobile, setMobile] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)

    const checkSize = () => setMobile(window.innerWidth < 768)
    checkSize()
    window.addEventListener('resize', checkSize)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', checkSize)
    }
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const links = ['About', 'Skills', 'Projects', 'Contact']

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 1000,
      background: scrolled ? 'rgba(5,5,8,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(168,85,247,0.2)' : 'none',
      padding: mobile ? '14px 18px' : '20px 40px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      transition: 'all 0.4s ease'
    }}>

      {/* Logo */}
      <span style={{
        fontFamily: "monospace",
        fontSize: mobile ? '1rem' : '1.2rem',
        fontWeight: 600,
        background: 'linear-gradient(135deg, #a855f7, #ec4899)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        cursor: 'pointer',
        flexShrink: 0
      }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        &lt;Nasreen /&gt;
      </span>

      {/* LINKS */}
      <div style={{
        display: 'flex',
        gap: mobile ? '14px' : '36px',
        alignItems: 'center',
        flexWrap: 'wrap',
        justifyContent: 'flex-end'
      }}>

        {links.map(link => (
          <button key={link}
            onClick={() => scrollTo(link.toLowerCase())}
            style={{
              color: '#aaa',
              background: 'none',
              border: 'none',
              fontSize: mobile ? '0.75rem' : '0.9rem',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.3s',
              letterSpacing: '0.5px',
              fontFamily: 'Inter, sans-serif',
              padding: mobile ? '4px 6px' : '0'
            }}
            onMouseEnter={e => e.target.style.color = '#a855f7'}
            onMouseLeave={e => e.target.style.color = '#aaa'}>
            {link}
          </button>
        ))}

        {/* Hire Me */}
        <button
          onClick={() => scrollTo('contact')}
          style={{
            background: 'linear-gradient(135deg, #a855f7, #ec4899)',
            color: '#fff',
            padding: mobile ? '6px 12px' : '8px 20px',
            borderRadius: '20px',
            border: 'none',
            fontSize: mobile ? '0.7rem' : '0.85rem',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.3s',
            letterSpacing: '0.5px',
            fontFamily: 'Inter, sans-serif',
            whiteSpace: 'nowrap'
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
          Hire Me
        </button>

      </div>
    </nav>
  )
}